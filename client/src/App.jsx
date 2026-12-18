import { useState, useEffect } from 'react';
import './App.css';

const API_BASE = 'https://ubiquitous-spork-7vw6prg45wr6cgwp-3001.app.github.dev';

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Study');
  const [filter, setFilter] = useState('All');
  const [error, setError] = useState('');

  useEffect(() => {
    fetch(`${API_BASE}/api/tasks`)
      .then((res) => res.json())
      .then((data) => setTasks(data))
      .catch(() => setError('Could not connect to Express server.'));
  }, []);

  const handleAddTask = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    setError('');

    const res = await fetch(`${API_BASE}/api/tasks`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, category }),
    });

    if (res.ok) {
      const newTask = await res.json();
      setTasks([...tasks, newTask]);
      setTitle('');
    }
  };

  const handleToggleDone = async (id) => {
    const res = await fetch(`${API_BASE}/api/tasks/${id}`, { method: 'PATCH' });
    if (res.ok) {
      const updated = await res.json();
      setTasks(tasks.map((t) => (t.id === id ? updated : t)));
    }
  };

  const handleDelete = async (id) => {
    await fetch(`${API_BASE}/api/tasks/${id}`, { method: 'DELETE' });
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const filteredTasks = filter === 'All' ? tasks : tasks.filter((t) => t.category === filter);

  return (
    <div className="app-shell">
      <header className="app-header">
        <h1>Multi-Device Task Hub</h1>
        <p>Responsive React + Express.js App</p>
      </header>

      <main className="app-grid">
        <section className="card">
          <h2>Add a Task</h2>
          <form onSubmit={handleAddTask} className="task-form">
            <input
              type="text"
              placeholder="Enter task title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              <option value="Study">Study</option>
              <option value="UI">UI Design</option>
              <option value="Backend">Backend</option>
            </select>
            <button type="submit">Add Task</button>
          </form>
          {error && <p className="error-msg">{error}</p>}
        </section>

        <section className="card">
          <div className="list-header">
            <h2>Tasks ({filteredTasks.length})</h2>
            <div className="filter-bar">
              {['All', 'Study', 'UI', 'Backend'].map((cat) => (
                <button
                  key={cat}
                  className={filter === cat ? 'filter-btn active' : 'filter-btn'}
                  onClick={() => setFilter(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="task-list">
            {filteredTasks.length === 0 ? (
              <p className="empty-msg">No tasks in this category yet.</p>
            ) : (
              filteredTasks.map((task) => (
                <div key={task.id} className={task.done ? 'task-item done' : 'task-item'}>
                  <div className="task-info">
                    <span className="badge">{task.category}</span>
                    <p>{task.title}</p>
                  </div>
                  <div className="task-actions">
                    <button className="toggle-btn" onClick={() => handleToggleDone(task.id)}>
                      {task.done ? 'Undo' : 'Done'}
                    </button>
                    <button className="delete-btn" onClick={() => handleDelete(task.id)}>
                      Remove
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;