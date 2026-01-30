let saldo = 0;
const elementoSaldo = document.getElementById('saldo');
const botao = document.getElementById('btn-adicionar');

botao.addEventListener('click', ()=>{
    saldo = saldo+10;
    elementoSaldo.innerText = saldo.toFixed(2)
});