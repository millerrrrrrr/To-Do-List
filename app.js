const input = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

function addTask() {
    const taskText = input.value.trim();

    if(taskText === ""){
        alert("Please enter a task.");
        return
    }   

    const li = document.createElement('li');

    const span = document.createElement('span');
    span.textContent = taskText


    span.addEventListener('click', () => {
        span.classList.toggle('completed');
    });

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.className = 'delete-btn';
    deleteBtn.addEventListener('click', () => {
        li.remove();
    });

    li.appendChild(span);
    li.appendChild(deleteBtn);

    taskList.appendChild(li);

    input.value = "";
}

addBtn.addEventListener('click', addTask);

input.addEventListener('keypress', (e) => {
    if(e.key === 'Enter'){
        addTask();
    }
});