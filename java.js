
const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskCounter = document.getElementById('taskCounter');
const tasksContainer = document.getElementById('tasksContainer');

let tasks = [];

function displayTasks() {
    // تحديث العداد
    taskCounter.textContent = `You Have ${tasks.length} task${tasks.length === 1 ? '' : 's'}`;

    if (tasks.length === 0) {
        tasksContainer.innerHTML = "No Tasks Add Yet";
        tasksContainer.className = "custom-card p-3 text-start text-muted";
        return;
    }

    tasksContainer.className = "custom-card p-3 text-start";
    tasksContainer.innerHTML = "";

    tasks.forEach((task, index) => {
        const taskItem = document.createElement('div');
        taskItem.className = "d-flex justify-content-between align-items-center bg-dark text-light p-2 mb-2 rounded border border-secondary";
        taskItem.innerHTML = `
            <span>${task}</span>
            <button class="btn btn-danger btn-sm" onclick="deleteTask(${index})">
             <i class="bi bi-trash"></i>
             </button>
        `;
        tasksContainer.appendChild(taskItem);
    });
}

addTaskBtn.addEventListener('click', () => {
    const taskText = taskInput.value.trim();
    const minLimit = 3;
    
    const maxLimit = 30;

    if (taskText.length <minLimit){
        alert('Task must be at least 3 character')
        return;
    }
    if (taskText.length > maxLimit){
        alert('Task must be less than 30 character')
        return;
    }
    tasks.push(taskText);
    displayTasks();
    taskInput.value="";
});

function deleteTask(index) {
    tasks.splice(index, 1);
    displayTasks();
}