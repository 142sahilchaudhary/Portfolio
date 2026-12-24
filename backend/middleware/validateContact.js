const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const LIMITS = {
  name: { min: 2, max: 80 },
  email: { min: 5, max: 120 },
  subject: { min: 3, max: 140 },
  message: { min: 10, max: 2000 },
};

const normalizeString = (value) => (typeof value === 'string' ? value.trim() : '');

export function validateContact(req, res, next) {
  const body = req.body && typeof req.body === 'object' ? req.body : {};

  // Honeypot field: bots often fill hidden inputs.
  if (normalizeString(body.website).length > 0) {
    req.isBotSubmission = true;
    return next();
  }

  const name = normalizeString(body.name);
  const email = normalizeString(body.email);
  const subject = normalizeString(body.subject);
  const message = normalizeString(body.message);

  const errors = {};

  if (name.length < LIMITS.name.min || name.length > LIMITS.name.max) {
    errors.name = `Name must be between ${LIMITS.name.min} and ${LIMITS.name.max} characters.`;
  }

  if (
    email.length < LIMITS.email.min ||
    email.length > LIMITS.email.max ||
    !EMAIL_REGEX.test(email)
  ) {
    errors.email = 'Please enter a valid email address.';
  }

  if (subject.length < LIMITS.subject.min || subject.length > LIMITS.subject.max) {
    errors.subject = `Subject must be between ${LIMITS.subject.min} and ${LIMITS.subject.max} characters.`;
  }

  if (message.length < LIMITS.message.min || message.length > LIMITS.message.max) {
    errors.message = `Message must be between ${LIMITS.message.min} and ${LIMITS.message.max} characters.`;
  }

  if (Object.keys(errors).length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Please fix the highlighted fields and try again.',
      errors,
    });
  }

  req.validatedContact = { name, email, subject, message };
  return next();
}
