import crypto from 'node:crypto';

/**
 * Plain JavaScript model factory for a validated contact message.
 * Keeps the schema explicit without introducing unnecessary database complexity.
 */
export function createContactMessage({ name, email, subject, message, ip }) {
  return {
    id: crypto.randomUUID(),
    name: name.trim(),
    email: email.trim().toLowerCase(),
    subject: subject.trim(),
    message: message.trim(),
    submittedAt: new Date().toISOString(),
    sourceIp: ip || 'unknown',
  };
}
