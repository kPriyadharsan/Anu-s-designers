import { getDatabaseStatus } from '../config/database.js';
import { env } from '../config/env.js';

export const buildHealthReport = () => {
  const database = getDatabaseStatus();
  const isHealthy = database.status === 'connected';

  return {
    httpStatus: isHealthy ? 200 : 503,
    payload: {
      status: isHealthy ? 'ok' : 'degraded',
      service: 'anus-designers-api',
      environment: env.nodeEnv,
      uptimeSeconds: Math.round(process.uptime()),
      timestamp: new Date().toISOString(),
      database,
    },
  };
};
