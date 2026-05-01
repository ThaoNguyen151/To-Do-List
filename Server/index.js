const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const TodoModel = require('./Models/Todo');

const app = express();
app.use(cors());
app.use(express.json());
mongoose.connect('mongodb://localhost:27017/test')

app.get('/get', (req, res) => {
    TodoModel.find()
    .then(result => res.json(result))
    .catch(err => res.json({ error: 'Error fetching tasks' }));
})

app.post('/add', (req, res) => {
    const task = req.body.task;
    TodoModel.create({ task: task })
        .then(result => res.json(result))
        .catch(err => res.status(500).json({ error: 'Error adding task' }));
});

app.put('/update/:id', (req, res) => {
    const id = req.params.id;
    TodoModel.findByIdAndUpdate(id, { done: true }, { new: true })
        .then(result => res.json(result))
        .catch(err => res.status(500).json({ error: 'Error updating task' }));
});

app.delete('/delete/:id', (req, res) => {
    const id = req.params.id;
    TodoModel.findByIdAndDelete(id)
    .then(result => res.json(result))
    .catch(err => res.status(500).json({ error: 'Error delete task' }));
})


app.listen(3001, () => {
    console.log('Server is running');
});