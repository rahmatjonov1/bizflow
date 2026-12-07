import express from 'express';
import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { z } from 'zod';
import { createApp } from '../src/app.js';
import { errorHandler } from '../src/middleware/error-handler.js';
import { validate } from '../src/middleware/validate.js';

const baseDeps = { corsOrigins: ['http://localhost:3000'] };

describe('health endpoints', () => {
  it('GET /health returns ok', async () => {
    const app = createApp({ ...baseDeps, checkDatabase: async () => true });
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
  });

  it('GET /health/ready returns 200 when the database is reachable', async () => {
    const app = createApp({ ...baseDeps, checkDatabase: async () => true });
    const res = await request(app).get('/health/ready');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: 'ok', database: true });
  });

  it('GET /health/ready returns 503 when the database check throws', async () => {
    const app = createApp({
      ...baseDeps,
      checkDatabase: async () => {
        throw new Error('connection refused');
      },
    });
    const res = await request(app).get('/health/ready');
    expect(res.status).toBe(503);
    expect(res.body.database).toBe(false);
  });
});

describe('error handling', () => {
  it('returns a JSON 404 for unknown routes', async () => {
    const app = createApp({ ...baseDeps, checkDatabase: async () => true });
    const res = await request(app).get('/api/v1/does-not-exist');
    expect(res.status).toBe(404);
    expect(res.body.error.code).toBe('NOT_FOUND');
  });

  it('sets security headers and hides x-powered-by', async () => {
    const app = createApp({ ...baseDeps, checkDatabase: async () => true });
    const res = await request(app).get('/health');
    expect(res.headers['x-powered-by']).toBeUndefined();
    expect(res.headers['x-content-type-options']).toBe('nosniff');
  });
});

describe('validate middleware', () => {
  it('rejects invalid bodies with 400 VALIDATION_ERROR', async () => {
    const local = express();
    local.use(express.json());
    local.post('/echo', validate('body', z.object({ name: z.string().min(1) })), (_req, res) => {
      res.json(res.locals.validated.body);
    });
    local.use(errorHandler);

    const bad = await request(local).post('/echo').send({ name: '' });
    expect(bad.status).toBe(400);
    expect(bad.body.error.code).toBe('VALIDATION_ERROR');

    const ok = await request(local).post('/echo').send({ name: 'Bek', extra: 'x' });
    expect(ok.status).toBe(200);
    expect(ok.body).toEqual({ name: 'Bek' }); // unknown keys stripped
  });

  it('rejects malformed JSON with 400 INVALID_JSON', async () => {
    const app = createApp({ ...baseDeps, checkDatabase: async () => true });
    const res = await request(app)
      .post('/api/v1/anything')
      .set('Content-Type', 'application/json')
      .send('{"broken":');
    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('INVALID_JSON');
  });
});
