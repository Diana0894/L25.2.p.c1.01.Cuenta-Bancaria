import Cl_Movimiento from "./Cl_Movimiento.js";
import Cl_Cuenta from "./Cl_Cuenta.js";

// Data from the problem
const saldoInicial = 50;

const mov1 = new Cl_Movimiento("por desayuno", "cargo", 5);
const mov2 = new Cl_Movimiento("por taxi", "cargo", 8);
const mov3 = new Cl_Movimiento("por transferencia", "abono", 20);
const mov4 = new Cl_Movimiento("por deuda", "cargo", 25);

// Create the account and process the movements
const cuenta = new Cl_Cuenta(saldoInicial);

cuenta.procesarMovimiento(mov1);
cuenta.procesarMovimiento(mov2);
cuenta.procesarMovimiento(mov3);
cuenta.procesarMovimiento(mov4);

let salida: HTMLElement | null = document.getElementById("salida");
if(salida !==null){
salida.innerHTML = `---- Balance de la Cuenta Bancaria ----
<br> Cargo ${mov1.descripcion}, saldo $${saldoInicial - mov1.monto}
<br> Cargo ${mov2.descripcion}, saldo $${saldoInicial - mov1.monto - mov2.monto}
<br> Abono ${mov3.descripcion}, saldo $${saldoInicial - mov1.monto - mov2.monto + mov3.monto}
<br> Cargo ${mov4.descripcion}, saldo $${saldoInicial - mov1.monto - mov2.monto + mov3.monto - mov4.monto}
<br>
<br> El saldo final de la cuenta es de $${cuenta.getSaldoFinal()}`
}
else {
console.error("Error: No se encontró el elemento con el id 'salida'")
}