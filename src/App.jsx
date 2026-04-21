import { useState } from 'react';

function App() {
  const [taskText, setTaskText] = useState('');
  const [todos, setTodos] = useState([]);

  const remainingCount = todos.filter(todo => !todo.completed).length;

  const handleAdd = event => {
    event.preventDefault();
    const trimmed = taskText.trim();
    if (!trimmed) return;

    setTodos(current => [
      ...current,
      { id: Date.now(), text: trimmed, completed: false },
    ]);
    setTaskText('');
  };

  const toggleCompleted = id => {
    setTodos(current =>
      current.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const removeTodo = id => {
    setTodos(current => current.filter(todo => todo.id !== id));
  };

  const clearCompleted = () => {
    setTodos(current => current.filter(todo => !todo.completed));
  };

  return (
    <main className="app-shell">
      <section className="todo-panel">
        <header className="panel-header">
          <div>
            <p className="eyebrow">Daily task manager</p>
            <h1>To-Do List</h1>
          </div>
          <p className="task-count">{remainingCount} tasks left</p>
        </header>

        <form className="todo-form" onSubmit={handleAdd} autoComplete="off">
          <label htmlFor="todoInput">Add a new task</label>
          <div className="input-row">
            <input
              id="todoInput"
              type="text"
              placeholder="Enter a new task"
              value={taskText}
              onChange={event => setTaskText(event.target.value)}
            />
            <button type="submit">Add</button>
          </div>
        </form>

        <ul className="todo-list" aria-live="polite">
          {todos.map(todo => (
            <li
              key={todo.id}
              className={`todo-item${todo.completed ? ' completed' : ''}`}
            >
              <div className="todo-text">
                <input
                  id={`task-${todo.id}`}
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleCompleted(todo.id)}
                />
                <label htmlFor={`task-${todo.id}`}>{todo.text}</label>
              </div>
              <button type="button" onClick={() => removeTodo(todo.id)}>
                Delete
              </button>
            </li>
          ))}
        </ul>

        <div className="controls">
          <button type="button" className="secondary" onClick={clearCompleted}>
            Clear completed
          </button>
        </div>
      </section>
    </main>
  );
}

export default App;
