import EmprestimoComposto from "./emprestimoComposto.js";
import EmprestimoSimples from "./emprestimoSimples.js";
import Funcionarios from "./funcionario.js";
import BancoBR from "./bancoBR.js";
import Auditor from "./auditor.js";

// uso do sistema
let b = new BancoBR("Banco Bagunça")

let ana = b.CriarContaCorrente("Ana", 500)
ana.deposito(200)
ana.saque(900)

let carlos = b.CriarContaPoupanca("Carlos", "0002 ", 1000)
carlos.Depositar(300)
carlos.sacar(2000)

b.mostraSaldoTodas()

let e1 = new EmprestimoSimples(1000, 0.2)
console.log("Total do emprestimo simples = " + e1.CalcularTotal())

let e2 = new EmprestimoComposto(1000, 0.05, 12)
console.log("Emprestimo composto = " + e2.calcular())

let f = new Funcionarios("João", "Atendente")
f.mostra()

let aud = new Auditor("Paulo")
aud.verificar(b) 
