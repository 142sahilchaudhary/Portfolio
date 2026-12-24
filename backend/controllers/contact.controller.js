import { env } from '../config/env.js';
import { createContactMessage } from '../models/contactMessage.model.js';
import { sendContactEmail } from '../services/mail.service.js';
import { saveContactMessage } from '../services/storage.service.js';

export async function submitContact(req, res, next) {
  try {
    if (req.isBotSubmission) {
      return res.status(200).json({
        success: true,
        delivery: 'filtered',
        message: 'Thank you for your submission.',
      });
    }

    const record = createContactMessage({
      ...req.validatedContact,
      ip: req.ip,
    });

    if (env.isSmtpConfigured) {
      await sendContactEmail(record);
      return res.status(201).json({
        success: true,
        delivery: 'email',
        referenceId: record.id,
        message:
          'Your message has been sent successfully via email. Thank you for reaching out!',
      });
    }

    if (env.allowFileStorage) {
      await saveContactMessage(record);
      return res.status(201).json({
        success: true,
        delivery: 'stored',
        referenceId: record.id,
        message:
          'Your message has been received and saved by the server. (SMTP email delivery is not configured yet in this environment.)',
      });
    }

    return res.status(503).json({
      success: false,
      code: 'DELIVERY_UNCONFIGURED',
      message:
        'Contact delivery is not configured on the server yet. Please reach out using a social or email link instead.',
    });
  } catch (error) {
    return next(error);
  }
}
