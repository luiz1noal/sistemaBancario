import contaCorrente from "./contaCorrente.js";
import contaPoupanca from "./contaPoupanca.js";

class BancoBR {
    constructor(n) {
        this.nome = n;
        this.contasCorrente = [];
        this.contaPoup = [];
    }
    CriarContaCorrente(n, s) {
        let c = new contaCorrente(n, s);
        this.contasCorrente.push(c);
        return c
    }
    CriarContaPoupanca(n, ag, s) {
        let cp = new contaPoupanca(n, ag, s);
        this.contaPoup.push(cp);
        return cp
    }
    mostraSaldoTodas() {
        for (let i = 0; i < this.contasCorrente.length; i++) {
            console.log("Saldo conta corrente: " + this.contasCorrente[i].saldo)
        }
        for (let j = 0; j < this.contaPoup.length; j++) {
            console.log("Saldo conta poupança: " + this.contaPoup[j].saldo)
        }
    }
}

export default BancoBR;