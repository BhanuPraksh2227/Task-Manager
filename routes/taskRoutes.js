const express = require('express');
const router = express.Router();
const { createTask, getTasks, deleteTask } = require('../controllers/taskController');
const auth = require('../middleware/auth');

router.post('/tasks', auth, createTask);
router.get('/tasks', auth, getTasks);
router.delete('/tasks/:id', auth, deleteTask);
router.patch('/tasks/:id/complete', auth, async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ error: 'Task not found' });
    task.completed = !task.completed;
    await task.save();
    // After updating a task (e.g., toggle complete)
    const io = req.app.get('io');
    io.emit('taskUpdated', task);
    res.json(task);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
