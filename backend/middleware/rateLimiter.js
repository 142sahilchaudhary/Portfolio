import rateLimit from 'express-rate-limit';
import { env } from '../config/env.js';

export const apiRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 120,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many requests from this IP. Please try again shortly.',
  },
});

export const contactRateLimiter = rateLimit({
  windowMs: env.contactRateLimitWindowMs,
  max: env.contactRateLimitMax,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message:
      'You have reached the message submission limit. Please wait a few minutes before trying again.',
  },
});
