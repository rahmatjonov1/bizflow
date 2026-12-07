import cors from 'cors';
import express, { type Express } from 'express';
import helmet from 'helmet';
import { errorHandler, notFoundHandler } from './middleware/error-handler.js';
import { healthRouter, type HealthDeps } from './modules/health/health.routes.js';

export interface AppDeps extends HealthDeps {
  corsOrigins: string[];
}

/**
 * Builds the Express app without starting a server, so tests can exercise it in-process.
 * Dependencies are injected — feature modules will be mounted under /api/v1 in later phases.
 */
export function createApp(deps: AppDeps): Express {
  const app = express();

  app.disable('x-powered-by');
  app.use(helmet());
  app.use(cors({ origin: deps.corsOrigins, credentials: true }));
  app.use(express.json({ limit: '1mb' }));

  app.use('/health', healthRouter(deps));

  const v1 = express.Router();
  // Phase 2+: v1.use('/auth', authRouter(...)); v1.use('/products', ...);
  app.use('/api/v1', v1);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
