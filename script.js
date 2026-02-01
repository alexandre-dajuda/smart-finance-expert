let saldo;
const elementoSaldo = document.getElementById('saldo');
const botao = document.getElementById('btn-adicionar');
const inputValor = document.getElementById('inputValor')
const botaoRetirar = document.getElementById('btn-retirar')

function verificarSaldoStorage(){
    const saldoStorage = localStorage.getItem("saldoSalvoStorage");
    if(saldoStorage !== null){
        saldo = Number(saldoStorage);
        atualizarTela()
    }else{
       saldo = 0;
       atualizarTela();
    }
}

function atualizarTela() {
    elementoSaldo.innerText = saldo.toFixed(2);
    inputValor.value = ""; // Aproveite e limpe o input aqui também!
    if(saldo >= 0){
        elementoSaldo.style.color ="#00b894";
    }else{
        elementoSaldo.style.color = "#d63031";
        }
        localStorage.setItem("saldoSalvoStorage",saldo);
    
}
verificarSaldoStorage();

botao.addEventListener('click', ()=>{

    //se o campo do input do valor estiver vazio mandar mensagem pedindo para adiconar um valor
    if(inputValor.value === ""){
        alert("Por favor digite um valor para somar ao seu saldo!");
    }else{
    let valorDigitado = inputValor.value;
    saldo = saldo + Number(valorDigitado);
    atualizarTela();
    
    }
});

botaoRetirar.addEventListener('click', () =>{

    //O usuário não pode retirar mais do que tem. Se o saldo for 50 e ele tentar tirar 60,
    //  o sistema deve dar um alerta: "Saldo Insuficiente!"
    let valorDigitado = inputValor.value;
    if(inputValor.value === ""){
         alert("Por favor digite um valor para retirar do seu saldo!");
    }else if(Number(valorDigitado) > saldo){
        alert("Seu saldo é insuficiente para retiar digite um valor bai baixo que" + saldo)
    }else{
        saldo = saldo - Number(valorDigitado);
        atualizarTela();
    
    }


});