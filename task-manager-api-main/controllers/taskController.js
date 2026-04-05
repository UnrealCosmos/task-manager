const Task = require('../models/Task');
const APIFeatures = require('../utils/apiFeatures');

// ─────────────────────────────────────────────
// @desc    Create a new task
// @route   POST /api/tasks
// @access  Public
// ─────────────────────────────────────────────
const createTask = async (req, res, next) => {
  try {
    const { title, description, priority, dueDate } = req.body;

    const task = await Task.create({ title, description, priority, dueDate });

    res.status(201).json({
      success: true,
      message: 'Task created successfully',
      data: task,
    });
  } catch (error) {
    next(error);
  }
};

// ─────────────────────────────────────────────
// @desc    Get all tasks (filter, sort, paginate)
// @route   GET /api/tasks
// @access  Public
//
// Query param examples:
//   ?priority=high
//   ?completed=false
//   ?sort=-createdAt
//   ?page=2&limit=5
//   ?dueDate[lte]=2024-12-31
// ─────────────────────────────────────────────
const getAllTasks = async (req, res, next) => {
  try {
    const features = new APIFeatures(Task.find(), req.query)
      .filter()
      .sort()
      .paginate();

    const tasks = await features.query;
    const total = await Task.countDocuments();

    res.status(200).json({
      success: true,
      total,
      count: tasks.length,
      data: tasks,
    });
  } catch (error) {
    next(error);
  }
};

// ─────────────────────────────────────────────
// @desc    Get a single task by ID
// @route   GET /api/tasks/:id
// @access  Public
// ─────────────────────────────────────────────
const getTaskById = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      const error = new Error(`Task not found with id: ${req.params.id}`);
      error.statusCode = 404;
      return next(error);
    }

    res.status(200).json({
      success: true,
      data: task,
    });
  } catch (error) {
    next(error);
  }
};

// ─────────────────────────────────────────────
// @desc    Update a task (partial or full)
// @route   PUT /api/tasks/:id
// @access  Public
// ─────────────────────────────────────────────
const updateTask = async (req, res, next) => {
  try {
    const allowedFields = ['title', 'description', 'priority', 'dueDate', 'completed'];
    const updates = {};

    // Only pick allowed fields from request body
    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    });

    const task = await Task.findByIdAndUpdate(
      req.params.id,
      updates,
      {
        new: true,           // return the updated document
        runValidators: true, // run schema validators on update
      }
    );

    if (!task) {
      const error = new Error(`Task not found with id: ${req.params.id}`);
      error.statusCode = 404;
      return next(error);
    }

    res.status(200).json({
      success: true,
      message: 'Task updated successfully',
      data: task,
    });
  } catch (error) {
    next(error);
  }
};

// ─────────────────────────────────────────────
// @desc    Mark a task as completed
// @route   PATCH /api/tasks/:id/complete
// @access  Public
// ─────────────────────────────────────────────
const completeTask = async (req, res, next) => {
  try {
    const task = await Task.findByIdAndUpdate(
      req.params.id,
      { completed: true },
      { new: true }
    );

    if (!task) {
      const error = new Error(`Task not found with id: ${req.params.id}`);
      error.statusCode = 404;
      return next(error);
    }

    res.status(200).json({
      success: true,
      message: 'Task marked as completed',
      data: task,
    });
  } catch (error) {
    next(error);
  }
};

// ─────────────────────────────────────────────
// @desc    Delete a task
// @route   DELETE /api/tasks/:id
// @access  Public
// ─────────────────────────────────────────────
const deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);

    if (!task) {
      const error = new Error(`Task not found with id: ${req.params.id}`);
      error.statusCode = 404;
      return next(error);
    }

    res.status(200).json({
      success: true,
      message: 'Task deleted successfully',
      data: {},
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createTask,
  getAllTasks,
  getTaskById,
  updateTask,
  completeTask,
  deleteTask,
};
