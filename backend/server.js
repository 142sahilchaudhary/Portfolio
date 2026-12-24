import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import { env, getDeliveryMode } from './config/env.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';
import { apiRateLimiter } from './middleware/rateLimiter.js';
import contactRoutes from './routes/contact.routes.js';
import healthRoutes from './routes/health.routes.js';

const app = express();

if (env.trustProxy > 0) {
  app.set('trust proxy', env.trustProxy);
}

app.use(helmet());

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow non-browser clients (curl, server health checks) with no Origin header
      if (!origin) return callback(null, true);
      const normalized = origin.replace(/\/$/, '');
      if (env.clientOrigins.includes(normalized)) {
        return callback(null, true);
      }
      return callback(new Error('CORS_NOT_ALLOWED'));
    },
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type'],
    maxAge: 600,
  })
);

app.use(express.json({ limit: '32kb' }));
app.use('/api', apiRateLimiter);

app.get('/', (_req, res) => {
  res.json({
    success: true,
    name: "Sahil Kumar's Portfolio API",
    health: '/api/health',
    contact: '/api/contact',
  });
});

app.use('/api', healthRoutes);
app.use('/api', contactRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

const server = app.listen(env.port, () => {
  console.log(
    `Portfolio API listening on http://localhost:${env.port} (${env.nodeEnv}, delivery=${getDeliveryMode()})`
  );
  console.log(`Allowed CORS origins: ${env.clientOrigins.join(', ')}`);
});

const shutdown = (signal) => {
  console.log(`\nReceived ${signal}. Shutting down gracefully...`);
  server.close(() => {
    process.exit(0);
  });
};

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
