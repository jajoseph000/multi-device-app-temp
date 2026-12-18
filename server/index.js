const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3001;
const DATA_FILE = path.join(__dirname, 'tasks.json');

app.use(cors());
app.use(express.json());

// Load tasks from file (or create default tasks)
function loadTasks() {
  if (!fs.existsSync(DATA_FILE)) {
    const defaults = [
      { id: 1, title: 'Design mobile layout', category: 'UI', done: false },
      { id: 2, title: 'Connect React to Express API', category: 'Backend', done: true }
    ];
    fs.writeFileSync(DATA_FILE, JSON.stringify(defaults, null, 2));
    return defaults;
  }
  return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
}

function saveTasks(tasks) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(tasks, null, 2));
}

app.get('/', (req, res) => {
  res.send('Express API is running! Visit /api/tasks to view tasks.');
});

app.get('/api/tasks', (req, res) => {
  res.json(loadTasks());
});

app.post('/api/tasks', (req, res) => {
  const { title, category } = req.body;
  if (!title || title.trim() === '') {
    return res.status(400).json({ error: 'Task title is required.' });
  }
  const tasks = loadTasks();
  const newTask = {
    id: Date.now(),
    title: title.trim(),
    category: category || 'Study',
    done: false
  };
  tasks.push(newTask);
  saveTasks(tasks);
  res.status(201).json(newTask);
});

app.patch('/api/tasks/:id', (req, res) => {
  const id = Number(req.params.id);
  const tasks = loadTasks();
  const task = tasks.find(t => t.id === id);
  if (!task) return res.status(404).json({ error: 'Task not found.' });
  task.done = !task.done;
  saveTasks(tasks);
  res.json(task);
});

app.delete('/api/tasks/:id', (req, res) => {
  const id = Number(req.params.id);
  const tasks = loadTasks().filter(t => t.id !== id);
  saveTasks(tasks);
  res.json({ success: true });
});

app.listen(PORT, () => {
  console.log(`Express server running on port ${PORT}`);
});