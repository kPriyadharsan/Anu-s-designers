import { env } from '../config/env.js';

export const errorHandler = (err, _req, res, _next) => {
  let statusCode = err.statusCode || err.status || 500;
  let message = err.message || 'Internal server error.';

  if (err.type === 'entity.parse.failed') {
    statusCode = 400;
    message = 'Invalid JSON payload in request body.';
  } else if (err.message === 'CORS origin not allowed.') {
    statusCode = 403;
  }

  if (statusCode === 503) {
    console.warn(`[error] 503 ${message}`);
  } else if (statusCode >= 500) {
    console.error(`[error] ${err.stack || err.message}`);
    if (env.isProduction) {
      message = 'Internal server error.';
    }
  }

  // Never expose stack traces or internal infrastructure paths in public JSON responses
  res.status(statusCode).json({
    status: 'error',
    message,
    ...(err.errors ? { errors: err.errors } : {}),
  });
};
