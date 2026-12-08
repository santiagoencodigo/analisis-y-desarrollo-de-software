/* ==========================================================================
   Python · Tercer trimestre — trimestre-3/04-python/main.js
   Todo el contenido interactivo vive en este archivo:
   1. Código fuente de los ejercicios (se muestra y se ejecuta, una sola copia).
   2. Datos de cada módulo y de cada ejercicio con sus datos de ejemplo.
   3. Tema claro/oscuro, hero, barra de progreso, scrollspy y apariciones.
   4. Explorador de archivos con código resaltado (Prism) y consola.
   5. Ejecución de Python en el navegador con Pyodide (funciona en GitHub Pages).
   6. Buscador de ejercicios (modal de Bootstrap).
   ========================================================================== */

(() => {
    'use strict';

        /* ----------------------------------------------------------------------
       Código fuente de los ejercicios. Es la misma copia que se muestra en el
       explorador y la que ejecuta Python. Se quitaron los encabezados con datos
       personales y los datos de ejemplo (nombres, claves, correo) son ficticios.
       ---------------------------------------------------------------------- */
    const SOURCES = {
        'algoritmia/1_condicionales.py': String.raw`# Taller Python


# Selecciones de ejercicio

Seleccion_Ejercicio = int(input("Ingrese un numero de acuerdo al ejercicio que quiera ver. (1-12): "))

if Seleccion_Ejercicio == 1:
    # Ejercicio 1. Los nombre de las variables 

    #	Imprimir: A. Lunes 17, B. Martes 18, C. Miercoles 19, D. Jueves 20

    print("Lunes 17") # Mi solución es por medio de "PRINT("")" agregar los elementos a imprimir
    print("Martes 18")
    print("Miercoles 19")
    print("Jueves 20")


if Seleccion_Ejercicio == 2:
    # Ejercicio 2. Suma de dos números ingresados por pantalla

    print("Vamos a sumar dos numeros por lo que ingresa dos numeros:") # Introducción al ejercicio

    num1 = float(input("Ingresa el primer número: ")) 	# Input numero 1
    num2 = float(input("Ingresa el segundo número: ")) 	# Input numero 2

    suma = num1 + num2 # Suma entre numero 1 y 2
    
    print(f"La suma es entre {num1} y  {num2} da como resultado: {suma}") # Imprime resultados


if Seleccion_Ejercicio == 3:
    # Ejercicio 3: Número mayor

    print("Vamos a comparar dos numeros viendo cual es el mayor por lo que ingresa los siguentes dos numeros:") # Inicio de ejercicio

    num1 = float(input("Ingresa el primer número: ")) 	# Input numero 1
    num2 = float(input("Ingresa el segundo número: ")) 	# Input numero 2

    if num1 > num2: # Inicio de condicional
        print(f"El numero {num1} es mayor que el numero {num2}") # Primera Condición: numero 1 mayor que numero 2
    else:
        print(f"El numero {num2} es mayor que el numero {num1}") # Condición ELSE: donde numero 2 es mayor que el numero 1


if Seleccion_Ejercicio == 4:

    # Ejercicio 4: Número menor
    print("Vamos a comparar dos numeros viendo cual es el menor por lo que ingresa los siguentes dos numeros:") # Inicio de ejercicio

    num1 = float(input("Ingresa el primer número: ")) 	# Input numero 1
    num2 = float(input("Ingresa el segundo número: ")) 	# Input numero 2

    if num1 < num2: # Inicio de condicional
        print(f"El numero {num1} es menor que el numero {num2}") # Primera Condición: numero 1 mayor que numero 2
    else:
        print(f"El numero {num2} es menor que el numero {num1}") # Condición ELSE: donde numero 2 es mayor que el numero 1    


if Seleccion_Ejercicio == 5:

    # Ejercicio 5: Conversión de Celsius a Fahrenheit
    print("Conversión de Celsius a Fahreheint") # Para dar introducción al ejercicio

    Celsius = int(input("Ingrese el numero en Celsisu para convertirlo a Fahreheint")) # input para numero en Celsius

    Convercion = Celsius * 32 # Converción / Proceso

    print(f"Resultado: {Celsius} Celsius dan un total de {Convercion} Fahreheint") # imprime resultados


if Seleccion_Ejercicio == 6:

	# Ejercicio 6: Determinar si un número es par o impar

    print("Vamos a determinar si un número es par o no") # Inicio de ejercicio

    numero = float(input("Ingresa el primer número: ")) 	# Input numero


    if numero % 2 == 0: # Inicio de condicional
        print(f"El número {numero} es un número par")

    else:
        print(f"El número {numero} NO es un número par")


if Seleccion_Ejercicio == 7:

    # Ejercicio 7: Ingrese el nombre del proyecto del software letra por letra  e imprima 

    Nombre_Proyecto = "Analisis y Desarrollo de Software" # Variable con nombre del programa
    print("El nombre del proyecto es" + Nombre_Proyecto) # Imprime nombre del programa

    Letras_Nombre_Proyecto = list(Nombre_Proyecto) # Variable con el valor de las letras separadas del nombre del programa

    print()

    print ("Las letras del nombre del proyecto es" + Letras_Nombre_Proyecto)


if Seleccion_Ejercicio == 8:

    # Ejercicio 8: Corriga el siguiente código

    # Print(“Ficha 1234567”); Print(“Ficha2 1234567”); Print(“Ficha3 1234567”); Print(“Ficha2 1234567”)

    print("Las fichas de ADSO son:")
    
    print() # Espacio de interlinea

    # Fichas - Código Corregido
    print("Ficha 0000001") 
    print("Ficha2 000002")
    print("Ficha3 000003")
    print("Ficha2 000004")

                                                                                           
                                                                                        
if Seleccion_Ejercicio == 9:

    # Ejercicio 9:	Digite y corriga:

        #numero_secreto = 7

        #   adivinanza = int(input("Adivina el número: "))

        #   if adivinanza == numero_secreto:

        #   print("¡Acertaste!")

        #   else:
        #   print("Inténtalo de nuevo.")

    
    numero_secreto = 7

    adivinanza = int(input("Adivina el número: "))

    if adivinanza == numero_secreto:

        print("¡Acertaste!") # El problema era la identación con este print

    else:
        print("Inténtalo de nuevo.")


if Seleccion_Ejercicio == 11:

    # Ejercicio igual al 11 peros con letra secreta

    print ("Vamos a jugar un juego de adivinanzas por lo que trata de adivinar la vocal")

    vocal_secreta = "A"

    adivinanza_vocal = input("Adivina la vocal (A-U)")

    if adivinanza_vocal == vocal_secreta:
        print ("Adivinaste la vocal!")

    else:
        print ("Inténtalo de nuevo.")`,
        'algoritmia/2_operadores.py': String.raw`# Menú de Ejercicios
print("Ejercicios Operadores PYTHON")
print()
print("Menú")

print("Seleccione Número 1 Para: Las 4 Operadores (/, *, +, -, //, **)")
print("Seleccione Número 2 Para: Condicionales IF, ELIF y ELSE - Genero, Mayor de Edad")
print("Seleccione Número 3 Para: Operaciones Aplicadas a Calculo del Monto Total por Días Trabajados")
print("Seleccione Número 4 Para: Correción de Código (Condicionales) ")
print("Seleccione Número 5 Para: Tablas de Multiplicar")




print()


# Condicional para Selección de Ejercicios
seleccion_ejercicios = int(input("Ingrese el número de acuerdo al ejercicio que desea ver: "))




# Se va a realizar las 4 operaciones aritméticas básicas (suma, resta, multiplicación y división)
if seleccion_ejercicios == 1:


    # Solicita al usuario que ingrese el primer número y lo convierte a float
    print()
    numero1 = float(input("Ingresa el primer número: "))

    # Solicita al usuario que ingrese el segundo número y lo convierte a float
    print()
    numero2 = float(input("Ingresa el segundo número: "))



    # Suma de los dos números
    print()
    suma = numero1 + numero2
    print(f"La suma de {numero1} y {numero2} es: {suma}")



    # Resta de los dos números
    print()
    resta = numero1 - numero2
    print(f"La resta de {numero1} menos {numero2} es: {resta}")



    # Multiplicación de los dos números
    print()
    multiplicacion = numero1 * numero2
    print(f"La multiplicación de {numero1} por {numero2} es: {multiplicacion}")



    # División de los dos números (se verifica que el divisor no sea cero)
    print()
    if numero2 != 0:
        division = numero1 / numero2
        print(f"La división de {numero1} entre {numero2} es: {division}")
    else:
        print("No se puede dividir entre cero.")



    # Negación de Números
    print()
    numero1_negativo = -numero1 # Transforma el INT de la variable en el negativo.
    numero2_negativo = -numero2
    print(f"La negación de {numero1} es {numero1_negativo}") # Los imprime
    print(f"La negación de {numero2} es {numero2_negativo}")
    print()



    # Operador // (división entera)
    print()
    # Este operador divide dos números y devuelve la parte entera del resultado, descartando el residuo.
    a = 17
    b = 4

    resultado_div_entera = a // b  # El resultado será 4, porque 17 dividido entre 4 es 4.25, y solo se toma la parte entera.

    print("División entera (//):", resultado_div_entera)  # Muestra: 4



    # Operador ** (potencia)
    print()
    # Este operador eleva el primer operando a la potencia del segundo.
    base = 3
    exponente = 4
    resultado_potencia = base ** exponente  # El resultado será 81, porque 3 elevado a la 4 es 81.

    print("Potencia (**):", resultado_potencia)  # Muestra: 81




elif seleccion_ejercicios == 2:

    print()
    print("Condicionales IF, ELIF y ELSE - Genero, Mayor de Edad")



    # Input el nombre de la persona
    nombre = input("Introduce tu nombre: ")

    # Input de la edad de la persona y convertirla a entero
    edad = int(input("Introduce tu edad: "))

    # Pedir el sexo de la persona (femenino o masculino)
    sexo = input("Introduce tu sexo (femenino/masculino): ").lower() # Para ponerlo en minusculas



    # Verificamos si la persona es mayor de edad
    if edad >= 18:
        mayor_edad = "mayor de edad"
    else:
        mayor_edad = "menor de edad"


    # Seleccionamos mensaje según el sexo
    if sexo == "femenino":
        sexo_str = "Femenina"
    elif sexo == "masculino":
        sexo_str = "Masculino"
    else:
        sexo_str = "No especificado"


    # Imprimimos toda la información
    print()
    print()
    print("----- Información de la persona -----")
    print("Nombre: ", nombre)
    print("Edad: ", edad)
    print("Sexo: ", sexo_str)
    print("Esta persona es ", mayor_edad)





elif seleccion_ejercicios == 3:
    print()
    print("Operaciones Aplicadas a Calculo del Monto Total por Días Trabajados")

    # Solicita al usuario la cantidad de días trabajados
    dias_trabajados = int(input("Ingrese la cantidad de días trabajados: "))

    # Define el valor del día en pesos colombianos (COPS)
    valor_dia = 47450

    # Calcula el pago total multiplicando los días trabajados por el valor de cada día
    pago_total = dias_trabajados * valor_dia

    # Imprime el pago final
    print()
    print("El pago total por", dias_trabajados, "días trabajados es:", pago_total, "COPS")



elif seleccion_ejercicios == 4:
    print()
    print("Correción - Error encontrado en el código propuesto por el instructor")

    X = 5
    if X > 9:
        print("Verdadero!")
    else:
        print("Falso!")

    print()



elif seleccion_ejercicios == 5:
    print()
    print("Tablas de Multiplicar")
    
    # Solicita al usuario el número del cual desea ver la tabla de multiplicar
    numero = int(input("¿De qué número quieres ver la tabla de multiplicar?: "))

    # Usa range para multiplicar desde el 1 hasta el 10
    for i in range(1, 11):
        resultado = numero * i
        print(f"{numero} x {i} = {resultado}")




else:

    print("No existe este ejercicio")
`,
        'algoritmia/3_listas.py': String.raw`# Menú Ejercicios
print("")
print("Menú de Ejercicios")
print()

print("Inserte el numero 1 para: Ejercicio de Listas (A-E)")
print("Inserte el numero 2 para: Ejercicio de Listas Inmutables")
print("Inserte el numero 3 para: Ejercicio de Numero Random")
print("Inserte el numero 4 para: Ejercicio de Extracción de valores en una cadena de carácteres")
print("Inserte el numero 5 para: Ejercicio de Concatenar texto con numeros")
print("Inserte el numero 6 para: Modulo 1")


seleccion_ejercicio = int(input("Inserte el numero de acuerdo al ejercicio que desea ver (1-10): " ))




if seleccion_ejercicio == 1:
    # Ejercicio de impresión de indices en una lista
    lista = ["a", "b", "c", "d", "e"]

    print(lista[1]) # Imprime b
    print(lista[2]) # Imprime c
    print(lista[3]) # Imprime d
    print(lista[4]) # Imprime e
    print(lista[-1]) # Imprime e  




elif seleccion_ejercicio == 2: 
    # Listas inmutables, es decir una vez declaradas no se pueden realizar modificaciones sobre ellas.
    
    valores_mixtos = (1, "hola", 2.5, False)
    print(valores_mixtos) 
    print()




elif seleccion_ejercicio == 3:
    # Random números aleatorios
    import random
    print(random.randrange(1, 10))




elif seleccion_ejercicio == 4:
    # Extre valores de una cadena de caracteres en
    txt = "Ficha 1234567 tercer trimestre 2025!"
    print("tercer" in txt)     




elif seleccion_ejercicio == 5:
    a = "ficha"
    b = "1234567"
    c = a + "" + b
    print(c)

    # Mi ejercicio

    s="Ana"
    a="Pérez"
    n="Gómez"
    t="Mi nombre es: "
    i=" y tengo"
    a="12 años"
    
    print()
    print(f"{t}{s} {m} {n}{i} {a}")




elif seleccion_ejercicio == 6:

    # Modulo 1 - Concatenación 

    import datetime
    Fecha = datetime.datetime.now()

    Nombre = "Ana Pérez Gómez"
    Ficha = "1234567"

    print(f"Hola soy {Nombre} estoy en la ficha {Ficha} y hoy es {Fecha}")

    print(Fecha.year)
    print(Fecha.day)



    # Math

    # Lista de números
    numeros = [5, 10, 25, 30, 10, 5, 5]

    # Valor mínimo
    x = min(numeros)
    print("El valor mínimo es:", x)
    print()

    # Valor máximo
    y = max(numeros)
    print("El valor máximo es:", y)
    print()

    # Suma total
    total = sum(numeros)
    print("La suma de todos los números es:", total)
    print()

    # Promedio (media)
    promedio = sum(numeros) / len(numeros)
    print("El promedio es:", promedio)
    print()

    # Contar cuántas veces aparece un número (por ejemplo, el 5)
    cantidad_5 = numeros.count(5)
    print("El número 5 aparece:", cantidad_5, "veces")
    print()


    # ABS

    x = abs(-7.25)
    print(x)


    # Un modulo son de instrucciones en un bloque de código




`,
        'poo/usuario.py': String.raw`class Usuario:
    def __init__(self, nombre, apellido, usuario, contraseña, correo):
        self.nombre = nombre
        self.apellido = apellido
        self.usuario = usuario
        self.contraseña = contraseña
        self.correo = correo
        self.sesion_iniciada = False  # Control de acceso
    
    def iniciar_sesion(self):
        print("==== INICIO DE SESIÓN ====")
        nombre = input("Ingrese nombre de usuario: ")
        contraseña = input("Ingrese la clave de su cuenta: ")

        if nombre == self.usuario and contraseña == self.contraseña:
            print("Inicio de sesión exitoso\n")
            self.sesion_iniciada = True
        else:
            print("Datos incorrectos. No puedes continuar.\n")
            self.sesion_iniciada = False

    def cerrar_sesion(self):
        if not self.sesion_iniciada:
            print("No se puede cerrar sesión porque no has iniciado sesión.\n")
            return
        
        opcion = int(input("¿Desea cerrar sesión? (1 = Sí / 2 = No): "))

        if opcion == 1:
            print("Cerraste sesión correctamente.\n")
            self.sesion_iniciada = False
        else:
            print("La sesión permanece abierta.\n")

    def publicar_comentarios(self):
        if not self.sesion_iniciada:
            print("No puedes publicar comentarios sin iniciar sesión.\n")
            return

        opcion = int(input("¿Desea agregar un comentario? (1 = Sí / 2 = No): "))

        if opcion == 1:
            comentario = input("Escriba su comentario: ")
            print(f"Comentario Publicado: {comentario}\n")
        else:
            print("No se publicará ningún comentario.\n")
`,
        'poo/modulo.py': String.raw`from usuario import Usuario

# Crear usuario de prueba
usuario1 = Usuario(
    nombre="Ana",
    apellido="Pérez",
    usuario="ana_dev",
    contraseña="4321",
    correo="ana@ejemplo.com"
)

# 1. Primero intenta iniciar sesión
usuario1.iniciar_sesion()

# Si no inició sesión correctamente, termina programa aquí
if not usuario1.sesion_iniciada:
    exit()   # Evita que continúe

# 2. Puede publicar comentario
usuario1.publicar_comentarios()

# 3. Puede cerrar sesión
usuario1.cerrar_sesion()
`,
        'poo/poo-1.py': String.raw`# Temario: Programación Orientada a Objetos (POO)



# --------------------------------------------------------------------------------------




# Funciones

# Son bloques de código que realizan una tarea en especifico que se puede llamar cuando se necesita.




# Ejercicio 1

x = 300

def myfunc():
    x = 200
    print(x)




# Ejercicio 2

def myfunc2():
    global x
    x = 100

y = "global"




# Ejercicio 3

def outer():
    x = "enclosing"
    def inner():
        x = "local"
        print("Inner;", x)
    inner()
    print("Outer:", x)




# Ejercicio 4

def changecase(func): # Define una función llamada changecase que recibe como parametro func
                      # Un parametro es una variable que se puede recibir información desde afuera

    def myinner(): # Se define otra función myinner en donde modifica el parametro de la función func por otro texto

        return func().upper() # Entonces retorna el valor de func, pero en UPPER = Mayusculas
    return myinner # Devuelve el valor de myinner

    # el parametro func, recibe el valor del retorno del siguente bloque changecase

@changecase # Indica que la siguente función será decorada por changecase por lo que:
            # Python Literalmente Entiende changecase = myfunction

def myfunction(): # Esta función simplemente retorna el string "Hello Python"
    return "Hello Python"




# Ejercicio 5
def mathwithdaysweek():
    day = int(input("Escriba un número del 1-7: "))

    match day:
        case 1:
            print("Monday")
        case 2:
            print("Tuesday")
        case 3:
            print("Wednesday")
        case 4:
            print("Thursday")
        case 5:
            print("Friday")
        case 6:
            print("Saturday")
        case 7:
            print("Sunday")   
        case _:
            print("Looking Forward to te weekend")                     




# Ejercicio 6
def mathwithmonth():
    month = int(input("Escriba un número del mes: "))
    day = int(input("Escriba un número del día de la semana 1-7: "))
    match day:
        case 1 | 2 | 3 | 4 | 5 if month == 4:
            print("A weekday in April")
        case 1 | 2 | 3 | 4 | 5 if month == 5:
            print("A weekday in May")
        case _:
            print("No Match")




# Ejercicio 7 - Clases y Objetos: Programación Orientada a Objetos (POO)
class Coche: # La palabra class define que va a ser una clase y el nombre será Coche
             # Esto sirve como plantilla para crear carros.
             # Def - Define una función
    def __init__(self, marca, modelo): # Definir __init__ es un método constructor que se ejecuta automaticamente al crear un objeto.
             # Self referencia al propio objeto por lo que permite acceder a sus atributos

             # 
        self.marca = marca
        self.modelo = modelo
        self.arrancado = False

    def arrancar(self):
        self.arrancado = True
        print(f'{self.marca}{self.modelo} ha arrancado.')

    def parar(self):
        self.arrancado = False
        print(f'{self.marca}{self.modelo} ha parado.')

c1 = Coche("Carro Electronico", "Tesla")




# Ejercicio 8 - Clase Planetas
class Planeta:
    def __init__(self, redonda, agua, dia, noche):
        self.redonda = redonda
        self.agua = agua
        self.dia = dia
        self.noche = noche

planeta_tierra = Planeta("Redondo", "Mucha Agua", "12 horas de día", "12 horas de noche")
        



# Ejercicio 9 - Clase Usuario

class Usuario:
    def __init__(self, nombre, apellido, usuario, contraseña, correo):
        # Inicialización de atributos
        self.nombre = nombre
        self.apellido = apellido
        self.usuario = usuario
        self.contraseña = contraseña
        self.correo = correo
    
    def iniciar_sesion(self):
        #Implementación Función Inicio Sesión
        nombre = input("Ingrese nombre de usuario: ")
        nombre_base_de_datos = "ana_dev"

        contraseña = input("Ingrese la clave de su cuenta: ")
        contraseña_base_de_datos = "clave_demo"

        if nombre == nombre_base_de_datos and contraseña == contraseña_base_de_datos:
            print("Bienvenido al sistema")
        else:
            print("Datos Ingresados Incorrectos, Intentalo nuevamente.")


    def cerrar_sesion(self):
        # Implementacion Función Cierre Sesión

        cierre_sesion = int(input("¿Desea cerrar sesión? - Ingrese 1 para Si - Ingrese 2 para No"))
        if cierre_sesion == 1:
            print("Cerraste Sesión")
        else:
            print("La sesión se mantiene abierta")

    def publicar_comentarios(post_id, comentario):
        # Implementación Función Publicación Comentario
        comentario = input("¿Desea agregar un comentario?: 1 para si, 2 para no")

        if comentario == 1:
            comentario_usuario = input("Redacte su comentario:")
        elif comentario == 2:
            print("Ok.")

        print(f'Comentario Publicado: {comentario_usuario}')




# --------------------------------------------------------------------------------------




# Menú de Temarios/Ejercicios

print("A continuación diferentes ejercicios")

print()

print("Seleccione 1 para: Primera Función")
print("Seleccione 2 para: Segunda Función ")
print("Seleccione 3 para: Tercera Función Función")
print("Seleccione 4 para: uso de changecase")
print("Seleccione 5 para: CASE - Days Weeks")
print("Seleccione 6 para: CASE and IF - Days Month")
print("Seleccione 7 para: Impresión CLASE Carro- Objeto 1")
print("Seleccione 8 para: Impresión CLASE Planeta- Objeto 1")
print("Seleccione 9 para: Clase Usuario- Objeto 1")
print()



seleccion_temario = int(input("Escriba el numero: "))




# --------------------------------------------------------------------------------------



# Condicionales - Ejercicios/Temario

if seleccion_temario == 1:
    myfunc()

elif seleccion_temario == 2:
    myfunc2()

elif seleccion_temario == 3:
    outer()

elif seleccion_temario == 4:
    print(myfunction())

elif seleccion_temario == 5:
    mathwithdaysweek()

elif seleccion_temario == 6:
    mathwithmonth()

elif seleccion_temario == 7:
    print(c1.arrancado, c1.marca, c1.modelo)

elif seleccion_temario == 8:
    print(planeta_tierra.agua)


else:
    print("Este ejercicio no existe.")
`,
        'poo/poo-2.py': String.raw`def taller28noviembredel2025():
    # Primera Función - Estudiante
    class Estudiante():
        def __init__(self, nombre, nota):
            self.nombre = nombre
            self.nota = nota

        def imprimir(self):
            print(f'Nombre: {self.nombre} y la nota es: {self.nota}')

        def resultados(self):
            if self.nota >= 7:
                print("Has Aprobado!")
            else:
                print('No has Aprobado.')

    estudiante1 = Estudiante('Pedro', 5)            
    print(estudiante1)
    print(estudiante1.resultados())




    # Evidencia No 1.
    # Crea una clase "persona" con atributos nombre y edad. Además, hay que crear:
    # Un método "cumpleaños" que aumente 1 la edad de la persona cuando se invoque 
    # sobre un objeto creado con "persona"
    # Tendriamos que lograr ejecutar el siguente código con la case creada:

    class Persona():
        def __init__(self, nombre, apellido, edad, ficha, telefono):
            self.nombre = nombre
            self.apellido = apellido
            self.edad = edad
            self.ficha = ficha
            self.telefono = telefono
            
        def cumpleaños(self):
            self.edad += 1 # Esto hace que se sume cada vez en 1
            print(f'Feliz Cumpleaños {self.nombre} {self.apellido} ahora tienes {self.edad} años.')
            print(f'Su numero celular es: {self.telefono}')
            print(f'Usted pertenece a la ficha: {self.ficha}')


    p = Persona('Ana', 'Pérez', 18, 1234567, 3001234567)
    p.cumpleaños() # Ejecuta el metodo




    # Ejercicio 3 - Calculadora
    # Realiza un programa en el cual se declaren:

    # dos valores enteros por teclado utilizando el método __init__
    # calcular después la suma, resta, multiplicación y división
    # Utilizar un método para cada una e imprimir los resultados obtenidos

    class calculadora():
        def __init__(self, num1, num2):
            self.num1 = num1
            self.num2 = num2

        def suma(self):
            resultado = self.num1+self.num2
            print(f'El resultado de la suma es: {self.num1} + {self.num2} = {resultado}')

        def resta(self):
            resultado = self.num1-self.num2
            print(f'El resultado de la resta es: {self.num1} - {self.num2} = {resultado}')

        def multiplicacion(self):
            resultado = self.num1*self.num2
            print(f'El resultado de la multiplicacion es: {self.num1} x {self.num2} = {resultado}')

        def division(self):
            resultado = self.num1/self.num2
            print(f'El resultado de la suma es: {self.num1} / {self.num2} = {resultado}')

    num1operacion = int(input('ingrese el primer numero: '))
    num2operacion = int(input('ingrese el segundo numero: '))

    operacion = calculadora(num1operacion, num2operacion)
    operacion.multiplicacion()
    operacion.division()
    operacion.resta()
    operacion.suma()










# -----------------------------------------------------------------------------------------------------------










while True:
    # Menú de Evidencia

    print("Seleccioné 0 para Salir del Programa")

    print()

    print("Seleccione 1 para - Consola (Qué hemos visto en clase)")
    print("Seleccione 2 para - Clase Triangulo")
    print("Seleccione 3 para - Clase Empleado")
    print("Seleccione 4 para - Clase Circulo")
    print("Seleccione 5 para - Clase Producto")
    print("Seleccione 6 para - Clase Cuenta Bancaria")

    print()

    seleccion_trabajo = int(input("Selecciona tu ejercicio: "))

    if seleccion_trabajo == 0:
        print("Saliendo del programa...")
        break




    elif seleccion_trabajo == 1:
        taller28noviembredel2025()





    elif seleccion_trabajo == 2:
        print('Ejercicio Clase Triángulo')

        # Clase Triángulo

        # Crea una clase llamada Triangulo que tenga los atributos base, altura y 
        # lado. Luego, crea métodos para calcular el área y el perímetro del triángulo.

        class Triangulo():
            def __init__(self, base, altura, lado):
                self.base = base
                self.altura = altura
                self.lado = lado
            
            def calculoArea(self):
                print()
                base = int(input("Ingrese el valor de la base del triángulo: "))
                altura = int(input("Ingrese el valor de la altura del triángulo: "))
                lado = int(input("Ingrese el valor de la lado del triángulo: "))
                print()

                CalcularArea = base * altura / 2
                print(f'El area del Triangulo es: {CalcularArea}')
            
            def calculoPerimetro(self):
                print("a")  





    elif seleccion_trabajo == 3:
        print()

        # Clase Empleado

        # Crea una clase llamada Empleado que tenga los atributos nombre, salario y
        # Departamento. Luego, crea un método para aplicar un aumento del salario del empleado.

        class Empleado():
            def __init__(self, nombre, salario, departamento):
                self.nombre = nombre
                self.salario = salario
                self.departamento = departamento
            
            def aumentoSalario(self):
                print("Aumento Salario")






    elif seleccion_trabajo == 4:
        print("a")

        # Clase Circulo

        # Crea una clase llamada Circulo que tenga el atributo radio y métodos para
        # Calcular esa area y el perimetro del circulo

        class Circulo():
            def __init__(self, radio):
                self.radio

            def areaCirculo(self):
                print("Area Circulo")
            
            def perimetroCirculo(self):
                print("Perimeto Circulo")
                





    elif seleccion_trabajo == 5:
        print()

        # Clase Producto

        # Crea una clase llamada producto que tenga los atributos nombre, precio y cantidad.
        # Luego, crea un metodo para calcular el valor total de todo el inventario

        class producto():
            def __init__(self, nombre, precio, cantidad):
                self.nombre = nombre
                self.precio = precio
                self.cantidad = cantidad

            def calcularInventario(self):
                print("Calcular Inventario")






    elif seleccion_trabajo == 6:
        print()

        # Clase Cuenta Bancaria 
    
        # Crea una clase llamada CuentaBancaria que tenga los atributos titular, saldo y tipo.
        # Luego, crea métodos para depositar y retirar el dinero de la cuenta

        class cuenta_bancaria():
            def __init__(self, titular, saldo, tipoCuenta):
                self.titular = titular
                self.saldo = saldo
                self.tipoCuenta = tipoCuenta

            def depositar(self):
                print("Depositar Dinero a Cuenta Bancaria")

            def retirar(self):
                print("Retirar Dinero de Cuenta Bancaria")





    else:
        print("Este ejercicio no existe")
`,
        'modulos/calculadora.py': String.raw`#import 3_Algoritmia_POO

# Calculadora

def suma(num1, num2):
    return num1 + num2 
    
def resta(num1, num2):
    return num1 - num2 
    
def multiplicacion(num1,num2):
    return num1 * num2 

def division(num1,num2):
    return num1 / num2 


print()
print("Menú Principal")

num1=int(input("Inserte el numero 1 para su operación: "))
num2=int(input("Inserte el numero 2 para su operación: "))  
seleccion_operacion=int(input("Inserte 1 para sumar, 2 para restar, 3 para multiplicar, 4 para dividir: "))  

if seleccion_operacion != 1|2|3|4:
    # Proceso

    if seleccion_operacion == 1:
        print(f"el numero {num1} sumado con el numero {num2} da igual a {suma(num1,num2)}")

    elif seleccion_operacion == 2:
        print(f"el numero {num1} restando con el numero {num2} da igual a {resta(num1,num2)}")

    elif seleccion_operacion == 3:
        print(f"el numero {num1} multiplicador por el numero {num2} da igual a {multiplicacion(num1,num2)}")

    elif seleccion_operacion == 4:
        print(f"el numero {num1} dividido por el numero {num2} da igual a {division(num1,num2)}")
    else:
        print("Operación Invalida, Vuelva a intentarlo.")   

else:
    print("Operación Invalida, Vuelva a Intentarlo")
`,
        'modulos/ejercicios_y_datos.py': String.raw`# Función Datos Para Importar

def datos():

        print()
        print("A continuación debe registrar sus datos personales.")
        print()

        nombre = input("Digite su nombre: ")
        ficha = int(input("Digite la ficha a la que pertenece (ej: 1234567): "))
        nota1 = float(input("Digite la primera nota: "))
        nota2 = float(input("Digite la segunda nota: "))

        return nombre, ficha, nota1, nota2




# -------------------------------------------------------------------------------------------------------------



# Funcion tablas de multiplicar

def multiplicar():
    numero = int(input("¿Qué numero deseas mirar sus tablas de multiplicar?"))

    for i in range(1,11):
        resultado = numero * i
        print(f"El numero {numero} multiplicado por {i} da = {resultado}")

    



# -------------------------------------------------------------------------------------------------------------




if __name__ == "__main__": # Esto lo utilizo para ejecutar los ejercicios solamente en este archivo y no en los otros porque se importa

    # Función Ejercicios de lo que se practico en clase

    def ejercicios():

        # Menú
        print("A continuación ejercicios de PYTHON del día 14/11/2025")
        print()
        print("Seleccione 1 para mirar ejercicio: Estructura de control FOR")
        print("Seleccione 2 para mirar ejercicio: Estructura de control FOR IN RANGE")
        print("Seleccione 3 para mirar ejercicio: Dos Ciclos FOR anidados")
        print("Seleccione 4 para mirar ejercicio: PASS")
        print("Seleccione 5 para mirar MODULO DATOS")
        print("Seleccione 6 para mirar MODULO TABLAS DE MULTIPLICAR")





        # Selección de Ejercicios / Condicionales
        seleccion_ejercicios = int(input("Escriba el número de acuerdo al ejercicio que desee ver: "))



        # ---



        if seleccion_ejercicios == 1:
            # Estructuras de control - for

            fruits = ["apple", "banana", "cherry"]

            for x in fruits:
                if x == "banana":
                    break
                print(x)




        # ---




        elif seleccion_ejercicios == 2:
            # Estructura de control for in range
            for x in range(31):
                print(x)
            else:
                print("Finally Finished")




        # ---



        elif seleccion_ejercicios == 3:
            # Estructura de control for 
            colores = ["red", "big", "tasty"] # Lista colores
            fruits = ["apple", "banana", "cherry"] # Lista Fruits

            # En este ejercicio se ve lo que se llama dos ciclos FOR anidados.

            for x in colores: # Este FOR: recorre cada uno de los elementos en la lista colores ("red", "big", "tasty")

                for y in fruits: # Este for toma cada elemento guardandolo en "y" tomandolo desde la lista FRUITS.
                    print(x ,y) # Por cada color, pasara por cada fruta e imprimira los dos.




        # ---



        elif seleccion_ejercicios == 4:
            for x in [0,1,2,3,4]:
                pass





        elif seleccion_ejercicios == 5:
        # Modulo de calculo de notas
            datos()

        elif seleccion_ejercicios == 6:
        # Modulo de tablas de multiplicar
            multiplicar()            

        else:
            print("El ejercicio no existe")

    ejercicios() # Para ejecutar mi código
`,
        'modulos/modulo.py': String.raw`import calculadora
`,
        'modulos/modulo-datos.py': String.raw`from ejercicios_y_datos import datos

nombre, ficha, nota1, nota2 = datos()

print(f"nombre {nombre}")
print(f"ficha {ficha}")
print(f"nota1 {nota1}")
print(f"nota2 {nota2}")

promedio = nota1 + nota2

print()
print("Su promedio es", promedio)

if promedio < 5:
    print(f"No aprobo su nota es: {promedio}, vuelve a intentarlo...")
else:
    print(f"Felicitaciones, aprobo y su nota es: {promedio}")
`,
        'modulos/modulo-tablas.py': String.raw`from ejercicios_y_datos import multiplicar
`
    };


    /* ----------------------------------------------------------------------
       Configuración
       ---------------------------------------------------------------------- */
    const PYODIDE_VERSION = '0.26.4';
    const PYODIDE_BASE = `https://cdn.jsdelivr.net/pyodide/v${PYODIDE_VERSION}/full/`;
    const THEME_KEY = 'adso-python-theme';
    const FOLDERS = { algoritmia: '02-algoritmia', poo: '01-poo', modulos: '03-modulos' };
    const REDUCE_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ----------------------------------------------------------------------
       Datos: módulos, archivos y ejercicios
       (answers = respuestas que recibe input(), en orden)
       ---------------------------------------------------------------------- */
    const MODULES = {
        algoritmia: {
            id: 'algoritmia',
            title: 'Algoritmia',
            folder: '02-algoritmia',
            files: [
                {
                    name: '1_condicionales.py',
                    summary: 'Ejercicios de condicionales y lógica básica, desde imprimir datos hasta corregir errores de indentación. Un menú pide el número del ejercicio.',
                    footnote: 'El ejercicio 10 no está implementado en el archivo, por eso la numeración salta del 9 al 11.',
                    exercises: [
                        { n: '1', title: 'Imprimir días', desc: 'Muestra los días de la semana con sus fechas.', answers: ['1'] },
                        { n: '2', title: 'Suma de dos números', desc: 'Solicita dos números y muestra su suma.', answers: ['2', '7.5', '2.5'] },
                        { n: '3', title: 'Número mayor', desc: 'Compara dos números e indica cuál es mayor.', answers: ['3', '12', '8'] },
                        { n: '4', title: 'Número menor', desc: 'Compara dos números e indica cuál es menor.', answers: ['4', '12', '8'] },
                        { n: '5', title: 'Celsius a Fahrenheit', desc: 'Convierte una temperatura de Celsius a Fahrenheit.', answers: ['5', '25'] },
                        { n: '6', title: 'Par o impar', desc: 'Determina si un número es par o impar.', answers: ['6', '14'] },
                        { n: '7', title: 'Nombre del proyecto letra por letra', desc: 'Imprime las letras del nombre del proyecto usando list().', answers: ['7'] },
                        { n: '8', title: 'Corrección de código', desc: 'Corrige la sintaxis de varias sentencias print().', answers: ['8'] },
                        { n: '9', title: 'Adivina el número', desc: 'Juego para adivinar un número secreto.', answers: ['9', '7'] },
                        { n: '11', title: 'Adivina la vocal', desc: 'Juego para adivinar una vocal secreta.', answers: ['11', 'A'] }
                    ]
                },
                {
                    name: '2_operadores.py',
                    summary: 'Operadores aritméticos, condicionales y cálculos aplicados. Cada ejercicio se elige desde un menú interactivo.',
                    exercises: [
                        { n: '1', title: 'Las 4 operaciones básicas', desc: 'Suma, resta, multiplicación y división, más negación, división entera (//) y potencia (**).', answers: ['1', '17', '4'] },
                        { n: '2', title: 'Condicionales if, elif y else', desc: 'Pide nombre, edad y sexo, determina si es mayor de edad y muestra la información.', answers: ['2', 'Ana', '20', 'femenino'] },
                        { n: '3', title: 'Monto total por días trabajados', desc: 'Multiplica los días trabajados por el valor del día.', answers: ['3', '15'] },
                        { n: '4', title: 'Corrección de código', desc: 'Corrige un error en una estructura condicional.', answers: ['4'] },
                        { n: '5', title: 'Tablas de multiplicar', desc: 'Genera la tabla de multiplicar de un número del 1 al 10.', answers: ['5', '7'] }
                    ]
                },
                {
                    name: '3_listas.py',
                    summary: 'Listas, tuplas, números aleatorios, cadenas y funciones integradas como min, max, sum, len, count y abs.',
                    exercises: [
                        { n: '1', title: 'Listas (A-E)', desc: 'Accede a elementos de una lista por índices positivos y negativos.', answers: ['1'] },
                        { n: '2', title: 'Listas inmutables (tuplas)', desc: 'Declara una tupla con valores mixtos y la imprime.', answers: ['2'] },
                        { n: '3', title: 'Número aleatorio', desc: 'Genera un número aleatorio entre 1 y 10 con random.randrange().', answers: ['3'] },
                        { n: '4', title: 'Extracción de valores en cadena', desc: 'Verifica si una palabra está contenida en una cadena con in.', answers: ['4'] },
                        { n: '5', title: 'Concatenar texto con números', desc: 'Une cadenas de texto y variables usando f-strings.', answers: ['5'] },
                        { n: '6', title: 'Módulo 1', desc: 'Trabaja con datetime, funciones matemáticas (min, max, sum, len, count, abs) y concatenación.', answers: ['6'] }
                    ]
                }
            ]
        },

        poo: {
            id: 'poo',
            title: 'POO',
            folder: '01-poo',
            files: [
                {
                    name: 'usuario.py',
                    summary: 'Define la clase Usuario con atributos y métodos para iniciar sesión, cerrar sesión y publicar comentarios.',
                    emptyHint: 'Este archivo solo define la clase Usuario, por eso no imprime nada. Se usa desde modulo.py.',
                    related: { file: 'modulo.py', label: 'Abrir modulo.py' },
                    exercises: []
                },
                {
                    name: 'modulo.py',
                    summary: 'Importa la clase Usuario y demuestra su uso: crea un usuario, inicia sesión, publica un comentario y cierra sesión.',
                    exercises: [
                        { n: 'A', title: 'Flujo completo', desc: 'Inicia sesión con los datos correctos, publica un comentario y cierra sesión.', answers: ['ana_dev', '4321', '1', 'Muy buena clase', '1'] },
                        { n: 'B', title: 'Datos incorrectos', desc: 'Con una clave equivocada el programa termina con exit().', answers: ['ana_dev', '0000'] }
                    ]
                },
                {
                    name: 'poo-1.py',
                    summary: 'Ejercicios iniciales: funciones y alcance de variables, decoradores, match-case y las primeras clases (Coche, Planeta, Usuario).',
                    exercises: [
                        { n: '1', title: 'Primera función', desc: 'Variable local dentro de una función: imprime 200 aunque la x global valga 300.', answers: ['1'] },
                        { n: '2', title: 'Segunda función', desc: 'Usa global para modificar x desde dentro de la función. No imprime nada.', answers: ['2'] },
                        { n: '3', title: 'Tercera función', desc: 'Variables enclosing y locales en funciones anidadas.', answers: ['3'] },
                        { n: '4', title: 'Uso de changecase', desc: 'Un decorador convierte a mayúsculas el texto que devuelve la función.', answers: ['4'] },
                        { n: '5', title: 'match-case: días de la semana', desc: 'Convierte un número del 1 al 7 en el nombre del día.', answers: ['5', '3'] },
                        { n: '6', title: 'match-case con if: días y mes', desc: 'Combina el día de la semana con el mes usando guardas.', answers: ['6', '4', '2'] },
                        { n: '7', title: 'Clase Coche', desc: 'Crea un objeto Coche e imprime sus atributos.', answers: ['7'] },
                        { n: '8', title: 'Clase Planeta', desc: 'Crea un objeto Planeta e imprime uno de sus atributos.', answers: ['8'] },
                        { n: '9', title: 'Clase Usuario', desc: 'La clase está definida en el archivo, pero el menú todavía no tiene una rama para esta opción.', answers: ['9'] }
                    ]
                },
                {
                    name: 'poo-2.py',
                    summary: 'Ejercicios avanzados: clases Estudiante, Persona y Calculadora, y un menú interactivo con las clases Triangulo, Empleado, Circulo, Producto y CuentaBancaria.',
                    exercises: [
                        { n: '1', title: 'Consola: lo visto en clase', desc: 'Estudiante, Persona con cumpleaños() y una calculadora con un método por operación.', answers: ['1', '12', '4', '0'] },
                        { n: '2', title: 'Clase Triangulo', desc: 'Declara la clase con base, altura y lado, y los métodos de área y perímetro.', answers: ['2', '0'] },
                        { n: '3', title: 'Clase Empleado', desc: 'Declara la clase con nombre, salario y departamento, y un método de aumento.', answers: ['3', '0'] },
                        { n: '4', title: 'Clase Circulo', desc: 'Declara la clase con radio y métodos para área y perímetro.', answers: ['4', '0'] },
                        { n: '5', title: 'Clase Producto', desc: 'Declara la clase con nombre, precio y cantidad, y un método de inventario.', answers: ['5', '0'] },
                        { n: '6', title: 'Clase Cuenta bancaria', desc: 'Declara la clase con titular, saldo y tipo, y métodos para depositar y retirar.', answers: ['6', '0'] }
                    ]
                }
            ]
        },

        modulos: {
            id: 'modulos',
            title: 'Módulos',
            folder: '03-modulos',
            files: [
                {
                    name: 'calculadora.py',
                    summary: 'Módulo con funciones de suma, resta, multiplicación y división, y un menú que pide dos números y la operación.',
                    exercises: [
                        { n: 'A', title: 'Sumar 8 y 2', desc: 'Elige la operación 1 con los números 8 y 2.', answers: ['8', '2', '1'] },
                        { n: 'B', title: 'Dividir 9 entre 3', desc: 'Elige la operación 4 con los números 9 y 3.', answers: ['9', '3', '4'] },
                        { n: 'C', title: 'Operación inválida', desc: 'Con un código fuera del 1 al 4 muestra el mensaje de error.', answers: ['8', '2', '9'] }
                    ]
                },
                {
                    name: 'ejercicios_y_datos.py',
                    summary: 'Módulo con las funciones datos() y multiplicar(), y un menú de práctica protegido por if __name__ == "__main__".',
                    exercises: [
                        { n: '1', title: 'Estructura for', desc: 'Recorre una lista de frutas y se detiene con break.', answers: ['1'] },
                        { n: '2', title: 'for in range', desc: 'Cuenta de 0 a 30 y usa else al terminar el ciclo.', answers: ['2'] },
                        { n: '3', title: 'Dos ciclos for anidados', desc: 'Combina cada color con cada fruta.', answers: ['3'] },
                        { n: '4', title: 'pass', desc: 'Un ciclo que no hace nada gracias a pass.', answers: ['4'] },
                        { n: '5', title: 'Módulo datos', desc: 'Pide nombre, ficha y dos notas con la función datos().', answers: ['5', 'Ana', '1234567', '3.5', '4.0'] },
                        { n: '6', title: 'Tablas de multiplicar', desc: 'Genera la tabla de un número con la función multiplicar().', answers: ['6', '7'] }
                    ]
                },
                {
                    name: 'modulo.py',
                    summary: 'Importa el módulo calculadora. Como calculadora.py tiene su menú fuera de funciones, al importarlo el menú se ejecuta.',
                    exercises: [
                        { n: 'A', title: 'Importar calculadora', desc: 'Importar el módulo ejecuta su menú: pide dos números y la operación.', answers: ['8', '2', '1'] }
                    ]
                },
                {
                    name: 'modulo-datos.py',
                    summary: 'Importa solo la función datos() desde ejercicios_y_datos y calcula un resultado con validación.',
                    exercises: [
                        { n: 'A', title: 'Aprobado', desc: 'Notas 3.0 y 4.5: el resultado supera el mínimo.', answers: ['Ana', '1234567', '3.0', '4.5'] },
                        { n: 'B', title: 'No aprobado', desc: 'Notas 2.0 y 1.5: el resultado queda por debajo del mínimo.', answers: ['Luis', '1234567', '2.0', '1.5'] }
                    ]
                },
                {
                    name: 'modulo-tablas.py',
                    summary: 'Importa solo la función multiplicar() desde ejercicios_y_datos.',
                    emptyHint: 'Este archivo solo importa multiplicar(). Importar una función no la ejecuta, por eso no imprime nada. Para ver la tabla, ejecuta ejercicios_y_datos.py y elige la opción 6.',
                    related: { file: 'ejercicios_y_datos.py', label: 'Abrir ejercicios_y_datos.py' },
                    exercises: []
                }
            ]
        }
    };

    /* ----------------------------------------------------------------------
       Utilidades
       ---------------------------------------------------------------------- */
    const $ = (sel, root = document) => root.querySelector(sel);
    const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
    const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
    const esc = (text) => String(text).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const norm = (text) => String(text).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

    async function copyText(text) {
        try {
            await navigator.clipboard.writeText(text);
            return true;
        } catch (err) {
            const area = document.createElement('textarea');
            area.value = text;
            area.style.cssText = 'position:fixed;opacity:0;top:0;left:0';
            document.body.appendChild(area);
            area.select();
            let ok = false;
            try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
            area.remove();
            return ok;
        }
    }

    function highlight(codeEl, text) {
        codeEl.textContent = text;
        if (window.Prism) window.Prism.highlightElement(codeEl);
    }

    /* ----------------------------------------------------------------------
       Tema claro / oscuro
       ---------------------------------------------------------------------- */
    function initTheme() {
        const root = document.documentElement;
        const toggle = $('#themeSwitch');
        if (!toggle) return;

        const sync = () => toggle.setAttribute('aria-checked', String(root.getAttribute('data-bs-theme') === 'dark'));
        sync();

        toggle.addEventListener('click', () => {
            const next = root.getAttribute('data-bs-theme') === 'dark' ? 'light' : 'dark';
            root.classList.add('theme-transition');
            root.setAttribute('data-bs-theme', next);
            try { localStorage.setItem(THEME_KEY, next); } catch (e) { /* almacenamiento no disponible */ }
            sync();
            setTimeout(() => root.classList.remove('theme-transition'), 450);
        });
    }

    /* ----------------------------------------------------------------------
       Barra de progreso, sombra del navbar y botón para volver arriba
       ---------------------------------------------------------------------- */
    function initScrollUI() {
        const header = $('.main-header');
        const bar = $('#readProgress');
        const toTop = $('#toTop');
        let ticking = false;

        const update = () => {
            const y = window.scrollY;
            const max = document.documentElement.scrollHeight - window.innerHeight;
            if (bar) bar.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
            if (header) header.classList.toggle('is-scrolled', y > 8);
            if (toTop) toTop.classList.toggle('is-visible', y > 600);
            ticking = false;
        };

        window.addEventListener('scroll', () => {
            if (!ticking) {
                ticking = true;
                requestAnimationFrame(update);
            }
        }, { passive: true });
        window.addEventListener('resize', update);
        update();

        if (toTop) {
            toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: REDUCE_MOTION ? 'auto' : 'smooth' }));
        }
    }

    /* ----------------------------------------------------------------------
       Aparición al hacer scroll + línea de la ruta
       ---------------------------------------------------------------------- */
    function initReveal() {
        const items = $$('.reveal');
        if (REDUCE_MOTION || !('IntersectionObserver' in window)) {
            items.forEach((el) => el.classList.add('is-in'));
            return;
        }
        const io = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-in');
                    io.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
        items.forEach((el) => io.observe(el));
    }

    /* ----------------------------------------------------------------------
       Barra de módulos: resalta el módulo que se está leyendo
       ---------------------------------------------------------------------- */
    function initSpy() {
        const links = $$('[data-spy]');
        if (!links.length || !('IntersectionObserver' in window)) return;
        const byId = new Map(links.map((link) => [link.dataset.spy, link]));
        const io = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                links.forEach((link) => link.classList.remove('is-active'));
                const active = byId.get(entry.target.id);
                if (active) active.classList.add('is-active');
            });
        }, { rootMargin: '-45% 0px -50% 0px' });
        byId.forEach((_, id) => {
            const section = document.getElementById(id);
            if (section) io.observe(section);
        });
    }

    /* ----------------------------------------------------------------------
       Hero: consola que escribe sola
       ---------------------------------------------------------------------- */
    async function initHero() {
        const el = $('#heroConsole');
        if (!el) return;

        const script = [
            { kind: 'in', prompt: '>>> ', text: '17 // 4' },
            { kind: 'out', text: '4' },
            { kind: 'in', prompt: '>>> ', text: '3 ** 4' },
            { kind: 'out', text: '81' },
            { kind: 'in', prompt: '>>> ', text: 'for i in range(1, 4):' },
            { kind: 'in', prompt: '... ', text: '    print(f"7 x {i} = {7 * i}")' },
            { kind: 'in', prompt: '... ', text: '' },
            { kind: 'out', text: '7 x 1 = 7' },
            { kind: 'out', text: '7 x 2 = 14' },
            { kind: 'out', text: '7 x 3 = 21' }
        ];

        const lineHtml = (line, partial) => line.kind === 'in'
            ? `<span class="t-prompt">${esc(line.prompt)}</span>${esc(partial ?? line.text)}`
            : `<span class="t-out">${esc(line.text)}</span>`;
        const cursor = '<span class="t-cursor"></span>';
        const finalPrompt = '<span class="t-prompt">&gt;&gt;&gt; </span>';

        if (REDUCE_MOTION) {
            el.innerHTML = script.map((line) => lineHtml(line)).join('\n') + '\n' + finalPrompt + cursor;
            return;
        }

        const done = [];
        el.innerHTML = finalPrompt + cursor;
        await sleep(500);
        for (const line of script) {
            if (line.kind === 'in') {
                for (let i = 1; i <= line.text.length; i++) {
                    el.innerHTML = [...done, lineHtml(line, line.text.slice(0, i))].join('\n') + cursor;
                    await sleep(34);
                }
                await sleep(line.text ? 260 : 120);
            } else {
                await sleep(120);
            }
            done.push(lineHtml(line));
            el.innerHTML = done.join('\n') + cursor;
        }
        el.innerHTML = done.join('\n') + '\n' + finalPrompt + cursor;
    }

    /* ----------------------------------------------------------------------
       Botones de copiar de los bloques de código estáticos
       ---------------------------------------------------------------------- */
    function initStaticCode() {
        $$('.codebox pre code[class*="language-"]').forEach((code) => window.Prism && window.Prism.highlightElement(code));

        $$('.codebox .copy-btn').forEach((btn) => {
            btn.addEventListener('click', async () => {
                const code = $('code', btn.closest('.codebox'));
                const ok = await copyText(code.textContent);
                const icon = $('i', btn);
                const label = $('span', btn);
                btn.classList.toggle('is-copied', ok);
                icon.className = ok ? 'bi bi-clipboard-check' : 'bi bi-exclamation-triangle';
                label.textContent = ok ? 'Copiado' : 'No se pudo copiar';
                setTimeout(() => {
                    btn.classList.remove('is-copied');
                    icon.className = 'bi bi-clipboard';
                    label.textContent = 'Copiar';
                }, 1600);
            });
        });
    }

    /* ----------------------------------------------------------------------
       Python en el navegador (Pyodide)
       Cada ejecución arranca el archivo desde cero con todas las respuestas
       dadas hasta el momento. Cuando el programa pide un dato que todavía no
       existe, se detiene y la consola muestra un campo para escribirlo; al
       enviarlo se repite la ejecución con la respuesta nueva. Así funciona
       input() sin servidor ni Web Workers (GitHub Pages no permite las
       cabeceras necesarias para esperar entradas de forma síncrona).
       ---------------------------------------------------------------------- */
    const HARNESS = String.raw`
import sys, io, os, json, random, runpy, traceback, importlib, builtins

class _NeedInput(BaseException):
    pass

def _exit(code=None):
    raise SystemExit(code)

builtins.exit = _exit
builtins.quit = _exit

def adso_run(folder, entry, answers_json, seed):
    base = "/work/" + folder
    answers = [str(a) for a in json.loads(answers_json)]

    sys.path[:] = [p for p in sys.path if not str(p).startswith("/work/")]
    sys.path.insert(0, base)
    os.chdir(base)
    for name, mod in list(sys.modules.items()):
        path = getattr(mod, "__file__", None)
        if path and str(path).startswith("/work/"):
            del sys.modules[name]
    importlib.invalidate_caches()
    random.seed(int(seed))

    out = io.StringIO()
    state = {"pos": 0}

    def fake_input(prompt=""):
        out.write(str(prompt))
        if state["pos"] < len(answers):
            value = answers[state["pos"]]
            state["pos"] += 1
            out.write(value + "\n")
            return value
        raise _NeedInput()

    status, error = "done", ""
    previous = (sys.stdout, sys.stderr, builtins.input)
    sys.stdout = sys.stderr = out
    builtins.input = fake_input
    try:
        runpy.run_path(base + "/" + entry, run_name="__main__")
    except _NeedInput:
        status = "need_input"
    except SystemExit:
        pass
    except BaseException as exc:
        status = "error"
        tb = exc.__traceback__
        while tb is not None and not tb.tb_frame.f_code.co_filename.startswith("/work/"):
            tb = tb.tb_next
        error = "".join(traceback.format_exception(type(exc), exc, tb)).replace(base + "/", "")
    finally:
        sys.stdout, sys.stderr, builtins.input = previous

    text = out.getvalue()
    if len(text) > 100000:
        text = text[:100000] + "\n[... salida recortada ...]\n"
    return json.dumps({"status": status, "output": text, "error": error})
`;

    const STATUS_LABEL = {
        idle: 'Python sin cargar',
        loading: 'Cargando Python...',
        ready: 'Python 3.12 listo',
        error: 'No se pudo cargar Python'
    };

    const Py = {
        status: 'idle',
        promise: null,
        runFn: null,

        setStatus(status) {
            this.status = status;
            $$('.term-status').forEach((el) => {
                el.dataset.status = status;
                $('.label', el).textContent = STATUS_LABEL[status];
            });
        },

        loadScript(src) {
            return new Promise((resolve, reject) => {
                const script = document.createElement('script');
                script.src = src;
                script.async = true;
                script.onload = resolve;
                script.onerror = () => reject(new Error('No se pudo descargar el intérprete de Python. Revisa tu conexión e inténtalo de nuevo.'));
                document.head.appendChild(script);
            });
        },

        load() {
            if (this.promise) return this.promise;
            this.setStatus('loading');
            this.promise = (async () => {
                if (typeof window.loadPyodide === 'undefined') {
                    await this.loadScript(PYODIDE_BASE + 'pyodide.js');
                }
                const pyodide = await window.loadPyodide({ indexURL: PYODIDE_BASE });

                Object.entries(SOURCES).forEach(([key, code]) => {
                    const [moduleId, fileName] = key.split('/');
                    const dir = '/work/' + FOLDERS[moduleId];
                    pyodide.FS.mkdirTree(dir);
                    pyodide.FS.writeFile(`${dir}/${fileName}`, code);
                });

                pyodide.runPython(HARNESS);
                this.runFn = pyodide.globals.get('adso_run');
                this.setStatus('ready');
                return pyodide;
            })().catch((err) => {
                this.promise = null;
                this.setStatus('error');
                throw err;
            });
            return this.promise;
        },

        async run(moduleId, fileName, answers, seed) {
            await this.load();
            const raw = this.runFn(FOLDERS[moduleId], fileName, JSON.stringify(answers), seed);
            return JSON.parse(raw);
        }
    };

    /* ----------------------------------------------------------------------
       Explorador: lista de archivos, código, ejercicios y consola
       ---------------------------------------------------------------------- */
    const explorers = {};

    class Explorer {
        constructor(root, mod) {
            this.root = root;
            this.mod = mod;
            this.index = 0;
            this.busy = false;
            this.resetTerm();
            this.build();
            this.bind();
            this.selectFile(0);
        }

        get file() { return this.mod.files[this.index]; }
        get key() { return `${this.mod.id}/${this.file.name}`; }

        resetTerm() {
            this.term = { answers: [], seed: 0, status: 'idle', output: '', error: '', started: false, failure: '' };
        }

        build() {
            const { mod } = this;
            this.root.innerHTML = `
                <div class="exp-files" role="tablist" aria-label="Archivos de ${esc(mod.folder)}/" aria-orientation="vertical">
                    <div class="exp-files-head"><i class="bi bi-folder2-open" aria-hidden="true"></i>${esc(mod.folder)}/</div>
                    ${mod.files.map((file, i) => `
                        <button class="exp-file" type="button" role="tab" data-i="${i}" id="${mod.id}-tab-${i}"
                            aria-controls="${mod.id}-panel" aria-selected="false" tabindex="-1">
                            <i class="bi bi-filetype-py" aria-hidden="true"></i>${esc(file.name)}
                        </button>`).join('')}
                </div>
                <div class="exp-main" id="${mod.id}-panel" role="tabpanel">
                    <div class="exp-toolbar">
                        <span class="exp-filename"><i class="bi bi-filetype-py" aria-hidden="true"></i><span data-role="filename"></span></span>
                        <div class="exp-actions">
                            <button class="btn-outline-sm" type="button" data-act="copy"><i class="bi bi-clipboard" aria-hidden="true"></i><span>Copiar</span></button>
                            <button class="btn-run" type="button" data-act="run"><i class="bi bi-play-fill" aria-hidden="true"></i><span>Ejecutar</span></button>
                        </div>
                    </div>
                    <p class="exp-summary" data-role="summary"></p>
                    <div class="exp-code" data-role="code" tabindex="0" aria-label="Código del archivo"></div>
                    <div class="exp-ex" data-role="exercises"></div>
                    <div class="terminal">
                        <div class="term-bar">
                            <span class="term-title"><i class="bi bi-terminal" aria-hidden="true"></i><span data-role="termtitle"></span></span>
                            <span class="term-tools">
                                <span class="term-status" data-status="${Py.status}"><span class="dot"></span><span class="label">${STATUS_LABEL[Py.status]}</span></span>
                                <button class="term-reset" type="button" data-act="reset" aria-label="Reiniciar consola"><i class="bi bi-arrow-counterclockwise" aria-hidden="true"></i>Reiniciar</button>
                            </span>
                        </div>
                        <div class="term-body" data-role="term" tabindex="0" aria-live="polite" aria-label="Salida del programa"></div>
                    </div>
                </div>`;
        }

        bind() {
            this.root.addEventListener('click', (event) => {
                const tab = event.target.closest('.exp-file');
                if (tab) return this.selectFile(Number(tab.dataset.i), true);

                const act = event.target.closest('[data-act]');
                if (act) {
                    if (act.dataset.act === 'run') this.start([]);
                    if (act.dataset.act === 'reset') this.reset();
                    if (act.dataset.act === 'copy') this.copy(act);
                    return;
                }

                const tryBtn = event.target.closest('[data-ex]');
                if (tryBtn) return this.start(this.file.exercises[Number(tryBtn.dataset.ex)].answers);

                const open = event.target.closest('[data-open]');
                if (open) this.openFile(open.dataset.open, { scroll: false });
            });

            this.root.addEventListener('keydown', (event) => {
                if (event.target.classList.contains('term-input') && event.key === 'Enter') {
                    event.preventDefault();
                    this.submit(event.target.value);
                    return;
                }
                const tab = event.target.closest('.exp-file');
                if (tab && ['ArrowDown', 'ArrowUp', 'ArrowRight', 'ArrowLeft'].includes(event.key)) {
                    event.preventDefault();
                    const step = (event.key === 'ArrowDown' || event.key === 'ArrowRight') ? 1 : -1;
                    const total = this.mod.files.length;
                    this.selectFile((this.index + step + total) % total, true);
                }
            });
        }

        selectFile(i, focusTab = false) {
            this.index = i;
            this.resetTerm();
            const file = this.file;

            $$('.exp-file', this.root).forEach((btn) => {
                const active = Number(btn.dataset.i) === i;
                btn.setAttribute('aria-selected', String(active));
                btn.tabIndex = active ? 0 : -1;
                if (active && focusTab) btn.focus();
            });
            $('[data-role="filename"]', this.root).textContent = file.name;
            $('[data-role="summary"]', this.root).textContent = file.summary;
            $('[data-role="termtitle"]', this.root).textContent = `${this.mod.folder}/${file.name}`;
            $('.exp-main', this.root).setAttribute('aria-labelledby', `${this.mod.id}-tab-${i}`);

            const codeBox = $('[data-role="code"]', this.root);
            codeBox.innerHTML = '<pre class="language-python line-numbers"><code class="language-python"></code></pre>';
            codeBox.scrollTop = 0;
            highlight($('code', codeBox), SOURCES[this.key]);

            this.renderExercises();
            this.renderTerm();
        }

        openFile(name, { scroll = true, flashEx = null } = {}) {
            const i = this.mod.files.findIndex((file) => file.name === name);
            if (i < 0) return;
            this.selectFile(i);
            if (scroll) this.root.scrollIntoView({ behavior: REDUCE_MOTION ? 'auto' : 'smooth', block: 'start' });
            if (flashEx !== null) {
                const row = $(`[data-exrow="${flashEx}"]`, this.root);
                if (row) {
                    row.classList.add('is-flash');
                    setTimeout(() => row.classList.remove('is-flash'), 1800);
                }
            }
        }

        renderExercises() {
            const box = $('[data-role="exercises"]', this.root);
            const list = this.file.exercises;
            if (!list.length) {
                box.hidden = true;
                box.innerHTML = '';
                return;
            }
            box.hidden = false;
            box.innerHTML = `
                <div class="exp-ex-head"><h4>Ejercicios de este archivo</h4><span>Cada botón ejecuta el archivo con datos de ejemplo</span></div>
                <ul class="ex-list">
                    ${list.map((ex, i) => `
                        <li class="ex-row" data-exrow="${i}">
                            <span class="ex-num">${esc(ex.n)}</span>
                            <div><div class="ex-title">${esc(ex.title)}</div><div class="ex-desc">${esc(ex.desc)}</div></div>
                            <button class="btn-outline-sm" type="button" data-ex="${i}"><i class="bi bi-play-fill" aria-hidden="true"></i>Probar</button>
                        </li>`).join('')}
                </ul>
                ${this.file.footnote ? `<p class="ex-foot">${esc(this.file.footnote)}</p>` : ''}`;
        }

        async copy(btn) {
            const ok = await copyText(SOURCES[this.key]);
            const icon = $('i', btn);
            const label = $('span', btn);
            btn.classList.toggle('is-copied', ok);
            icon.className = ok ? 'bi bi-clipboard-check' : 'bi bi-exclamation-triangle';
            label.textContent = ok ? 'Copiado' : 'No se pudo copiar';
            setTimeout(() => {
                btn.classList.remove('is-copied');
                icon.className = 'bi bi-clipboard';
                label.textContent = 'Copiar';
            }, 1600);
        }

        /* --- Ejecución --- */
        start(answers) {
            this.term.answers = answers.slice();
            this.term.seed = Math.floor(Math.random() * 1e9);
            return this.execute();
        }

        submit(value) {
            if (this.busy) return;
            this.term.answers.push(value);
            return this.execute();
        }

        reset() {
            if (this.busy) return;
            this.resetTerm();
            this.renderTerm();
        }

        async execute() {
            if (this.busy) return;
            this.busy = true;
            this.setRunDisabled(true);
            const wasLoaded = Py.status === 'ready';
            if (!wasLoaded) this.renderLoading();
            try {
                const result = await Py.run(this.mod.id, this.file.name, this.term.answers, this.term.seed);
                Object.assign(this.term, result, { started: true, failure: '' });
            } catch (err) {
                this.term.failure = (err && err.message) ? err.message : String(err);
                this.term.started = true;
            } finally {
                this.busy = false;
                this.setRunDisabled(false);
            }
            this.renderTerm();
        }

        setRunDisabled(disabled) {
            $$('[data-act="run"], [data-ex]', this.root).forEach((btn) => { btn.disabled = disabled; });
        }

        /* --- Consola --- */
        renderLoading() {
            $('[data-role="term"]', this.root).innerHTML = `
                <div class="term-loading"><span class="spinner" aria-hidden="true"></span>
                <p>Cargando el intérprete de Python. Son unos 10 MB y solo se descargan la primera vez; después queda en la caché del navegador.</p></div>`;
        }

        renderTerm() {
            const body = $('[data-role="term"]', this.root);
            const t = this.term;
            const file = this.file;

            if (!t.started) {
                body.innerHTML = `
                    <div class="term-empty"><i class="bi bi-terminal" aria-hidden="true"></i>
                    <p>Pulsa <strong>Ejecutar</strong> o elige un ejercicio de la lista para ver la salida aquí. Si el programa pide datos, podrás escribirlos en esta misma consola.</p></div>`;
                return;
            }

            if (t.failure) {
                body.innerHTML = `<pre class="term-error">${esc(t.failure)}</pre>
                    <p class="term-hint">Pulsa Ejecutar para intentarlo de nuevo.</p>`;
                return;
            }

            let text = t.output;
            let prompt = '';
            if (t.status === 'need_input') {
                const cut = text.lastIndexOf('\n') + 1;
                prompt = text.slice(cut);
                text = text.slice(0, cut);
            }

            let html = `<pre class="term-out">${esc(text)}`;
            if (t.status === 'need_input') {
                html += `<label class="term-inputline"><span class="term-prompt-text">${esc(prompt)}</span>`
                    + '<input class="term-input" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Respuesta para input()"></label>';
            }
            html += '</pre>';

            if (t.status === 'need_input') {
                html += '<p class="term-hint">El programa espera un dato. Escríbelo y pulsa Enter.</p>';
            }
            if (t.status === 'done') {
                if (!t.output.trim()) {
                    html += `<div class="term-note"><i class="bi bi-info-circle" aria-hidden="true"></i><p>${esc(file.emptyHint || 'El programa terminó sin imprimir nada.')}`
                        + (file.related ? ` <button type="button" data-open="${esc(file.related.file)}">${esc(file.related.label)}</button>` : '')
                        + '</p></div>';
                }
                html += '<div class="term-end term-end--ok"><i class="bi bi-check-circle" aria-hidden="true"></i>Proceso terminado</div>';
            }
            if (t.status === 'error') {
                html += `<pre class="term-error">${esc(t.error)}</pre>`;
            }
            body.innerHTML = html;

            const input = $('.term-input', body);
            if (input) input.focus({ preventScroll: true });
            body.scrollTop = body.scrollHeight;
        }
    }

    function initExplorers() {
        $$('.explorer').forEach((root) => {
            const mod = MODULES[root.dataset.module];
            if (mod) explorers[mod.id] = new Explorer(root, mod);
        });
    }

    /* ----------------------------------------------------------------------
       Buscador de ejercicios (modal de Bootstrap)
       ---------------------------------------------------------------------- */
    function initSearch() {
        const modalEl = $('#searchModal');
        const input = $('#searchInput');
        const list = $('#searchResults');
        const openBtn = $('#openSearch');
        if (!modalEl || !input || !list || !window.bootstrap) return;

        const modal = new window.bootstrap.Modal(modalEl);
        const index = [];
        Object.values(MODULES).forEach((mod) => {
            mod.files.forEach((file, fileIdx) => {
                index.push({
                    mod, fileIdx, exIdx: null, num: 'py', title: file.name, sub: file.summary,
                    haystack: norm(`${file.name} ${file.summary} ${mod.title} ${mod.folder}`)
                });
                file.exercises.forEach((ex, exIdx) => {
                    index.push({
                        mod, fileIdx, exIdx, num: ex.n, title: ex.title, sub: ex.desc,
                        haystack: norm(`${ex.title} ${ex.desc} ${file.name} ${mod.title} ejercicio ${ex.n}`)
                    });
                });
            });
        });

        let results = [];
        let active = 0;

        const render = () => {
            const terms = norm(input.value).split(/\s+/).filter(Boolean);
            results = index.filter((item) => terms.every((term) => item.haystack.includes(term))).slice(0, 40);
            active = 0;
            if (!results.length) {
                list.innerHTML = '<li class="search-empty">No hay ejercicios con esas palabras. Prueba con otro concepto, por ejemplo tabla, clase o import.</li>';
                return;
            }
            list.innerHTML = results.map((item, i) => `
                <li role="presentation"><button class="search-item${i === 0 ? ' is-active' : ''}" type="button" role="option" data-r="${i}">
                    <span class="ex-num">${esc(item.num)}</span>
                    <span><strong>${esc(item.title)}</strong><small>${esc(item.sub)}</small></span>
                    <span class="search-tag">${esc(item.mod.title)} / ${esc(item.mod.files[item.fileIdx].name)}</span>
                </button></li>`).join('');
        };

        const setActive = (i) => {
            const items = $$('.search-item', list);
            if (!items.length) return;
            active = (i + items.length) % items.length;
            items.forEach((el, n) => el.classList.toggle('is-active', n === active));
            items[active].scrollIntoView({ block: 'nearest' });
        };

        const choose = (i) => {
            const item = results[i];
            if (!item) return;
            modal.hide();
            modalEl.addEventListener('hidden.bs.modal', () => {
                const explorer = explorers[item.mod.id];
                if (explorer) explorer.openFile(item.mod.files[item.fileIdx].name, { flashEx: item.exIdx });
            }, { once: true });
        };

        input.addEventListener('input', render);
        input.addEventListener('keydown', (event) => {
            if (event.key === 'ArrowDown') { event.preventDefault(); setActive(active + 1); }
            if (event.key === 'ArrowUp') { event.preventDefault(); setActive(active - 1); }
            if (event.key === 'Enter') { event.preventDefault(); choose(active); }
        });
        list.addEventListener('click', (event) => {
            const btn = event.target.closest('.search-item');
            if (btn) choose(Number(btn.dataset.r));
        });
        modalEl.addEventListener('shown.bs.modal', () => input.focus());
        modalEl.addEventListener('show.bs.modal', () => { input.value = ''; render(); });

        if (openBtn) openBtn.addEventListener('click', () => modal.show());
        document.addEventListener('keydown', (event) => {
            const typing = /^(input|textarea|select)$/i.test(event.target.tagName) || event.target.isContentEditable;
            if ((event.key === '/' && !typing && !event.ctrlKey && !event.metaKey) || ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k')) {
                event.preventDefault();
                modal.show();
            }
        });
    }

    /* ----------------------------------------------------------------------
       Arranque
       ---------------------------------------------------------------------- */
    function init() {
        initTheme();
        initScrollUI();
        initReveal();
        initSpy();
        initStaticCode();
        initExplorers();
        initSearch();
        initHero();
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
})();