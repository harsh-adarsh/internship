const express = require('express');
const router = express.Router();
const { check } = require('express-validator');
const taskController = require('../controllers/taskController');
const { checkAuth } = require('../middleware/auth');

router.use(checkAuth);

router.post('/', [
  check('title', 'Please provide a task title').not().isEmpty()
], taskController.createTask);

router.get('/', taskController.getTasks);

router.put('/:id', taskController.updateTask);

router.delete('/:id', taskController.deleteTask);

module.exports = router;
