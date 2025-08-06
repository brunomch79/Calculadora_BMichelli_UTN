import { Calculadora } from './calculadora_clase.mjs'
import { input } from "./utils.mjs"

while (true) {
    console.clear()
    console.log(`
        1- Sumar.
        2- Restar.
        3- Multiplicar.
        4- Dividiar.
        5- Resto.
        6- Potencia.
        7- Salir.
        `)

    const opcion = await input("Elegi una opción: ")
    
    if(opcion === "7") {
        console.log("nos vimo")
        break
    }

    const a = parseFloat(await input("Ingrese el primer numero: "))
    const b = parseFloat(await input("Ingrese el segundo numero: "))
    const calculadora = new Calculadora(a, b)

    switch(opcion) {
        case "1":
            calculadora.sumar()
            break
        case "2":
            calculadora.restar()
            break
        case "3":
            calculadora.multiplicar()
            break
        case "4":
            calculadora.dividir()
            break
        case "5":
            calculadora.resto()
            break
        case "6": 
            calculadora.potencia()
            break
        default: 
            console.log("Opción invalida mano")
    }

    await input("\nPresiona Enter para continuar")
}

