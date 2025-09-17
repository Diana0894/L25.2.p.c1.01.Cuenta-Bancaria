import Cl_Movimiento from "./Cl_Movimiento.js";

export default class Cl_Cuenta {
    private _acSaldoFinal: number;

    constructor(saldoInicial: number) {
        this._acSaldoFinal = saldoInicial;
    }

    procesarMovimiento(movimiento: Cl_Movimiento): void {
        if (movimiento.tipo.toLowerCase() == "cargo") {
            this._acSaldoFinal -= movimiento.monto;
        } else if (movimiento.tipo.toLowerCase() == "abono") {
            this._acSaldoFinal += movimiento.monto;
        }
    }

    getSaldoFinal(): number {
        return this._acSaldoFinal;
    }
}
