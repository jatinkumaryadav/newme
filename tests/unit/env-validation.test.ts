import { describe, expect, it } from 'vitest';
import { validateEnv } from '../../apps/api/src/config/env';

describe('validateEnv', () => {
  it('throws when required env keys are missing', () => {
    const original = { ...process.env };
    process.env = { NODE_ENV: 'test' };

    expect(() => validateEnv()).toThrowError(/Environment validation failed/);

    process.env = original;
  });

  it('passes with required env keys present', () => {
    const original = { ...process.env };
    process.env = {
      NODE_ENV: 'test',
      PORT: '3001',
      DATABASE_URL: 'https://example.com/db',
      REDIS_URL: 'https://example.com/redis',
      STRIPE_SECRET_KEY: 'sk_test_123',
      STRIPE_WEBHOOK_SECRET: 'whsec_123',
      NEXTAUTH_URL: 'https://example.com',
      CLOUDINARY_CLOUD_NAME: 'cloud',
      CLOUDINARY_API_KEY: 'key',
      CLOUDINARY_API_SECRET: 'secret'
    };

    expect(validateEnv().PORT).toBe(3001);

    process.env = original;
  });
});
