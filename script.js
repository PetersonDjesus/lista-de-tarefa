function adicionarTarefa(){
    const input = document.getElementById("tarefaInput");
    const texto = input.value.trim();

    if(texto === ""){
        alert("Digite uma tarefa!");
        return;
    }

    const lista = document.getElementById("listaTarefas");

    const item = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = texto;

    const botaoExcluir = document.createElement("button");
    botaoExcluir.textContent = "Excluir";
    botaoExcluir.classList.add("excluir");

    botaoExcluir.onclick = function(){
        item.remove();
    };

    item.appendChild(span);
    item.appendChild(botaoExcluir);

    lista.appendChild(item);

    input.value = "";
}
