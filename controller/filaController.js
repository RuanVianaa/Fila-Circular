const minhaFila = new Fila(5);
function adicionarElemento() {
  const novoElemento = document.getElementById("txtnovoNome");

  if (minhaFila.enqueue(novoElemento.value) === true) {
    mostrarFila(); // mostrar a pilha
    novoElemento.value = ""; 
    novoElemento.focus();
  } else {
    alert("Fila cheia!");
  }
}
function mostrarFila(){
    const filaElemento = document.getElementById("lblPessoasFila");
    filaElemento.textContent = minhaFila.toString();
}

function removerElemento() {
  const elementoRemovido = minhaFila.dequeue();
    if (elementoRemovido !== null) {
        console.log(`Elemento removido: ${elementoRemovido}`);
        mostrarFila();
    } else {
        alert("Fila vazia!");
    }
}

