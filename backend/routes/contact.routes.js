import { Router } from 'express';
import { submitContact } from '../controllers/contact.controller.js';
import { contactRateLimiter } from '../middleware/rateLimiter.js';
import { validateContact } from '../middleware/validateContact.js';

const router = Router();

router.post('/contact', contactRateLimiter, validateContact, submitContact);

export default router;
