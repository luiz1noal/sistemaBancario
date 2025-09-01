class contaPoupanca {
    constructor(x, y, z) {
        this.nomeCli = x;
        this.Agencia = y;
        this.saldo = z;
    }

    sacar(v) {
        if (this.saldo > v) {
            this.saldo = this.saldo - v
        } else {
            console.log("Não foi possivel realizar a ação: Saldo Insuficiente")
        }
    }

    Depositar(v) {
        this.saldo += v;
    }

    Saldo() {
        console.log(this.saldo)
    }
}

export default contaPoupanca;