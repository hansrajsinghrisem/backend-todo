const Task = require('../models/Task');

const getTasks = async (req, res, next) => {
  try {
    const tasks = await Task.find({ userId: req.user._id })
      .sort({ createdAt: -1 })
      .select('-userId');
    
    const formattedTasks = tasks.map(task => ({
      id: task._id,
      title: task.title,
      completed: task.completed,
      createdAt: task.createdAt,
      updatedAt: task.updatedAt
    }));
    
    res.status(200).json({
      success: true,
      count: tasks.length,
      data: {
        tasks: formattedTasks
      }
    });
  } catch (error) {
    next(error);
  }
};

const createTask = async (req, res, next) => {
  try {
    const { title } = req.body;
    
    const task = await Task.create({
      title,
      userId: req.user._id
    });
    
    res.status(201).json({
      success: true,
      message: 'Task created',
      data: {
        task: {
          id: task._id,
          title: task.title,
          completed: task.completed,
          createdAt: task.createdAt,
          updatedAt: task.updatedAt
        }
      }
    });
  } catch (error) {
    next(error);
  }
};

const updateTask = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { title, completed } = req.body;
    
    const task = await Task.findOne({ _id: id, userId: req.user._id });
    
    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found'
      });
    }
    
    if (title !== undefined) task.title = title;
    if (completed !== undefined) task.completed = completed;
    
    await task.save();
    
    res.status(200).json({
      success: true,
      message: 'Task updated',
      data: {
        task: {
          id: task._id,
          title: task.title,
          completed: task.completed,
          createdAt: task.createdAt,
          updatedAt: task.updatedAt
        }
      }
    });
  } catch (error) {
    next(error);
  }
};

const deleteTask = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    const task = await Task.findOneAndDelete({ _id: id, userId: req.user._id });
    
    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Task deleted'
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getTasks,
  createTask,
  updateTask,
  deleteTask
};
