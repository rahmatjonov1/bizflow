import { Router } from 'express';

export interface HealthDeps {
  /** Returns true when the database answers a trivial query. */
  checkDatabase: () => Promise<boolean>;
}

export function healthRouter({ checkDatabase }: HealthDeps): Router {
  const router = Router();

  // Liveness: the process is up.
  router.get('/', (_req, res) => {
    res.json({ status: 'ok', uptime: process.uptime() });
  });

  // Readiness: dependencies (database) are reachable.
  router.get('/ready', async (_req, res) => {
    const db = await checkDatabase().catch(() => false);
    res.status(db ? 200 : 503).json({ status: db ? 'ok' : 'unavailable', database: db });
  });

  return router;
}
