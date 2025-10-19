import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import pinoHttp from 'pino-http';
import { env } from '../config/index.js';
import router from './routes/index.js';
import { errorHandler } from './middleware/errorHandler.js';
import { securityHeaders } from './middleware/security.js';
import { logger } from './lib/logger.js';

export const createApp = () => {
  const app = express();

  app.use(pinoHttp({ logger }));
  app.use(helmet());
  app.use(securityHeaders);
  app.use(express.json({ limit: '1mb' }));
  app.use(express.urlencoded({ extended: false, limit: '1mb' }));

  const corsAllow = env.CORS_ALLOWLIST.split(',').map((s) => s.trim());
  app.use(cors({ origin: corsAllow, credentials: true }));

  const limiter = rateLimit({
    windowMs: parseInt(env.RATE_LIMIT_WINDOW_MS, 10),
    max: parseInt(env.RATE_LIMIT_MAX, 10),
    standardHeaders: true,
    legacyHeaders: false
  });
  app.use(limiter);

  app.use('/', router);
  app.use(errorHandler);

  return app;
};
