const todoForm = document.getElementById('todoForm');
const todoInput = document.getElementById('todoInput');
const todoList = document.getElementById('todoList');
const remainingCount = document.getElementById('remainingCount');
const clearCompletedButton = document.getElementById('clearCompleted');

let todos = [];

function renderTodos() {
  todoList.innerHTML = '';
  const activeCount = todos.filter(todo => !todo.completed).length;
  remainingCount.textContent = activeCount;

  todos.forEach(todo => {
    const item = document.createElement('li');
    item.className = `todo-item${todo.completed ? ' completed' : ''}`;

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = todo.completed;
    checkbox.addEventListener('change', () => toggleCompleted(todo.id));

    const label = document.createElement('label');
    label.textContent = todo.text;
    label.htmlFor = `task-${todo.id}`;

    const wrapper = document.createElement('div');
    wrapper.className = 'todo-text';
    wrapper.appendChild(checkbox);
    wrapper.appendChild(label);

    const deleteButton = document.createElement('button');
    deleteButton.type = 'button';
    deleteButton.textContent = 'Delete';
    deleteButton.addEventListener('click', () => removeTodo(todo.id));

    item.appendChild(wrapper);
    item.appendChild(deleteButton);
    todoList.appendChild(item);
  });
}

function addTodo(text) {
  const trimmedText = text.trim();
  if (!trimmedText) return;

  todos.push({
    id: Date.now(),
    text: trimmedText,
    completed: false,
  });

  todoInput.value = '';
  renderTodos();
}

function removeTodo(id) {
  todos = todos.filter(todo => todo.id !== id);
  renderTodos();
}

function toggleCompleted(id) {
  todos = todos.map(todo =>
    todo.id === id ? { ...todo, completed: !todo.completed } : todo
  );
  renderTodos();
}

function clearCompleted() {
  todos = todos.filter(todo => !todo.completed);
  renderTodos();
}

todoForm.addEventListener('submit', event => {
  event.preventDefault();
  addTodo(todoInput.value);
});

todoInput.addEventListener('keydown', event => {
  if (event.key === 'Enter') {
    event.preventDefault();
    addTodo(todoInput.value);
  }
});

clearCompletedButton.addEventListener('click', clearCompleted);

renderTodos();
