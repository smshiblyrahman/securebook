import dotenv from 'dotenv';

dotenv.config();

export const config = {
  port: parseInt(process.env.PORT || '3000', 10),
  nodeEnv: process.env.NODE_ENV || 'development',
  redisUrl: process.env.REDIS_URL || 'redis://localhost:6379',
  jwtSecret: process.env.JWT_SECRET || 'your-secret-key-change-in-production',
  rateLimitWindowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS || '900000', 10), // 15 min
  rateLimitMax: parseInt(process.env.RATE_LIMIT_MAX || '100', 10),
  services: {
    user: process.env.USER_SERVICE_URL || 'http://localhost:3001',
    post: process.env.POST_SERVICE_URL || 'http://localhost:3002',
    feed: process.env.FEED_SERVICE_URL || 'http://localhost:3003',
    messaging: process.env.MESSAGING_SERVICE_URL || 'http://localhost:3004',
    notification: process.env.NOTIFICATION_SERVICE_URL || 'http://localhost:3005',
    call: process.env.CALL_SERVICE_URL || 'http://localhost:3006',
    media: process.env.MEDIA_SERVICE_URL || 'http://localhost:3007',
    search: process.env.SEARCH_SERVICE_URL || 'http://localhost:3008',
    analytics: process.env.ANALYTICS_SERVICE_URL || 'http://localhost:3009',
    story: process.env.STORY_SERVICE_URL || 'http://localhost:3010',
  },
};
