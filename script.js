function inserir(valor){
    document.getElementById('resultado').value +=valor;
}
function limpar() {
    document.getElementById('resultado').value ='';
}
function apagar() {
  let res = document.getElementById('resultado').value;
  document.getElementById('resultado').value = res.slice(0, -1);
}


function calcular(){
    try{
        let res = document.getElementById('resultado').value;
        document.getElementById('resultado').value = eval(res);
       } catch{
        document.getElementById('resultado').value = 'Error';
       }
}

document.addEventListener('keydown', function(event) {
  const tecla = event.key;

  if (!isNaN(tecla) || tecla === '.') {
    inserir(tecla);
  }
  if (['+', '-', '*', '/'].includes(tecla)) {
    inserir(tecla);
  }
  if (tecla === 'Enter') {
    calcular();
  }
  if (tecla === 'Backspace') {
    apagar();
  }
  if (tecla === 'Escape') {
    limpar();
  }
});
