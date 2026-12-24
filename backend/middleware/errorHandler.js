import { env } from '../config/env.js';

export function notFoundHandler(req, res) {
  res.status(404).json({
    success: false,
    message: `API route not found: ${req.method} ${req.originalUrl}`,
  });
}

// eslint-disable-next-line no-unused-vars
export function errorHandler(err, req, res, _next) {
  if (err?.type === 'entity.parse.failed') {
    return res.status(400).json({
      success: false,
      message: 'Invalid JSON payload.',
    });
  }

  if (err?.message === 'CORS_NOT_ALLOWED') {
    return res.status(403).json({
      success: false,
      message: 'Origin not permitted by CORS policy.',
    });
  }

  const statusCode = err?.statusCode || 500;
  const response = {
    success: false,
    message:
      statusCode >= 500 && env.isProduction
        ? 'An unexpected server error occurred. Please try again later.'
        : err?.message || 'Internal server error.',
  };

  if (!env.isProduction && err?.stack) {
    console.error(`[API Error] ${req.method} ${req.originalUrl}:`, err);
  }

  return res.status(statusCode).json(response);
}
