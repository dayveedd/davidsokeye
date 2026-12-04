import React, { useState } from 'react';
import { ArrowUp, Check, Copy, FileDown, Github, Linkedin, Mail } from 'lucide-react';
import { developerProfile } from '../data/portfolioData';

interface StudioOutroProps {
  onOpenContact: () => void;
  onOpenResume: () => void;
}

export const StudioOutro: React.FC<StudioOutroProps> = ({ onOpenContact, onOpenResume }) => {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(developerProfile.contactEmail);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer
      id="contact"
      className="relative pt-16 pb-32 sm:pt-24 sm:pb-36 px-4 sm:px-8 lg:px-24 border-t border-black/[0.08] bg-[#EFECE5]/65"
    >
      <div className="max-w-[1140px] mx-auto w-full space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="font-sans font-extrabold text-[clamp(36px,6vw,76px)] leading-[0.98] tracking-[-0.04em] m-0">
              <span className="block text-[#8E8B84]">Ready to ship?</span>
              <span className="block text-[#16161A]">Let&apos;s build fast.</span>
            </h2>

            <p className="text-sm sm:text-base text-[#5A5852] max-w-[46ch] leading-relaxed">
              Available for mobile software engineering roles and high-impact cross-platform architecture contracts worldwide.
            </p>

            {/* Quick Copy Email Pill */}
            <div className="inline-flex items-center gap-3 bg-white border border-black/10 rounded-xl pl-4 pr-2 py-2 shadow-sm max-w-full">
              <span className="font-mono text-xs sm:text-sm font-semibold text-[#16161A] truncate">
                {developerProfile.contactEmail}
              </span>
              <button
                type="button"
                onClick={copyEmail}
                className="h-8 px-3 rounded-lg bg-[#F6F4EF] hover:bg-[#141418] hover:text-white text-[#16161A] font-mono text-[10px] font-bold uppercase tracking-wider inline-flex items-center gap-1.5 transition-all flex-shrink-0"
              >
                {copied ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
          </div>

          {/* Right Action Buttons */}
          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3">
            <button
              type="button"
              onClick={onOpenContact}
              className="h-12 px-6 rounded-xl bg-[#141418] hover:bg-[#5B1EE6] text-white font-mono text-xs font-bold uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-all shadow-md active:scale-95"
            >
              <Mail className="w-4 h-4" />
              <span>Send Direct Enquiry</span>
            </button>

            <button
              type="button"
              onClick={onOpenResume}
              className="h-11 px-5 rounded-xl bg-white hover:bg-[#5B1EE6] hover:text-white text-[#16161A] border border-black/10 font-mono text-xs font-bold uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-all shadow-sm active:scale-95"
            >
              <FileDown className="w-4 h-4" />
              <span>Download Resume (PDF)</span>
            </button>

            <div className="grid grid-cols-2 gap-3">
              <a
                href={developerProfile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="h-11 px-4 rounded-xl bg-white hover:bg-[#141418] hover:text-white text-[#16161A] border border-black/10 font-mono text-xs font-bold uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-all"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>

              <a
                href={developerProfile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="h-11 px-4 rounded-xl bg-white hover:bg-[#141418] hover:text-white text-[#16161A] border border-black/10 font-mono text-xs font-bold uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-all"
              >
                <Linkedin className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </div>

        {/* Colophon */}
        <div className="pt-6 border-t border-black/[0.08] flex flex-wrap items-center justify-between gap-4 font-mono text-xs text-[#6E6B64]">
          <div>
            <span className="font-bold text-[#16161A]">David Sokeye</span> · Mobile Software Engineer · WWDC26 Distinguished Winner
          </div>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-1.5 text-[#16161A] font-semibold hover:text-[#5B1EE6] transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
