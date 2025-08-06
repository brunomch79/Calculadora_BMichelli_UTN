export class Calculadora {
    constructor(a, b) {
        this.a = a
        this.b = b
    }
    sumar() {
        const resultado = this.a + this.b
        console.log(`La suma da como resultado: ${resultado}`)
    }
    restar() {
        const resultado = this.a - this.b
        console.log(`La resta da como resultado: ${resultado}`)
    }
    multiplicar() {
        const resultado = this.a * this.b
        console.log(`La multiplicacion da como resultado: ${resultado}`)
    }
    dividir() {
        const resultado = this.a / this.b
        console.log(`La division da como resultado: ${resultado}`)
    }
    resto() {
        const resultado = this.a % this.b
        console.log(`El resto da como resultado: ${resultado}`)
    }
    potencia() {
        const resultado = this.a ** this.b
        console.log(`La potencia da como resultado: ${resultado}`)
    }
}