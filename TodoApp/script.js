
const inp = document.querySelector('#taskInput');
const addBtn = document.querySelector('#addBtn');
const taskList = document.querySelector('#taskList');

const TotalTask = document.querySelector('#totalTasks');
const completedTask = document.querySelector('#completedTasks');
const pendingTask = document.querySelector('#pendingTasks');

// Step 1: Get tasks from localStorage
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

// Step 2: Save tasks in localStorage
function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks)); 
}

// Step 3: Update counters
function updateCounters() {
    const total = tasks.length;

    const completed = tasks.filter(task => task.completed).length;

    const pending = total - completed;

    TotalTask.textContent = total;
    completedTask.textContent = completed;
    pendingTask.textContent = pending;
}

// Step 4: Display tasks on webpage
function renderTasks() {
    taskList.innerHTML = '';

    tasks.forEach((task) => {

        const li = document.createElement('li');
        const taskInfo = document.createElement('div');
        const span = document.createElement('span');
        const status = document.createElement('span');
        const deleteBtn = document.createElement('button');

        taskInfo.classList.add('task-info');
        status.classList.add('status');
        deleteBtn.classList.add('delete-btn');

        span.textContent = task.title;
        status.textContent = task.completed ? 'Completed' : 'Pending';
        deleteBtn.textContent = 'Delete';

        if (task.completed) {
            span.classList.add('completed');
        }

        // Toggle completed status
        span.addEventListener('click', () => {
            task.completed = !task.completed;

            saveTasks();
            renderTasks();
        });

        // Delete task
        deleteBtn.addEventListener('click', () => {
            tasks = tasks.filter(item => item.id !== task.id);

            saveTasks();
            renderTasks();
        });

        taskInfo.append(span, status);
        li.append(taskInfo, deleteBtn);
        taskList.appendChild(li);
    });

    updateCounters();
}

// Step 5: Add new task
function addTask() {
    const inputValue = inp.value.trim();

    if (!inputValue) {
        alert('Please enter a task');
        return;
    }

    const newTask = {
        id: Date.now(),
        title: inputValue,
        completed: false
    };

    tasks.push(newTask);

    saveTasks();
    renderTasks();

    inp.value = '';
}

// Step 6: Event listeners
addBtn.addEventListener('click', addTask);

inp.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        addTask();
    }
});

// Step 7: Load saved tasks on page refresh
renderTasks();
     