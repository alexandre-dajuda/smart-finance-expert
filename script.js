let saldo = 0;
const elementoSaldo = document.getElementById('saldo');
const botao = document.getElementById('btn-adicionar');
const inputValor = document.getElementById('inputValor')

botao.addEventListener('click', ()=>{
    //se o campo do input do valor estiver vazio mandar mensagem pedindo para adiconar um valor
    if(inputValor.value === ""){
        alert("Por favor digite um valor para somar ao seu saldo!");
    }else{
    let valorDigitado = inputValor.value;
    saldo = saldo + Number(valorDigitado);
    elementoSaldo.innerText = saldo.toFixed(2)
    inputValor.value ="";
    }
});