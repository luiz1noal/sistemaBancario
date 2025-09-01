class Auditor {
    constructor(nome) {
        this.nome = nome;
    }
    verificar(banco) {
        console.log("Auditoria em banco " + banco.nome);
        console.log("Qtd contas CC: " + banco.contasCorrente.length)
    }
}

export default Auditor;