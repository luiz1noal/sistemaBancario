class EmprestimoComposto {
    constructor(vl, t, p) {
        this.vlr = vl;
        this.tx = t;
        this.periodo = p;
    }
    calcular() {
        let r = this.vlr * (1 + this.tx) ** this.periodo;
        return r
    }
}
export default EmprestimoComposto;