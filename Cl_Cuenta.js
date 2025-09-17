export default class Cl_Cuenta {
    constructor(saldoInicial) {
        this._acSaldoFinal = saldoInicial;
    }
    procesarMovimiento(movimiento) {
        if (movimiento.tipo.toLowerCase() == "cargo") {
            this._acSaldoFinal -= movimiento.monto;
        }
        else if (movimiento.tipo.toLowerCase() == "abono") {
            this._acSaldoFinal += movimiento.monto;
        }
    }
    getSaldoFinal() {
        return this._acSaldoFinal;
    }
}
