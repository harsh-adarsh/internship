const Task = require('../models/Task');
const { validationResult } = require('express-validator');

exports.createTask = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const newTask = new Task({
      title: req.body.title,
      description: req.body.description,
      status: req.body.status,
      user: req.user.userId,
    });

    const savedTask = await newTask.save();
    res.status(201).json(savedTask);

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: 'Error creating task' });
  }
};

exports.getTasks = async (req, res) => {
  try {
    let tasks = [];
    
    if (req.user.role === 'admin') {
      tasks = await Task.find().populate('user', 'name email').sort({ createdAt: -1 });
    } else {
      tasks = await Task.find({ user: req.user.userId }).sort({ createdAt: -1 });
    }
    
    res.json(tasks);

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: 'Error fetching tasks' });
  }
};

exports.updateTask = async (req, res) => {
  try {
    let task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    if (task.user.toString() !== req.user.userId && req.user.role !== 'admin') {
        return res.status(401).json({ message: 'You are not allowed to edit this task' });
    }

    task.title = req.body.title || task.title;
    task.description = req.body.description || task.description;
    task.status = req.body.status || task.status;

    const updatedTask = await task.save();
    res.json(updatedTask);

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: 'Server Error updating task' });
  }
};

exports.deleteTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    if (task.user.toString() !== req.user.userId && req.user.role !== 'admin') {
      return res.status(401).json({ message: 'Not authorized to delete' });
    }

    await task.deleteOne();
    res.json({ message: 'Task was deleted successfully' });

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: 'Server Error deleting task' });
  }
};
