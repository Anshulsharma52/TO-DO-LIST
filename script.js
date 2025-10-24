const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const clearAll = document.getElementById('clearAll');
const filterBtns = document.querySelectorAll('.filter-btn');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
tasks.forEach(task => addTaskToDOM(task));

addBtn.addEventListener('click', () => {
  const taskText = taskInput.value.trim();
  if (taskText !== '') {
    const task = { text: taskText, completed: false };
    tasks.push(task);
    addTaskToDOM(task);
    saveTasks();
    taskInput.value = '';
  }
});

// Add task to DOM
function addTaskToDOM(task) {
  const li = document.createElement('li');
  
  const span = document.createElement('span');
  span.className = 'task-text';
  span.textContent = task.text;
  if (task.completed) li.classList.add('completed');
  li.appendChild(span);

  // Toggle complete
  span.addEventListener('click', () => {
    task.completed = !task.completed;
    li.classList.toggle('completed');
    saveTasks();
    applyFilter(document.querySelector('.filter-btn.active').dataset.filter);
  });

  // Edit task
  const editBtn = document.createElement('button');
  editBtn.textContent = 'Edit';
  editBtn.className = 'editBtn';
  editBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const newText = prompt('Edit task:', task.text);
    if (newText !== null && newText.trim() !== '') {
      task.text = newText.trim();
      span.textContent = task.text;
      saveTasks();
    }
  });
  li.appendChild(editBtn);

  // Delete task
  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = 'Delete';
  deleteBtn.className = 'deleteBtn';
  deleteBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    taskList.removeChild(li);
    tasks = tasks.filter(t => t !== task);
    saveTasks();
  });
  li.appendChild(deleteBtn);

  taskList.appendChild(li);
}

// Save to localStorage
function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Clear All
clearAll.addEventListener('click', () => {
  if (confirm('Are you sure you want to clear all tasks?')) {
    tasks = [];
    taskList.innerHTML = '';
    saveTasks();
  }
});

// Filter tasks
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    applyFilter(btn.dataset.filter);
  });
});

function applyFilter(filter) {
  const lis = taskList.querySelectorAll('li');
  lis.forEach((li, index) => {
    li.style.display = 'flex'; // reset
    if (filter === 'pending' && tasks[index].completed) li.style.display = 'none';
    if (filter === 'completed' && !tasks[index].completed) li.style.display = 'none';
  });
}
