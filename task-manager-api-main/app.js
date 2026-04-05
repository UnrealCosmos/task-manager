const express = require('express');
const app = express();

// ── Middleware ───────────────────────────────────────────
app.use(express.json());         // parse incoming JSON bodies
app.use(express.urlencoded({ extended: false })); // parse URL-encoded bodies

// ── Health Check Route ───────────────────────────────────
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Task Manager API is running',
    version: '1.0.0',
  });
});

// ── API Routes ───────────────────────────────────────────
const taskRoutes = require('./routes/taskRoutes');
app.use('/api/tasks', taskRoutes);

// ── Error Handling Middleware ────────────────────────────
// Must be registered AFTER all routes
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');

app.use(notFound);
app.use(errorHandler);

module.exports = app;
