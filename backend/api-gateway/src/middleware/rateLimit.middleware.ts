import rateLimit from 'express-rate-limit';
import RedisStore from 'rate-limit-redis';
import Redis from 'ioredis';
import { config } from '../config';

let redis: Redis | null = null;

try {
  redis = new Redis(config.redisUrl, { maxRetriesPerRequest: null });
  redis.on('error', () => {
    redis = null;
  });
} catch {
  redis = null;
}

export const rateLimitMiddleware = redis
  ? rateLimit({
      windowMs: config.rateLimitWindowMs,
      max: config.rateLimitMax,
      standardHeaders: true,
      legacyHeaders: false,
      store: new RedisStore({
        sendCommand: (command: string, ...args: string[]) => redis!.call(command, ...args),
      } as ConstructorParameters<typeof RedisStore>[0]),
      message: { error: 'Too many requests, please try again later.' },
    })
  : rateLimit({
      windowMs: config.rateLimitWindowMs,
      max: config.rateLimitMax,
      standardHeaders: true,
      legacyHeaders: false,
      message: { error: 'Too many requests, please try again later.' },
    });
