class contaCorrente {
    constructor(nome, sl) {
        this.nome = nome;
        this.saldo = sl;
        this.taxa = 0.10
    }

    deposito(vlr) {
        this.saldo = this.saldo + vlr;
    }

    saque(vlr) {
        if (this.saldo >= vlr) {
            this.saldo -= vlr
        } else {
            console.log("Saldo insuficiente para realizar o saque")
        }
    }
    aplicTaxa() {
        this.saldo = this.saldo - this.saldo * this.taxa
    }

    saldo() {
        return this.saldo
    }
}

export default contaCorrente;