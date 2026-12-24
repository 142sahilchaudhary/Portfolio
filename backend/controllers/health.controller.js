import { env, getDeliveryMode } from '../config/env.js';

export function getHealth(_req, res) {
  res.status(200).json({
    success: true,
    status: 'ok',
    service: 'portfolio-contact-api',
    environment: env.nodeEnv,
    deliveryMode: getDeliveryMode(),
    uptimeSeconds: Math.round(process.uptime()),
    timestamp: new Date().toISOString(),
  });
}
