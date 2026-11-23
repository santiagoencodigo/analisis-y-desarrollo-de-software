# Informe de Refactorización: Dashboard del Empleado (OperPan)

## Tabla de Contenido
1. [Ticket JIRA y Problemas Identificados (OP-139)](#1-ticket-jira-y-problemas-identificados-op-139)
2. [Solución y Cambios Arquitectónicos](#2-solución-y-cambios-arquitectónicos)
3. [Cambios en el Backend (views.py)](#3-cambios-en-el-backend-viewspy)
4. [Rediseño del Frontend (landingEmpleado.html)](#4-rediseño-del-frontend-landingempleadhtml)
5. [Implementación de Chart.js y DataLabels (dashboard.js)](#5-implementación-de-chartjs-y-datalabels-dashboardjs)
6. [Limpieza y Optimización de Estilos (dashboard.css)](#6-limpieza-y-optimización-de-estilos-dashboardcss)
7. [Conclusión](#7-conclusión)

---

## 1. Ticket JIRA y Problemas Identificados (OP-139)

El ticket **OP-139** solicitaba una reestructuración integral del Dashboard del Empleado. Durante la fase de sondeo y diagnóstico, se identificaron los siguientes problemas críticos de UX/UI:

*   **Redundancia de Información:** Los datos de tareas y asistencia se repetían hasta en tres ocasiones (en el resumen, en listas largas y en gráficas). Esto saturaba visualmente al usuario.
*   **Inconsistencia en la UI:** Los botones para ir a los módulos tenían textos y estilos variados ("Ir al módulo", "Ver todo", "Ver más"). Los efectos *hover* (pasar el ratón) no estaban unificados en las tarjetas.
*   **Problemas de UX en Móviles:** Las gráficas de Chart.js solo mostraban los datos numéricos al hacer *hover* (comportamiento inútil en dispositivos táctiles).
*   **Deuda Técnica en CSS:** El archivo `dashboard.css` era un monolito con más de 800 líneas que duplicaba estilos ya existentes en el sistema de diseño base de la aplicación (Bootstrap y `components.css`), afectando el rendimiento y la mantenibilidad.

## 2. Solución y Cambios Arquitectónicos

Para resolver los problemas anteriores, se planteó la siguiente estrategia:

*   **Consolidación de Datos:** Se eliminó la tarjeta "Resumen del mes" y la tarjeta "Mi Jornada". Toda la información contextual (Turno, Horario, Estado, Descanso) se integró dentro de la **Tarjeta de Bienvenida** mediante "píldoras" de información.
*   **Eliminación de Listas y Enfoque en Gráficas:** Se eliminaron las tablas/listas de "Mis tareas" y "Mi asistencia del mes". En su lugar, se mantuvieron las gráficas de dona como el *core* visual del dashboard.
*   **Gráficas Interactivas y Numéricas:** Se implementó el plugin `chartjs-plugin-datalabels` para que los números se rendericen directamente sobre las gráficas (crucial para móviles). Además, las gráficas ahora son tarjetas completamente clickeables que redirigen a su módulo correspondiente.
*   **Unificación de UI:** Se estandarizó un solo ícono de flecha (`bi-arrow-right-circle`) con una animación CSS unificada para todas las tarjetas. Se implementó una clase maestra `card-hover-lift` para el efecto *hover*.
*   **Reducción de Deuda Técnica:** Se reescribió `dashboard.css`, eliminando los estilos duplicados y heredando variables y componentes de los archivos base (`variables.css`, `components.css`, etc.).

---

## 3. Cambios en el Backend (`views.py`)

Se optimizó la función `employee_dashboard` eliminando las consultas a la base de datos que alimentaban las listas y la gráfica de solicitudes que fueron removidas.

**Código implementado (Extracto relevante):**

```python
@login_required
@empleado_required
def employee_dashboard(request):
    perfil = request.user.perfil
    hoy = date.today()

    # ... (Lógica intacta para obtener horario, turno y estado del día)

    # ELIMINADO: historial_asistencia (lista ya no se muestra)
    # ELIMINADO: estadisticas_asistencia (la tarjeta de Resumen del mes ya no existe)
    # ELIMINADO: tareas_pendientes y tareas_completadas

    kpis_tareas = Task.get_kpis_empleado(request.user)

    # ... (Lógica para solicitudes y memorandos intacta)

    # Actividad reciente se mantiene intacta
    actividad = []
    tareas_recientes = Task.objects.filter(empleado=perfil).order_by('-fecha_actualizacion')[:5]
    # ... (Llenado de la lista de actividad)

    # Datos para Chart.js
    tareas_chart_data = {
        'labels': ['Pendientes', 'En progreso', 'Finalizadas'],
        'values': [kpis_tareas['pendientes'], kpis_tareas['en_progreso'], kpis_tareas['finalizadas']],
        'colors': ['#ffc107', '#17a2b8', '#28a745']
    }

    # ... (Lógica para asistencia_chart_data intacta)
    
    # ELIMINADO: solicitudes_chart_data

    context = {
        # ... (Contexto simplificado)
        'tareas_chart_data': json.dumps(tareas_chart_data),
        'asistencia_chart_data': json.dumps(asistencia_chart_data),
        # ELIMINADO: solicitudes_chart_data
    }

    return render(request, "empleado/landingEmpleado.html", context)
```

*   **Explicación:** Al usar [**QuerySets de Django**](https://docs.djangoproject.com/en/stable/ref/models/querysets/), cada consulta a la base de datos consume recursos. Al eliminar las listas y la gráfica de solicitudes, evitamos que el servidor procese información que el usuario ya no verá. Utilizamos [**`json.dumps`**](https://docs.python.org/3/library/json.html#json.dumps) para serializar los datos de las gráficas antes de enviarlos al [**Contexto de Django**](https://docs.djangoproject.com/en/stable/ref/templates/api/#django-template-context).

---

## 4. Rediseño del Frontend (`landingEmpleado.html`)

La estructura HTML se simplificó significativamente. La tarjeta de bienvenida ahora absorbe la información de la jornada, y las gráficas se convirtieron en enlaces.

**Código implementado (Tarjeta de Bienvenida y Gráficas):**

```html
<!-- TARJETA DE BIENVENIDA (Integra Mi Jornada) -->
<div class="welcome-card mb-4">
    <div class="welcome-content d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3">
        <div>
            <h2>¡Bienvenido, {{ perfil.primer_nombre }} {{ perfil.primer_apellido }}!</h2>
            <p class="text-white-50 mb-2">Hoy es <strong id="fechaActual"></strong></p>
            
            <!-- Píldoras de información -->
            <div class="d-flex flex-wrap gap-2 mt-3">
                <span class="welcome-pill"><i class="bi bi-briefcase me-1"></i> {{ perfil.get_cargo_display|default:"Sin cargo" }}</span>
                <span class="welcome-pill"><i class="bi bi-clock me-1"></i> {{ turno_display }}</span>
                <span class="welcome-pill"><i class="bi bi-calendar-event me-1"></i> {{ hora_entrada|default:"--" }} - {{ hora_salida|default:"--" }}</span>
                <span class="welcome-pill"><i class="bi bi-info-circle me-1"></i> {{ estado_asistencia }}</span>
                {% if proximo_descanso %}
                    <span class="welcome-pill"><i class="bi bi-calendar-check me-1"></i> Descanso: {{ proximo_descanso.fecha|date:"d/m/Y" }}</span>
                {% endif %}
            </div>
        </div>
        <button class="btn-refresh" onclick="location.reload();">
            <i class="bi bi-arrow-clockwise"></i> Refrescar
        </button>
    </div>
</div>

<!-- FILA 1: GRÁFICAS (Ahora clickeables) -->
<div class="row g-4 mb-4">
    <!-- Gráfica Estado de Tareas -->
    <div class="col-md-6">
        <a href="{% url 'tareas:empleado_tareas_list' %}" class="text-decoration-none text-reset">
            <div class="card-block card-hover-lift h-100">
                <div class="card-title">
                    <span><i class="bi bi-pie-chart me-2 text-primary"></i> Estado de Tareas</span>
                    <i class="bi bi-arrow-right-circle card-arrow"></i>
                </div>
                <div class="chart-container">
                    <canvas id="chartTareas"></canvas>
                </div>
            </div>
        </a>
    </div>
    <!-- Gráfica Asistencia -->
    <!-- ... (Estructura idéntica para chartAsistencia) -->
</div>
```

*   **Explicación:** Se utilizaron utilidades de [**Flexbox de Bootstrap**](https://getbootstrap.com/docs/5.3/utilities/flex/) (`d-flex flex-wrap gap-2`) para organizar las nuevas píldoras de información. El uso de la etiqueta `<a>` envolviendo todo el `.card-block` permite que el usuario haga clic en cualquier parte de la tarjeta de la gráfica para navegar, mejorando la accesibilidad.

---

## 5. Implementación de Chart.js y DataLabels (`dashboard.js`)

Se reescribió el script para inicializar las gráficas, registrando un plugin externo que permite visualizar los valores numéricos sin necesidad de interacción del usuario.

**Código implementado:**

```javascript
// 2. INICIALIZAR GRÁFICAS CON CHART.JS Y DATALABELS
function initCharts() {
    if (typeof Chart === 'undefined') return;

    // Registrar el plugin para mostrar los números
    Chart.register(ChartDataLabels);

    // --- Gráfica 1: Estado de tareas ---
    const ctxTareas = document.getElementById('chartTareas');
    if (ctxTareas && window.tareasChartData) {
        const data = window.tareasChartData;
        new Chart(ctxTareas, {
            type: 'doughnut',
            data: {
                labels: data.labels,
                datasets: [{
                    data: data.values,
                    backgroundColor: data.colors,
                    borderWidth: 2,
                    borderColor: 'transparent',
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '65%',
                plugins: {
                    legend: { position: 'bottom' },
                    datalabels: {
                        color: '#fff',
                        font: { weight: 'bold', size: 14 },
                        formatter: (value) => value > 0 ? value : '' // Oculta los ceros
                    }
                }
            }
        });
    }
    // ... (Gráfica de Asistencia con la misma configuración)
}
```

*   **Explicación:** El uso de [**`Chart.register(ChartDataLabels)`**](https://chartjs-plugin-datalabels.netlify.app/guide/getting-started.html) es la clave para mostrar los números. La propiedad `formatter` es una [**función flecha (Arrow function)**](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Functions/Arrow_functions) de JavaScript que evalúa si el valor es mayor a 0; si es 0, retorna una cadena vacía para mantener la gráfica limpia. También se configuró [**`maintainAspectRatio: false`**](https://www.chartjs.org/docs/latest/configuration/responsive.html#maintainaspectratio) para que la gráfica se adapte estrictamente a la altura del contenedor CSS.

---

## 6. Limpieza y Optimización de Estilos (`dashboard.css`)

Uno de los mayores logros técnicos de esta refactorización fue la reducción drástica del archivo CSS. Pasó de tener más de 800 líneas de código a menos de 150.

**Código implementado (Clases clave):**

```css
/* ============================================================
   1. WELCOME CARD
   ============================================================ */
.welcome-pill {
    background: rgba(255, 255, 255, 0.15);
    color: white;
    padding: 0.4rem 1rem;
    border-radius: var(--radius-pill);
    font-size: 0.75rem;
    font-weight: 500;
    border: 1px solid rgba(255, 255, 255, 0.2);
    backdrop-filter: blur(10px);
    display: inline-flex;
    align-items: center;
}

/* ============================================================
   2. TARJETAS Y HOVER UNIFICADO
   ============================================================ */
.card-block {
    background: var(--color-surface);
    border-radius: var(--radius-lg);
    padding: 1.25rem;
    border: 1px solid var(--color-border-soft);
    box-shadow: var(--shadow-sm);
    display: flex;
    flex-direction: column;
    transition: all 0.25s ease;
}

.card-hover-lift:hover {
    transform: translateY(-3px);
    box-shadow: var(--shadow-md);
    border-color: var(--color-primary-soft);
}

/* Flecha unificada */
.card-arrow {
    font-size: 1.2rem;
    opacity: 0.4;
    transition: all 0.25s ease;
}

a:hover .card-arrow {
    opacity: 1;
    transform: translateX(4px);
    color: var(--color-primary) !important;
}

/* ============================================================
   3. GRÁFICAS
   ============================================================ */
.chart-container {
    position: relative;
    height: 200px; 
    width: 100%;
}
```

*   **Explicación:** 
    *   La propiedad [**`backdrop-filter: blur(10px)`**](https://developer.mozilla.org/es/docs/Web/CSS/backdrop-filter) en `.welcome-pill` crea un efecto de cristal esmerilado moderno sobre el fondo rojo.
    *   Se utiliza la pseudoclase [**`:hover`**](https://developer.mozilla.org/es/docs/Web/CSS/:hover) junto con [**`transform: translateY(-3px)`**](https://developer.mozilla.org/es/docs/Web/CSS/transform) para generar un efecto de elevación tridimensional en las tarjetas.
    *   La flecha (`card-arrow`) utiliza `translateX(4px)` al hacer hover sobre el enlace padre (`a:hover`), simulando movimiento hacia adelante.
    *   Se reutilizaron las [**Variables CSS (Custom Properties)**](https://developer.mozilla.org/es/docs/Web/CSS/Using_CSS_custom_properties) definidas en `variables.css` (ej. `var(--color-surface)`, `var(--radius-lg)`), garantizando que el modo oscuro y claro funcionen perfectamente sin código adicional.

---

## 7. Conclusión

La refactorización del Dashboard del Empleado cumple a cabalidad con los requerimientos del ticket **OP-139**. El módulo ahora es mucho más rápido (menos consultas SQL), visualmente limpio, altamente responsivo (gracias a las gráficas con números fijos), y su código base es mantenible a largo plazo al integrarse correctamente con el Design System de OperPan.