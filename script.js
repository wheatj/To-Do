const todoInput = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const taskList = document.getElementById('task-list');

// Helper to create a new task element
function createTaskElement(taskText) {
  const li = document.createElement('li');

  // Task text span
  const span = document.createElement('span');
  span.textContent = taskText;
  span.style.flex = '1';

  // Complete button
  const completeBtn = document.createElement('button');
  completeBtn.textContent = '✔';
  completeBtn.title = 'Mark complete';
  completeBtn.style.marginRight = '10px';
  completeBtn.style.background = 'none';
  completeBtn.style.border = 'none';
  completeBtn.style.cursor = 'pointer';
  completeBtn.style.fontSize = '1.2em';
  completeBtn.style.color = '#8e99f7';

  // Delete button
  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = '🗑';
  deleteBtn.title = 'Delete task';
  deleteBtn.style.background = 'none';
  deleteBtn.style.border = 'none';
  deleteBtn.style.cursor = 'pointer';
  deleteBtn.style.fontSize = '1.1em';
  deleteBtn.style.color = '#ff8888';

  // Complete button handler
  completeBtn.addEventListener('click', function() {
    li.classList.toggle('completed');
  });

  // Delete button handler
  deleteBtn.addEventListener('click', function() {
    taskList.removeChild(li);
  });

  li.appendChild(completeBtn);
  li.appendChild(span);
  li.appendChild(deleteBtn);

  return li;
}

// Add button handler
addBtn.addEventListener('click', function() {
  const value = todoInput.value.trim();
  if (value) {
    const taskEl = createTaskElement(value);
    taskList.appendChild(taskEl);
    todoInput.value = '';
    todoInput.focus();
  }
});

// Support enter key to add
todoInput.addEventListener('keydown', function(e) {
  if (e.key === 'Enter') {
    addBtn.click();
  }
});