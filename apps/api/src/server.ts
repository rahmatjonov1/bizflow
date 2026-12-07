import { createApp } from './app.js';
import { parseEnv } from './config/env.js';
import { createPrismaClient } from './lib/prisma.js';

const env = parseEnv(process.env);
const prisma = createPrismaClient(env.DATABASE_URL);

const app = createApp({
  corsOrigins: env.CORS_ORIGINS,
  checkDatabase: async () => {
    await prisma.$queryRaw`SELECT 1`;
    return true;
  },
});

const server = app.listen(env.PORT, () => {
  console.log(`[api] listening on http://localhost:${env.PORT} (${env.NODE_ENV})`);
});

async function shutdown(signal: string): Promise<void> {
  console.log(`[api] ${signal} received, shutting down`);
  server.close();
  await prisma.$disconnect();
  process.exit(0);
}

process.on('SIGINT', () => void shutdown('SIGINT'));
process.on('SIGTERM', () => void shutdown('SIGTERM'));
