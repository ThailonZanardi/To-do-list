function addTask(){
    const taskInput = document.getElementById("taskInput");
    const taskText = taskInput.value.trim(); // Remover espaçamentos
    if(taskText === "") return;
    const task = createTaskElement(taskText);
    document.getElementById("nao-iniciado").appendChild(task);
    taskInput.value = ""; //Limpa input
    saveTasks();
}

function createTaskElement(texto){
    const taskDiv = document.createElement("div");
    taskDiv.className = "task";
    taskDiv.textContent = texto

    //Botão de mover
    const moveButton = document.createElement('button');
    moveButton.textContent = "Mover"
    moveButton.onclick = () => {
        moveTask(taskDiv);
        saveTasks();
    } 

    
    //Botão delete
    const deleteButton = document.createElement('button');
    deleteButton.innerHTML = "🗑️";
    deleteButton.className = "delete-btn";
    deleteButton.onclick = () => {
        taskDiv.remove();
        saveTasks();
    }
    

    taskDiv.appendChild(document.createElement("br"));
    taskDiv.appendChild(moveButton);
    taskDiv.appendChild(deleteButton);
    return taskDiv;

}

// Função que move a tarefa de uma coluna para a próxima
function moveTask(taskDiv) {
  const parent = taskDiv.parentElement.id; // verifica de qual coluna a tarefa está

  // Se está na primeira coluna, vai pra segunda
  if (parent === "nao-iniciado") {
    document.getElementById("em-andamento").appendChild(taskDiv);
  }
  // Se está na segunda, vai pra terceira
  else if (parent === "em-andamento") {
    document.getElementById("concluido").appendChild(taskDiv);
  }
  // Se já está na terceira, volta pra primeira
  else {
    document.getElementById("nao-iniciado").appendChild(taskDiv);
    }
}

// Salva todas as tarefas no localStorage
function saveTasks() {
  const columns = ["nao-iniciado", "em-andamento", "concluido"];
  const data = {};

  // Para cada coluna, coletamos os textos das tarefas
  columns.forEach(id => {
    const column = document.getElementById(id);
    const tasks = Array.from(column.getElementsByClassName("task"));
    data[id] = tasks.map(task => task.firstChild.textContent.trim());
  });

  // Salvamos os dados convertidos em texto
  localStorage.setItem("kanbanTasks", JSON.stringify(data));
}

// Carrega as tarefas ao abrir a página
function loadTasks() {
  const saved = localStorage.getItem("kanbanTasks");
  if (!saved) return;

  const data = JSON.parse(saved);

  for (const columnId in data) {
    data[columnId].forEach(texto => {
      const task = createTaskElement(texto);
      document.getElementById(columnId).appendChild(task);
    });
  }
}

// Chama a função de carregar assim que o script iniciar
window.onload = loadTasks;
