import { site } from '../config/site';

/**
 * Sends the contact form.
 *
 * 1) EmailJS — used when VITE_EMAILJS_* variables are set (see .env.example).
 *    Uses the EmailJS REST API directly, so no extra npm package is needed.
 * 2) FormSubmit — fallback that works with no account. The very first
 *    message sends an activation email to the site owner's inbox; after
 *    clicking "Activate", all messages are delivered.
 */
const EMAILJS = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
};

const hasEmailJS = Boolean(EMAILJS.serviceId && EMAILJS.templateId && EMAILJS.publicKey);

export async function sendContactMessage({ name, email, subject, message }) {
  const res = hasEmailJS
    ? await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service_id: EMAILJS.serviceId,
          template_id: EMAILJS.templateId,
          user_id: EMAILJS.publicKey,
          template_params: { from_name: name, reply_to: email, subject, message },
        }),
      })
    : await fetch(`https://formsubmit.co/ajax/${site.email}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name,
          email,
          _subject: `Portfolio: ${subject}`,
          _replyto: email,
          _template: 'table',
          _captcha: 'false',
          message,
        }),
      });

  if (!res.ok) throw new Error(`The message service responded with ${res.status}.`);

  if (!hasEmailJS) {
    const data = await res.json().catch(() => ({}));
    if (String(data.success) !== 'true') {
      throw new Error(data.message || 'The message could not be delivered.');
    }
  }
}

export function validateContact({ name, email, subject, message }) {
  const errors = {};
  if (!name.trim()) errors.name = 'Please enter your name.';
  if (!email.trim()) errors.email = 'Please enter your email.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) errors.email = 'Please enter a valid email address.';
  if (!subject.trim()) errors.subject = 'Please add a subject.';
  if (!message.trim()) errors.message = 'Please write a message.';
  else if (message.trim().length < 10) errors.message = 'Message should be at least 10 characters.';
  return errors;
}
