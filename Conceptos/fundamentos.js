// Una variable guarda información
let nombre = 'Iván'
console.log(nombre)

//Var, let, const
var edad = 39        // forma antigua
let ciudad = 'CDMX'  // moderna (puede cambiar)
const pais = 'México' // constante (no cambia)

//reasiganación de valore
let contador = 0
contador = 1
contador = 2

console.log(contador)
const pi = 3.1416
// pi = 3.15 ❌ Error (no se reasigna a una constante)

//Scope (alcance de una variable)
let mensaje = 'Hola'

if (true) {
  let mensaje = 'Hola desde el bloque'
  console.log(mensaje)
}

console.log(mensaje) //let y const son de bloque, var no lo es
