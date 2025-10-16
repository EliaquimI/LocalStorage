document.addEventListener('DOMContentLoaded', function() {
    const addTaskBtn = document.getElementById('addTaskBtn');
    const taskInput = document.getElementById('taskInput');

    // Cargar tareas al iniciar
    loadTasks();

    // Evento para añadir tarea con el botón
    addTaskBtn.addEventListener('click', addTask);

    // Evento para añadir tarea al presionar "Enter"
    taskInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            addTask();
        }
    });
});

function addTask() {
    const taskInput = document.getElementById('taskInput');
    const taskText = taskInput.value.trim();

    if (taskText === '') {
        return; // No añadir tareas vacías
    }

    const taskList = document.getElementById('taskList');
    const newTask = document.createElement('li');
    newTask.textContent = taskText;
    
    // Añadir evento para marcar como completada
    newTask.addEventListener('click', toggleTask);
    
    taskList.appendChild(newTask);

    taskInput.value = '';
    saveTasks();
}

function toggleTask(event) {
    event.target.classList.toggle('completed');
    saveTasks();
}

function saveTasks() {
    const taskList = document.getElementById('taskList');
    // Guardamos directamente el HTML interno de la lista.
    localStorage.setItem('todoListHTML', taskList.innerHTML);
}

function loadTasks() {
    const taskList = document.getElementById('taskList');
    const savedTasksHTML = localStorage.getItem('todoListHTML');

    if (savedTasksHTML) {
        taskList.innerHTML = savedTasksHTML;
        
        // Reasignamos los eventos 'click' a las tareas cargadas.
        const tasks = taskList.getElementsByTagName('li');
        for (let task of tasks) {
            task.addEventListener('click', toggleTask);
        }
    }
} 