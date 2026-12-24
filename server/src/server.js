import { createApp } from './app.js';
import { env } from './config/env.js';
import { connectDatabase, disconnectDatabase } from './config/database.js';

const startServer = async () => {
  const app = createApp();

  await connectDatabase();

  const server = app.listen(env.port, () => {
    console.info(
      `[server] Anu's Designers API listening on http://localhost:${env.port} (${env.nodeEnv})`
    );
    console.info(`[server] Health endpoint ready at http://localhost:${env.port}/api/health`);
  });

  const shutdown = (signal) => {
    console.info(`[server] Received ${signal}. Closing gracefully...`);
    server.close(async () => {
      try {
        await disconnectDatabase();
        console.info('[server] Shutdown complete.');
        process.exit(0);
      } catch (error) {
        console.error('[server] Error while disconnecting database:', error.message);
        process.exit(1);
      }
    });
  };

  process.on('SIGINT', () => shutdown('SIGINT'));
  process.on('SIGTERM', () => shutdown('SIGTERM'));
};

startServer().catch((error) => {
  console.error('[server] Fatal startup error:', error);
  process.exit(1);
});
