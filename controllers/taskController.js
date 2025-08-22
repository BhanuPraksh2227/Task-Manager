const Task = require('../models/Task');
const { sendTaskCreationEmail } = require('../services/emailService');

exports.createTask = async (req, res) => {
  try {
    const { title, description, dueDate, userEmail, priority } = req.body;
    if (!title || !dueDate || !userEmail || !priority) {
      return res.status(400).json({ error: 'Title, due date, user email, and priority are required.' });
    }
    console.log('Creating task with data:', { title, description, dueDate, userEmail, priority });
    const task = new Task({ title, description, dueDate, userEmail, priority });
    await task.save();
    await sendTaskCreationEmail(task); // send email after saving
    res.status(201).json(task);
  } catch (err) {
    console.error('Error creating task:', err);
    res.status(500).json({ error: 'Server error. Please try again.' });
  }
};

exports.getTasks = async (req, res) => {
  try {
    const tasks = await Task.find();
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: 'Server error. Please try again.' });
  }
};

exports.deleteTask = async (req, res) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ message: 'Task not found' });
    res.json({ message: 'Task deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

