import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Loader2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { site } from '../config/site';
import { sendContactMessage, validateContact } from '../services/contactService';
import { GithubIcon, LinkedinIcon, WhatsappIcon } from '../components/ui/BrandIcons';
import Reveal from '../components/ui/Reveal';
import './Contact.css';

const EMPTY = { name: '', email: '', subject: '', message: '' };

function Field({ id, label, error, as = 'input', ...props }) {
  const Tag = as;
  return (
    <div className={`field ${error ? 'field--error' : ''}`}>
      <label htmlFor={id} className="mono">{label}</label>
      <Tag id={id} name={id} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-err` : undefined} {...props} />
      {error && <span id={`${id}-err`} className="field__error" role="alert">{error}</span>}
    </div>
  );
}

export default function Contact() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [serverError, setServerError] = useState('');

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const found = validateContact(form);
    setErrors(found);
    if (Object.keys(found).length) return;

    setStatus('sending');
    setServerError('');
    try {
      await sendContactMessage(form);
      setStatus('success');
      setForm(EMPTY);
    } catch (err) {
      setStatus('error');
      setServerError(err.message || 'Something went wrong.');
    }
  };

  return (
    <section id="contact" className="section grid-bg">
      <div className="container contact">
        <Reveal className="contact__intro">
          <p className="mono contact__label"><span className="accent">//</span> 05_CONTACT</p>
          <h2 className="contact__title">
            Have an idea?<br />
            <span className="accent">Let's build</span><br />
            something.
          </h2>
          <p className="contact__text">
            Have a project, opportunity, or interesting idea? I'd love to hear about it. Open to full-stack
            engineering roles, freelance work, and collaborative software projects.
          </p>

          <ul className="contact__info">
            <li><Mail size={16} /><a href={`mailto:${site.email}`}>{site.email}</a></li>
            <li><Phone size={16} /><a href={site.phoneHref}>{site.phone}</a></li>
            <li><MapPin size={16} /><span>{site.location} · {site.timezone}</span></li>
          </ul>

          <div className="contact__social">
            <a href={site.social.github} target="_blank" rel="noopener noreferrer" className="btn btn--ghost">
              <GithubIcon size={16} /><span>GitHub</span>
            </a>
            <a href={site.social.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn--ghost">
              <LinkedinIcon size={16} /><span>LinkedIn</span>
            </a>
            <a href={site.social.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn--ghost">
              <WhatsappIcon size={16} /><span>WhatsApp</span>
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <form className="contact__form" onSubmit={onSubmit} noValidate>
            <div className="contact__row">
              <Field id="name" label="Your name" placeholder="John Doe" value={form.name} onChange={onChange} error={errors.name} autoComplete="name" />
              <Field id="email" label="Email address" type="email" placeholder="john@company.com" value={form.email} onChange={onChange} error={errors.email} autoComplete="email" />
            </div>
            <Field id="subject" label="Subject" placeholder="Project inquiry / Job opportunity" value={form.subject} onChange={onChange} error={errors.subject} />
            <Field id="message" as="textarea" rows={6} label="Message" placeholder="Tell me about your project, goals or idea..." value={form.message} onChange={onChange} error={errors.message} />

            <button type="submit" className="btn btn--primary contact__submit" disabled={status === 'sending'}>
              {status === 'sending' ? (
                <><span>Sending…</span><Loader2 size={16} className="spin" /></>
              ) : (
                <><span>Send message</span><Send size={16} className="btn__icon" /></>
              )}
            </button>

            <AnimatePresence>
              {status === 'success' && (
                <motion.p key="ok" className="contact__alert contact__alert--ok" role="status" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                  <CheckCircle2 size={18} /> Thank you! Your message has been sent — I'll get back to you soon.
                </motion.p>
              )}
              {status === 'error' && (
                <motion.p key="err" className="contact__alert contact__alert--err" role="alert" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                  <AlertCircle size={18} />
                  <span>
                    Message not sent: {serverError} You can email me directly at{' '}
                    <a href={`mailto:${site.email}`}>{site.email}</a>.
                  </span>
                </motion.p>
              )}
            </AnimatePresence>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
