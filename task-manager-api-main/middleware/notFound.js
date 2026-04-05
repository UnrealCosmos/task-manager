/**
 * 404 Not Found Middleware
 * Catches any request to a route that doesn't exist
 * and passes a structured error to the global error handler.
 */
const notFound = (req, res, next) => {
  const error = new Error(`Route not found: ${req.originalUrl}`);
  error.statusCode = 404;
  next(error);
};

module.exports = notFound;
