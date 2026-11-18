import { site } from '../config/site';

/**
 * Sends the contact form. Uses the first service that is configured:
 *
 * 1) Web3Forms (recommended) — set VITE_WEB3FORMS_KEY. Get a free key at
 *    https://web3forms.com (enter your Gmail, the key arrives by email).
 *    No activation step, works on any domain (localhost, Vercel, ...).
 * 2) EmailJS — set the three VITE_EMAILJS_* variables.
 * 3) FormSubmit — fallback with no setup; the owner clicks "Activate" once.
 */
const env = import.meta.env;
// Accepts both spellings of the variable name
const WEB3FORMS_KEY = env.VITE_WEB3FORMS_KEY || env.VITE_WEB3FORM_KEY;
const EMAILJS = {
  serviceId: env.VITE_EMAILJS_SERVICE_ID,
  templateId: env.VITE_EMAILJS_TEMPLATE_ID,
  publicKey: env.VITE_EMAILJS_PUBLIC_KEY,
};
const hasEmailJS = Boolean(EMAILJS.serviceId && EMAILJS.templateId && EMAILJS.publicKey);

const postJSON = (url, body) =>
  fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(body),
  });

export async function sendContactMessage({ name, email, subject, message }) {
  let res;

  if (WEB3FORMS_KEY) {
    res = await postJSON('https://api.web3forms.com/submit', {
      access_key: WEB3FORMS_KEY,
      from_name: 'Hamse Portfolio',
      subject: `Portfolio: ${subject}`,
      name,
      email,
      replyto: email,
      message,
    });
  } else if (hasEmailJS) {
    res = await postJSON('https://api.emailjs.com/api/v1.0/email/send', {
      service_id: EMAILJS.serviceId,
      template_id: EMAILJS.templateId,
      user_id: EMAILJS.publicKey,
      template_params: { from_name: name, reply_to: email, subject, message },
    });
  } else {
    res = await postJSON(`https://formsubmit.co/ajax/${site.email}`, {
      name,
      email,
      _subject: `Portfolio: ${subject}`,
      _replyto: email,
      _template: 'table',
      _captcha: 'false',
      message,
    });
  }

  if (!res.ok) throw new Error(`The message service responded with ${res.status}.`);

  // Web3Forms and FormSubmit report success in the JSON body
  if (!hasEmailJS || WEB3FORMS_KEY) {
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
