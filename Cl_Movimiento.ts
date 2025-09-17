export default class Cl_Movimiento {
    private _descripcion: string;
    private _tipo: string;
    private _monto: number;

    constructor(descripcion: string, tipo: string, monto: number) {
        this._descripcion = descripcion;
        this._tipo = tipo;
        this._monto = monto;
    }

    set descripcion(descripcion: string) { this._descripcion = descripcion; }
    get descripcion(): string { return this._descripcion; }

    set tipo(tipo: string) { this._tipo = tipo; }
    get tipo(): string { return this._tipo; }

    set monto(monto: number) { this._monto = monto; }
    get monto(): number { return this._monto; }
}
