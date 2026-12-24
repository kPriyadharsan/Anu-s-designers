/**
 * Lightweight single-instance in-memory rate limiter (zero extra dependencies).
 *
 * Limitations:
 * - State lives in this Node.js process only (not shared across multiple server instances).
 * - Uses Express `req.ip` directly and does NOT trust arbitrary X-Forwarded-For headers
 *   unless `trust proxy` is explicitly configured in production.
 * - Replace with a shared store (e.g. Redis) if deploying horizontally.
 */
export const createInMemoryRateLimiter = ({
  windowMs = 15 * 60 * 1000,
  maxRequests = 15,
  maxEntries = 2000,
  message = 'Too many requests. Please wait a few minutes and try again.',
} = {}) => {
  const buckets = new Map();

  const prune = (now) => {
    for (const [key, entry] of buckets) {
      if (now >= entry.resetAt) {
        buckets.delete(key);
      }
    }
    if (buckets.size > maxEntries) {
      buckets.clear();
    }
  };

  return (req, res, next) => {
    const now = Date.now();
    if (buckets.size > maxEntries * 0.8) {
      prune(now);
    }

    const key = req.ip || req.socket?.remoteAddress || 'unknown';
    const current = buckets.get(key);

    if (!current || now >= current.resetAt) {
      buckets.set(key, { count: 1, resetAt: now + windowMs });
      next();
      return;
    }

    if (current.count >= maxRequests) {
      const retryAfterSeconds = Math.max(1, Math.ceil((current.resetAt - now) / 1000));
      res.set('Retry-After', String(retryAfterSeconds));
      res.status(429).json({
        status: 'error',
        message,
      });
      return;
    }

    current.count += 1;
    next();
  };
};
