const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

let tasks = [
    { id: 1, text: 'Deploy project to Vercel', status: 'todo' },
    { id: 2, text: 'Celebrate!', status: 'todo' },
];
let nextId = 3;

// CORRECTED: The path is now just '/tasks'
app.get('/tasks', (req, res) => {
    res.json(tasks);
});

// CORRECTED: The path is now just '/tasks'
app.post('/tasks', (req, res) => {
    const newTask = {
        id: nextId++,
        text: req.body.text,
        status: 'todo'
    };
    tasks.push(newTask);
    res.status(201).json(newTask);
});  

// CORRECTED: The path is now just '/tasks/:id/complete'
app.put('/tasks/:id/complete', (req, res) => {
    const taskId = parseInt(req.params.id);
    const task = tasks.find(t => t.id === taskId);
    if (task) {
        task.status = 'done';
        res.json(task);
    } else {
        res.status(404).send('Task not found');
    }
});

module.exports = app;
