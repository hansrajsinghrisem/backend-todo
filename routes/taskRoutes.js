const express = require('express');
const router = express.Router();
const {
  getTasks,
  createTask,
  updateTask,
  deleteTask
} = require('../controllers/taskController');
const { protect } = require('../middleware/authMiddleware');
const { taskValidation, updateTaskValidation } = require('../middleware/validation');
const { taskLimiter } = require('../middleware/rateLimiter');

router.use(protect);
router.use(taskLimiter);

router.get('/', getTasks);
router.post('/', taskValidation, createTask);
router.put('/:id', updateTaskValidation, updateTask);
router.delete('/:id', deleteTask);

module.exports = router;
