import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, Github, Linkedin, Mail, MapPin, Phone, Send } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { fadeUp } from '../lib/animations';

export function Contact() {
  const { contacts } = PORTFOLIO_DATA;
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [statusMessage, setStatusMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isErrorStatus, setIsErrorStatus] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contacts.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setStatusMessage(`Email: ${contacts.email}`);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (formState.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (formState.subject.trim().length < 3) {
      nextErrors.subject = 'Please add a short subject.';
    }
    if (formState.message.trim().length < 10) {
      nextErrors.message = 'Please write a message of at least 10 characters.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatusMessage('');
      return;
    }

    setIsSubmitting(true);
    setStatusMessage('');
    setIsErrorStatus(false);

    try {

      const endpoint =
        import.meta.env.VITE_FORMSPREE_ENDPOINT || 'https://formspree.io';

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formState.name.trim(),
          email: formState.email.trim(),
          subject: formState.subject.trim(),
          message: formState.message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to send message.');
      }

      setStatusMessage('Message sent! Thanks for reaching out — I will get back to you soon.');
      setFormState({ name: '', email: '', subject: '', message: '' });
    } catch {
      setIsErrorStatus(true);
      setStatusMessage(
        `Something went wrong. Please email me directly at ${contacts.email}.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-heading" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          className="mb-12"
        >
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-violet-400">
            07 / Contact
          </p>
          <h2 id="contact-heading" className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
            Let&apos;s work together.
          </h2>
          <p className="mt-3 max-w-xl text-sm text-[var(--text-muted)] sm:text-base">
            Open to backend engineering, Python full-stack, and applied AI collaborations.
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Direct Channels + Copy Email Toast */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="glass-panel flex min-w-0 flex-col justify-between rounded-3xl p-6 sm:p-8"
          >
            <div>
              <h3 className="font-display text-xl font-bold">Direct Channels</h3>
              <p className="mt-2 text-sm text-[var(--text-muted)]">
                Copy my email in one click or connect via LinkedIn and GitHub.
              </p>

              <div className="mt-6 space-y-4 text-sm">
                <div className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--border)] bg-[var(--bg)]/60 p-3.5">
                  <div className="flex min-w-0 items-center gap-3">
                    <Mail className="h-4 w-4 shrink-0 text-violet-400" />
                    <a
                      href={`mailto:${contacts.email}`}
                      className="truncate font-medium hover:text-violet-400"
                    >
                      {contacts.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-violet-500/35 bg-violet-500/15 px-3 py-1.5 font-mono text-xs font-semibold text-violet-300 transition hover:bg-violet-500 hover:text-white"
                  >
                    {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                <div className="flex items-center gap-3 px-1 text-[var(--text-muted)]">
                  <Phone className="h-4 w-4 text-violet-400" />
                  <a href={`tel:${contacts.phone.replace(/\s+/g, '')}`} className="hover:text-[var(--text)]">
                    {contacts.phone}
                  </a>
                </div>

                <div className="flex items-center gap-3 px-1 text-[var(--text-muted)]">
                  <MapPin className="h-4 w-4 text-violet-400" />
                  <span>{contacts.location}</span>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={contacts.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] px-4 py-2.5 text-xs font-semibold transition hover:border-violet-400"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
              </a>
              <a
                href={contacts.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] px-4 py-2.5 text-xs font-semibold transition hover:border-violet-400"
              >
                <Linkedin className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
            </div>
          </motion.div>

          {/* Validated Contact Form (Formspree AJAX submission) */}
          <motion.form
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            onSubmit={handleSubmit}
            noValidate
            className="glass-panel min-w-0 rounded-3xl p-6 sm:p-8"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="mb-1.5 block text-xs font-semibold">
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  aria-invalid={Boolean(errors.name)}
                  placeholder="Jane Doe"
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)]/70 px-3.5 py-2.5 text-sm outline-none transition focus:border-violet-400"
                />
                {errors.name && (
                  <p className="mt-1 text-xs text-red-400" role="alert">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-email" className="mb-1.5 block text-xs font-semibold">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  aria-invalid={Boolean(errors.email)}
                  placeholder="jane@example.com"
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)]/70 px-3.5 py-2.5 text-sm outline-none transition focus:border-violet-400"
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-red-400" role="alert">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-4">
              <label htmlFor="contact-subject" className="mb-1.5 block text-xs font-semibold">
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                value={formState.subject}
                onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                aria-invalid={Boolean(errors.subject)}
                placeholder="Backend Developer Opportunity"
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)]/70 px-3.5 py-2.5 text-sm outline-none transition focus:border-violet-400"
              />
              {errors.subject && (
                <p className="mt-1 text-xs text-red-400" role="alert">
                  {errors.subject}
                </p>
              )}
            </div>

            <div className="mt-4">
              <label htmlFor="contact-message" className="mb-1.5 block text-xs font-semibold">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={formState.message}
                onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                aria-invalid={Boolean(errors.message)}
                placeholder="Tell me about your team or project..."
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)]/70 px-3.5 py-2.5 text-sm outline-none transition focus:border-violet-400"
              />
              {errors.message && (
                <p className="mt-1 text-xs text-red-400" role="alert">
                  {errors.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 px-5 py-3 text-sm font-semibold text-white shadow-violet transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Send className="h-4 w-4" />
              <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
            </button>

            {statusMessage && (
              <p
                className={`mt-3 text-xs ${isErrorStatus ? 'text-red-400' : 'text-emerald-400'
                  }`}
                role="status"
              >
                {statusMessage}
              </p>
            )}
          </motion.form>
        </div>
      </div>

      {/* Copy toast */}
      <AnimatePresence>
        {copied && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            role="status"
            className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full border border-emerald-400/40 bg-[#0d1422] px-4 py-2 font-mono text-xs text-emerald-300 shadow-glass"
          >
            Email copied to clipboard
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
