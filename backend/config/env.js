import dotenv from 'dotenv';

dotenv.config();

const parseOrigins = (raw) => {
  if (!raw) {
    return ['http://localhost:5173', 'http://127.0.0.1:5173'];
  }
  return raw
    .split(',')
    .map((origin) => origin.trim().replace(/\/$/, ''))
    .filter(Boolean);
};

const toPositiveInt = (value, fallback) => {
  const parsed = Number.parseInt(value, 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
};

const smtpConfig = {
  host: process.env.SMTP_HOST?.trim() || '',
  port: toPositiveInt(process.env.SMTP_PORT, 587),
  secure: process.env.SMTP_SECURE === 'true',
  user: process.env.SMTP_USER?.trim() || '',
  pass: process.env.SMTP_PASS || '',
  from: process.env.SMTP_FROM?.trim() || process.env.SMTP_USER?.trim() || '',
  to: process.env.CONTACT_TO_EMAIL?.trim() || '',
};

const isSmtpConfigured = Boolean(
  smtpConfig.host && smtpConfig.user && smtpConfig.pass && smtpConfig.to
);

export const env = {
  port: toPositiveInt(process.env.PORT, 5001),
  nodeEnv: process.env.NODE_ENV || 'development',
  isProduction: process.env.NODE_ENV === 'production',
  clientOrigins: parseOrigins(process.env.CLIENT_ORIGINS),
  trustProxy: Number.parseInt(process.env.TRUST_PROXY || '0', 10) || 0,
  contactRateLimitWindowMs: toPositiveInt(
    process.env.CONTACT_RATE_LIMIT_WINDOW_MS,
    15 * 60 * 1000
  ),
  contactRateLimitMax: toPositiveInt(process.env.CONTACT_RATE_LIMIT_MAX, 5),
  allowFileStorage: process.env.ALLOW_FILE_STORAGE !== 'false',
  smtp: smtpConfig,
  isSmtpConfigured,
};

export const getDeliveryMode = () => {
  if (env.isSmtpConfigured) return 'smtp';
  if (env.allowFileStorage) return 'file';
  return 'unconfigured';
};
