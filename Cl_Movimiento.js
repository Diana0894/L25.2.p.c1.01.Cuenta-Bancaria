export default class Cl_Movimiento {
    constructor(descripcion, tipo, monto) {
        this._descripcion = descripcion;
        this._tipo = tipo;
        this._monto = monto;
    }
    set descripcion(descripcion) { this._descripcion = descripcion; }
    get descripcion() { return this._descripcion; }
    set tipo(tipo) { this._tipo = tipo; }
    get tipo() { return this._tipo; }
    set monto(monto) { this._monto = monto; }
    get monto() { return this._monto; }
}
