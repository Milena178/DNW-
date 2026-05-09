import { describe, it, expect } from 'vitest';
import request from 'supertest';
import { app } from '../../index';

describe('Character Endpoints', () => {
  it('GET /api/v1/character/all - should return all characters', async () => {
    const res = await request(app).get('/api/v1/character/all');
    expect(res.status).toBe(200);
    expect(res.body).toBeInstanceOf(Array);
  });

  it('GET /api/v1/character/:id - should return 404 for unknown id', async () => {
    const res = await request(app).get('/api/v1/character/99999');
    expect(res.status).toBe(404);
  });
});
