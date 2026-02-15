import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { createProxyMiddleware } from 'http-proxy-middleware';
import { config } from './config';
import { loggingMiddleware } from './middleware/logging.middleware';
import { rateLimitMiddleware } from './middleware/rateLimit.middleware';
import { authMiddleware, AuthRequest } from './middleware/auth.middleware';

const app = express();

app.use(helmet());
app.use(cors({ origin: true, credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(loggingMiddleware);
app.use(rateLimitMiddleware);

// Health check (no auth)
app.get('/health', (_req, res) => {
  res.json({ status: 'ok', service: 'api-gateway', timestamp: new Date().toISOString() });
});

// Service routing map
const serviceRoutes: { path: string; target: string; auth?: boolean }[] = [
  { path: '/api/users', target: config.services.user, auth: false }, // auth routes are under /api/users
  { path: '/api/posts', target: config.services.post },
  { path: '/api/feed', target: config.services.feed },
  { path: '/api/messages', target: config.services.messaging },
  { path: '/api/notifications', target: config.services.notification },
  { path: '/api/calls', target: config.services.call },
  { path: '/api/media', target: config.services.media },
  { path: '/api/search', target: config.services.search },
  { path: '/api/analytics', target: config.services.analytics },
  { path: '/api/stories', target: config.services.story },
];

for (const route of serviceRoutes) {
  const proxy = createProxyMiddleware({
    target: route.target,
    changeOrigin: true,
    pathRewrite: { [`^${route.path}`]: route.path },
    onError: (_err, _req, res) => {
      (res as express.Response).status(502).json({ error: 'Bad Gateway', message: 'Service unavailable' });
    },
  });

  if (route.auth === false) {
    app.use(route.path, proxy);
  } else {
    app.use(route.path, (req, res, next) => {
      const authReq = req as AuthRequest;
      const url = authReq.originalUrl || authReq.url || '';
      if (url.includes('/auth/login') || url.includes('/auth/register') || url.includes('/auth/refresh')) {
        return proxy(req, res, next);
      }
      return authMiddleware(req, res, () => proxy(req, res, next));
    });
  }
}

// 404
app.use((_req, res) => {
  res.status(404).json({ error: 'Not Found' });
});

// Error handler
app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error(err);
  res.status(500).json({ error: 'Internal Server Error' });
});

app.listen(config.port, () => {
  console.log(`Securebook API Gateway running on port ${config.port}`);
});
