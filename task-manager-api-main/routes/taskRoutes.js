const express = require('express');
const router = express.Router();

const {
  createTask,
  getAllTasks,
  getTaskById,
  updateTask,
  completeTask,
  deleteTask,
} = require('../controllers/taskController');

// ── Base route: /api/tasks ──────────────────────────────
router.route('/')
  .get(getAllTasks)    // GET  /api/tasks
  .post(createTask);  // POST /api/tasks

// ── Routes with :id ─────────────────────────────────────
router.route('/:id')
  .get(getTaskById)   // GET    /api/tasks/:id
  .put(updateTask)    // PUT    /api/tasks/:id
  .delete(deleteTask); // DELETE /api/tasks/:id

// ── Special action route ─────────────────────────────────
router.patch('/:id/complete', completeTask); // PATCH /api/tasks/:id/complete

module.exports = router;
