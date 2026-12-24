import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  Send,
  Sparkles,
} from 'lucide-react';
import { siteConfig } from '../data/config';
import { SectionHeading } from '../components/SectionHeading';
import { SocialLinks } from '../components/SocialLinks';
import { fadeUp, revealViewport } from '../hooks/useScrollReveal';

const DETAIL_ICONS = {
  Mail,
  MapPin,
  Sparkles,
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const API_BASE = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '');

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
  website: '', // honeypot field
};

function validateForm(values) {
  const errors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const subject = values.subject.trim();
  const message = values.message.trim();

  if (name.length < 2 || name.length > 80) {
    errors.name = 'Name must be between 2 and 80 characters.';
  }
  if (!EMAIL_REGEX.test(email) || email.length > 120) {
    errors.email = 'Please enter a valid email address.';
  }
  if (subject.length < 3 || subject.length > 140) {
    errors.subject = 'Subject must be between 3 and 140 characters.';
  }
  if (message.length < 10 || message.length > 2000) {
    errors.message = 'Message must be between 10 and 2000 characters.';
  }

  return errors;
}

export function Contact({ onPlaceholderClick }) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState(null); // { type: 'success' | 'error', text: string, ref?: string, delivery?: string }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
    if (status) setStatus(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const errors = validateForm(formData);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setStatus({
        type: 'error',
        text: 'Please review the highlighted fields before submitting.',
      });
      return;
    }

    setIsSubmitting(true);
    setFieldErrors({});
    setStatus(null);

    try {
      const response = await fetch(`${API_BASE}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const payload = await response.json().catch(() => null);

      if (!response.ok || !payload?.success) {
        if (payload?.errors) {
          setFieldErrors(payload.errors);
        }
        setStatus({
          type: 'error',
          text:
            payload?.message ||
            `Server returned an error (HTTP ${response.status}). Your message was not sent.`,
        });
        return;
      }

      setStatus({
        type: 'success',
        text: payload.message,
        ref: payload.referenceId,
        delivery: payload.delivery,
      });
      setFormData(INITIAL_FORM);
    } catch {
      setStatus({
        type: 'error',
        text: 'Could not reach the backend server. Please verify the Express API is running and try again.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputBaseClass = (hasError) =>
    `w-full rounded-xl border bg-white/80 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 dark:bg-navy-950/70 dark:text-white dark:placeholder:text-slate-500 ${
      hasError
        ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/20'
        : 'border-slate-300/90 focus:border-violet-500 focus:ring-violet-500/20 dark:border-white/10 dark:focus:border-violet-400'
    }`;

  return (
    <section id="contact" className="relative py-20 sm:py-28">
      <div className="section-container">
        <SectionHeading
          eyebrow={siteConfig.contact.eyebrow}
          title={siteConfig.contact.heading}
          description={siteConfig.contact.description}
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Contact info column */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={revealViewport}
            className="flex flex-col gap-5 lg:col-span-5"
          >
            <div className="glass-card space-y-5 p-7">
              <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                Contact Information
              </h3>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Submissions are validated on both client and server and processed via the
                Express.js backend API. You&apos;ll only see a confirmation once the backend
                verifies delivery or storage.
              </p>

              <div className="space-y-4 pt-2">
                {siteConfig.contact.details.map((detail) => {
                  const Icon = DETAIL_ICONS[detail.icon] || Mail;
                  return (
                    <div
                      key={detail.label}
                      className="flex items-start gap-3.5 rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5 dark:border-white/10 dark:bg-white/[0.03]"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500/20 to-cyan-500/20 text-violet-600 dark:text-cyan-300">
                        <Icon className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                          {detail.label}
                        </p>
                        {detail.href ? (
                          <a
                            href={detail.href}
                            className="mt-0.5 block truncate text-sm font-medium text-slate-900 hover:text-violet-600 dark:text-white dark:hover:text-cyan-300"
                          >
                            {detail.value}
                          </a>
                        ) : (
                          <p className="mt-0.5 text-sm font-medium text-slate-800 dark:text-slate-200">
                            {detail.value}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="border-t border-slate-200 pt-5 dark:border-white/10">
                <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
                  Social Profiles
                </p>
                <SocialLinks
                  socials={siteConfig.socials}
                  onPlaceholderClick={onPlaceholderClick}
                  size="sm"
                />
              </div>
            </div>
          </motion.div>

          {/* Form column */}
          <motion.div
            variants={fadeUp}
            custom={0.08}
            initial="hidden"
            whileInView="visible"
            viewport={revealViewport}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-card space-y-5 p-7 sm:p-8"
            >
              {/* Hidden anti-spam honeypot */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formData.website}
                  onChange={handleChange}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300"
                  >
                    Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={handleChange}
                    aria-invalid={Boolean(fieldErrors.name)}
                    aria-describedby={fieldErrors.name ? 'contact-name-error' : undefined}
                    className={inputBaseClass(fieldErrors.name)}
                  />
                  {fieldErrors.name && (
                    <p
                      id="contact-name-error"
                      className="mt-1.5 text-xs text-rose-600 dark:text-rose-400"
                    >
                      {fieldErrors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300"
                  >
                    Email <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(fieldErrors.email)}
                    aria-describedby={fieldErrors.email ? 'contact-email-error' : undefined}
                    className={inputBaseClass(fieldErrors.email)}
                  />
                  {fieldErrors.email && (
                    <p
                      id="contact-email-error"
                      className="mt-1.5 text-xs text-rose-600 dark:text-rose-400"
                    >
                      {fieldErrors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300"
                >
                  Subject <span className="text-rose-500">*</span>
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  placeholder="Opportunity, collaboration, or question"
                  value={formData.subject}
                  onChange={handleChange}
                  aria-invalid={Boolean(fieldErrors.subject)}
                  aria-describedby={
                    fieldErrors.subject ? 'contact-subject-error' : undefined
                  }
                  className={inputBaseClass(fieldErrors.subject)}
                />
                {fieldErrors.subject && (
                  <p
                    id="contact-subject-error"
                    className="mt-1.5 text-xs text-rose-600 dark:text-rose-400"
                  >
                    {fieldErrors.subject}
                  </p>
                )}
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300"
                  >
                    Message <span className="text-rose-500">*</span>
                  </label>
                  <span className="font-mono text-[11px] text-slate-400">
                    {formData.message.length} / 2000
                  </span>
                </div>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  placeholder="Write your message here (minimum 10 characters)..."
                  value={formData.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(fieldErrors.message)}
                  aria-describedby={
                    fieldErrors.message ? 'contact-message-error' : undefined
                  }
                  className={`${inputBaseClass(fieldErrors.message)} resize-y`}
                />
                {fieldErrors.message && (
                  <p
                    id="contact-message-error"
                    className="mt-1.5 text-xs text-rose-600 dark:text-rose-400"
                  >
                    {fieldErrors.message}
                  </p>
                )}
              </div>

              {status && (
                <div
                  role={status.type === 'error' ? 'alert' : 'status'}
                  aria-live="polite"
                  className={`flex items-start gap-3 rounded-xl border p-4 text-sm ${
                    status.type === 'success'
                      ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-800 dark:text-emerald-200'
                      : 'border-rose-500/35 bg-rose-500/10 text-rose-800 dark:text-rose-200'
                  }`}
                >
                  {status.type === 'success' ? (
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400" />
                  )}
                  <div className="space-y-1">
                    <p className="leading-relaxed">{status.text}</p>
                    {status.ref && (
                      <p className="font-mono text-xs opacity-80">
                        Ref ID: {status.ref}
                      </p>
                    )}
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary w-full py-3.5 text-sm sm:w-auto sm:px-8"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
