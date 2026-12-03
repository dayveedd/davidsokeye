import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Copy, Check, Send, AlertCircle, Loader2, ExternalLink } from 'lucide-react';
import { developerProfile } from '../data/portfolioData';

interface BragContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BragContactModal: React.FC<BragContactModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successNotice, setSuccessNotice] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setErrorMsg(null);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const copyEmail = () => {
    navigator.clipboard.writeText(developerProfile.contactEmail);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setMessage('');
    setSubmitted(false);
    setErrorMsg(null);
    setSuccessNotice(null);
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    setIsSubmitting(true);
    setErrorMsg(null);

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${developerProfile.contactEmail}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          _subject: `New Portfolio Enquiry from ${name.trim()}`,
          _template: 'table',
          _captcha: 'false',
        }),
      });

      const data = await response.json();

      if (data.success === 'true' || response.ok) {
        setSubmitted(true);
        setSuccessNotice(
          `Your enquiry has been dispatched directly to ${developerProfile.contactEmail}.`
        );
      } else if (data.message && data.message.toLowerCase().includes('activation')) {
        setSubmitted(true);
        setSuccessNotice(
          `Enquiry received! FormSubmit sent a 1-time activation email to ${developerProfile.contactEmail}. Please confirm it once to unlock immediate inbox routing.`
        );
      } else {
        throw new Error(data.message || 'Transmission failed.');
      }
    } catch (err) {
      console.error('Contact form submission error:', err);
      setErrorMsg(
        'Unable to send via background API. You can send it directly through your mail app using the button below.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const mailtoHref = `mailto:${developerProfile.contactEmail}?subject=${encodeURIComponent(
    `Portfolio Enquiry from ${name || 'Prospective Partner'}`
  )}&body=${encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
  )}`;

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#121216]/75 backdrop-blur-md"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 15 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-lg bg-[#F6F4EF] border border-black/10 rounded-[24px] shadow-2xl z-10 flex flex-col my-auto overflow-hidden text-[#16161A]"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 bg-[#F6F4EF] border-b border-black/[0.08]">
            <div className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#5B1EE6]" />
              <span className="text-sm font-extrabold tracking-tight text-[#16161A]">
                Send Enquiry · David Sokeye
              </span>
            </div>

            <button
              onClick={onClose}
              aria-label="Close Contact Modal"
              className="w-9 h-9 rounded-full bg-white hover:bg-[#141418] hover:text-white border border-black/10 flex items-center justify-center text-[#5A5852] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Body */}
          <div className="p-6 sm:p-7 space-y-5">
            {submitted ? (
              <div className="p-4 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-600 flex items-center justify-center mx-auto">
                  <Check className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-extrabold text-[#16161A]">Enquiry Dispatched!</h3>
                <p className="text-xs sm:text-sm text-[#5A5852] leading-relaxed max-w-md mx-auto">
                  {successNotice || `Thank you! David Sokeye will follow up directly at ${email} within 24 hours.`}
                </p>

                <div className="p-3.5 rounded-xl bg-white border border-black/[0.08] text-left font-mono text-xs text-[#5A5852] space-y-1">
                  <div className="text-[#5B1EE6] font-bold">Transmission Summary:</div>
                  <div><strong className="text-[#16161A]">Recipient:</strong> {developerProfile.contactEmail}</div>
                  <div><strong className="text-[#16161A]">From:</strong> {name} ({email})</div>
                </div>

                <div className="pt-2 flex justify-center">
                  <button
                    onClick={handleReset}
                    className="h-11 px-6 rounded-xl bg-[#141418] hover:bg-[#5B1EE6] text-white font-mono text-xs uppercase font-bold transition-all shadow-md active:scale-95"
                  >
                    Return to Portfolio
                  </button>
                </div>
              </div>
            ) : (
              <>
                {/* Direct Mail Banner */}
                <div className="flex items-center justify-between p-3.5 rounded-xl bg-white border border-black/[0.08]">
                  <div className="min-w-0 pr-2">
                    <div className="text-[10px] font-mono uppercase text-[#7C7972] font-semibold">
                      Direct Email
                    </div>
                    <div className="text-sm font-mono font-bold text-[#16161A] mt-0.5 truncate">
                      {developerProfile.contactEmail}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="h-9 px-3 rounded-lg bg-[#F6F4EF] hover:bg-[#141418] hover:text-white border border-black/[0.08] text-xs font-mono font-semibold text-[#16161A] flex items-center gap-1.5 transition-colors flex-shrink-0"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                {errorMsg && (
                  <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-800 space-y-2">
                    <div className="flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0" />
                      <span>{errorMsg}</span>
                    </div>
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#5B1EE6] underline underline-offset-2"
                    >
                      <span>Open in Email App with prefilled details</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="contact-name" className="block font-mono text-[#5A5852] mb-1.5 uppercase tracking-wider text-[10px] font-semibold">
                      Your Name / Company *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Alex Vance (VP Engineering)"
                      disabled={isSubmitting}
                      className="w-full h-11 px-3.5 rounded-xl bg-white border border-black/10 focus:border-[#5B1EE6] text-sm text-[#16161A] placeholder:text-[#9C9990] outline-none transition-colors disabled:opacity-50"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block font-mono text-[#5A5852] mb-1.5 uppercase tracking-wider text-[10px] font-semibold">
                      Your Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@company.com"
                      disabled={isSubmitting}
                      className="w-full h-11 px-3.5 rounded-xl bg-white border border-black/10 focus:border-[#5B1EE6] text-sm text-[#16161A] placeholder:text-[#9C9990] outline-none transition-colors disabled:opacity-50"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block font-mono text-[#5A5852] mb-1.5 uppercase tracking-wider text-[10px] font-semibold">
                      Project Scope / Role Details *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Describe the mobile product, engineering role, or timeline..."
                      disabled={isSubmitting}
                      className="w-full p-3.5 rounded-xl bg-white border border-black/10 focus:border-[#5B1EE6] text-sm text-[#16161A] placeholder:text-[#9C9990] outline-none transition-colors resize-none disabled:opacity-50"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full h-12 rounded-xl bg-[#141418] hover:bg-[#5B1EE6] text-white font-mono font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all active:scale-[0.98] shadow-md disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Transmitting Enquiry...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Dispatch Message</span>
                      </>
                    )}
                  </button>
                </form>
              </>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
