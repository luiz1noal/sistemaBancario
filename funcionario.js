class Funcionarios {
    constructor(n, c) {
        this.nome = n;
        this.cargo = c;
    }
    mostra() {
        console.log("Funcionario: " + this.nome + "-" + this.cargo)
    }
}

export default Funcionarios;