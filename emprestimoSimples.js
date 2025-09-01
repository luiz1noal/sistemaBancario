class EmprestimoSimples {
    constructor(vl, t) {
        this.vl = vl;
        this.tx = t;
    }
    CalcularTotal() {
        return this.vl + this.vl * this.tx
    }
}

export default EmprestimoSimples;