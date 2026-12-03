import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ExternalLink,
  Github,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Layers,
  Smartphone,
  Terminal,
} from 'lucide-react';
import { Project } from '../types/portfolio';

interface BragProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const BragProjectModal: React.FC<BragProjectModalProps> = ({ project, onClose }) => {
  const [selectedImgIdx, setSelectedImgIdx] = useState<number>(0);
  const [brokenImages, setBrokenImages] = useState<Record<number, boolean>>({});

  useEffect(() => {
    setSelectedImgIdx(0);
    setBrokenImages({});
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [project]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!project) return null;

  const hasImages = project.images && project.images.length > 0;
  const activeBroken = brokenImages[selectedImgIdx];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 md:p-10 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#121216]/75 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 20 }}
          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-4xl max-h-[92vh] bg-[#F6F4EF] border border-black/10 rounded-[24px] shadow-2xl overflow-y-auto z-10 flex flex-col my-auto text-[#16161A]"
        >
          {/* Header Bar tinted gently with project theme */}
          <div className="sticky top-0 z-20 flex items-center justify-between px-5 sm:px-7 py-4 bg-[#F6F4EF]/95 backdrop-blur-xl border-b border-black/[0.08]">
            <div className="flex items-center gap-3 min-w-0">
              <span
                className="font-mono text-xs px-2.5 py-1 rounded-full text-white font-bold flex-shrink-0"
                style={{ backgroundColor: project.cardTheme.bg }}
              >
                ({project.number})
              </span>
              <span className="text-base sm:text-lg font-extrabold tracking-tight truncate">
                {project.title}
              </span>
            </div>

            <button
              onClick={onClose}
              aria-label="Close Project Modal"
              className="w-9 h-9 rounded-full bg-white hover:bg-[#141418] hover:text-white border border-black/10 flex items-center justify-center text-[#5A5852] transition-colors flex-shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Media / Screenshots Gallery with App Theme Blended Backdrop */}
          {hasImages && !project.hasNoUi && (
            <div
              className="relative w-full border-b border-black/[0.08]"
              style={{
                background: `linear-gradient(145deg, ${project.cardTheme.bg} 0%, ${project.cardTheme.bgEnd} 100%)`,
              }}
            >
              <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full max-h-[470px] flex items-center justify-center overflow-hidden p-4">
                {activeBroken ? (
                  <div className="flex flex-col items-center justify-center text-center text-white/85 p-8 rounded-2xl bg-black/25 border border-white/15 max-w-md">
                    <Smartphone className="w-8 h-8 mb-3 opacity-80" />
                    <div className="font-bold text-base">{project.title} Preview {selectedImgIdx + 1}</div>
                    <p className="text-xs text-white/70 mt-1">
                      Screenshot asset awaiting upload in <code className="font-mono">public{project.images[selectedImgIdx]}</code>
                    </p>
                  </div>
                ) : (
                  <img
                    src={project.images[selectedImgIdx]}
                    alt={`${project.title} screenshot ${selectedImgIdx + 1}`}
                    onError={() =>
                      setBrokenImages((prev) => ({ ...prev, [selectedImgIdx]: true }))
                    }
                    className="w-full h-full object-contain rounded-xl drop-shadow-[0_18px_36px_rgba(0,0,0,0.35)]"
                  />
                )}

                {project.images.length > 1 && (
                  <>
                    <button
                      onClick={() =>
                        setSelectedImgIdx((prev) =>
                          prev > 0 ? prev - 1 : project.images.length - 1
                        )
                      }
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 hover:bg-black text-white flex items-center justify-center border border-white/20 transition-all"
                      aria-label="Previous screenshot"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() =>
                        setSelectedImgIdx((prev) =>
                          prev < project.images.length - 1 ? prev + 1 : 0
                        )
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 hover:bg-black text-white flex items-center justify-center border border-white/20 transition-all"
                      aria-label="Next screenshot"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>

              {/* Thumbnails Strip */}
              {project.images.length > 1 && (
                <div className="flex items-center gap-2 p-3 bg-black/25 backdrop-blur-md border-t border-white/15 overflow-x-auto no-scrollbar">
                  {project.images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImgIdx(idx)}
                      className={`relative flex-none w-16 h-11 rounded-lg overflow-hidden border transition-all ${
                        selectedImgIdx === idx
                          ? 'border-white ring-2 ring-white/40 scale-105'
                          : 'border-white/20 opacity-65 hover:opacity-100'
                      }`}
                    >
                      {brokenImages[idx] ? (
                        <div className="w-full h-full bg-black/40 flex items-center justify-center font-mono text-[10px] text-white/80">
                          0{idx + 1}
                        </div>
                      ) : (
                        <img
                          src={img}
                          alt=""
                          onError={() =>
                            setBrokenImages((prev) => ({ ...prev, [idx]: true }))
                          }
                          className="w-full h-full object-cover object-top"
                        />
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Special Visual for AuraOps */}
          {project.hasNoUi && (
            <div
              className="p-6 sm:p-8 border-b border-black/[0.08] font-mono text-xs space-y-4 text-white"
              style={{
                background: `linear-gradient(145deg, ${project.cardTheme.bg} 0%, ${project.cardTheme.bgEnd} 100%)`,
              }}
            >
              <div className="flex items-center justify-between pb-3 border-b border-white/15">
                <span className="font-bold uppercase tracking-wider text-sm flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-emerald-300" />
                  Headless Slack Agent Architecture
                </span>
                <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-emerald-400/15 text-emerald-300 border border-emerald-400/30">
                  Zero UI Required
                </span>
              </div>

              <div className="space-y-2.5">
                <div className="p-3.5 rounded-xl bg-black/35 border border-white/10">
                  <span className="text-emerald-300 font-bold">Slack Channel:</span> &quot;Hey @AuraOps, book the client sync on Google Calendar and process the milestone payment via Paystack&quot;
                </div>
                <div className="p-3.5 rounded-xl bg-white/10 border border-white/20">
                  <span className="text-white font-bold">AuraOps Agent Pipeline:</span>
                  <div className="mt-1.5 space-y-1 text-white/85 text-[11px]">
                    <div>1. Generated Auth0 HITL (Human-In-The-Loop) verification link</div>
                    <div>2. Auth0 authorization token confirmed &amp; signature verified</div>
                    <div>3. Paystack charge API executed with idempotency key</div>
                    <div>4. Supabase transaction audit record written to PostgreSQL</div>
                    <div>5. Google Calendar event dispatched with automated invites</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Modal Details Body */}
          <div className="p-5 sm:p-8 space-y-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#16161A]">
                {project.displayHeadline}
              </h2>
              <p
                className="text-sm font-semibold mt-1.5"
                style={{ color: project.cardTheme.bg }}
              >
                {project.tagline}
              </p>
              <p className="text-[#5A5852] text-sm mt-3 leading-relaxed">
                <strong className="text-[#16161A]">Context:</strong> {project.context}.{' '}
                <strong className="text-[#16161A]">Key Highlight:</strong> {project.highlight}.
              </p>
            </div>

            {/* Metrics */}
            {project.metrics && project.metrics.length > 0 && (
              <div className="grid grid-cols-3 gap-3 p-4 rounded-2xl bg-white border border-black/[0.08] font-mono text-center shadow-sm">
                {project.metrics.map((metric, idx) => (
                  <div key={idx} className="flex flex-col">
                    <span className="text-[#7C7972] text-[10px] sm:text-xs uppercase">
                      {metric.label}
                    </span>
                    <span
                      className="text-base sm:text-lg font-bold mt-0.5"
                      style={{ color: project.cardTheme.bg }}
                    >
                      {metric.value}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {/* Engineering Architecture */}
            <div>
              <h3 className="text-xs font-mono uppercase tracking-wider text-[#16161A] font-bold mb-3 flex items-center gap-2">
                <Layers className="w-4 h-4" style={{ color: project.cardTheme.bg }} />
                Engineering Architecture &amp; Implementation
              </h3>
              <ul className="space-y-2.5 text-xs sm:text-sm text-[#4A4843]">
                {project.architectureDetails.map((detail, dIdx) => (
                  <li
                    key={dIdx}
                    className="flex items-start gap-2.5 bg-white p-3.5 rounded-xl border border-black/[0.07] leading-relaxed"
                  >
                    <CheckCircle2
                      className="w-4 h-4 mt-0.5 flex-shrink-0"
                      style={{ color: project.cardTheme.bg }}
                    />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Stack */}
            <div>
              <h3 className="text-xs font-mono uppercase tracking-wider text-[#7C7972] font-semibold mb-2.5">
                Technologies &amp; Stack
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-full bg-white border border-black/[0.09] text-xs font-mono text-[#16161A] font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Links Bar */}
            <div className="pt-4 border-t border-black/[0.08] flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5">
                {project.appStoreUrl && (
                  <a
                    href={project.appStoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ backgroundColor: project.cardTheme.bg }}
                    className="h-11 px-4 rounded-xl text-white text-xs font-mono font-bold uppercase tracking-wider inline-flex items-center gap-2 transition-all hover:opacity-90 shadow-sm"
                  >
                    <span> App Store</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
                {project.playStoreUrl && (
                  <a
                    href={project.playStoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-11 px-4 rounded-xl bg-[#141418] hover:bg-[#2A2A32] text-white text-xs font-mono font-bold uppercase tracking-wider inline-flex items-center gap-2 transition-all shadow-sm"
                  >
                    <Smartphone className="w-3.5 h-3.5" />
                    <span>Google Play</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ backgroundColor: project.cardTheme.bg }}
                    className="h-11 px-4 rounded-xl text-white text-xs font-mono font-bold uppercase tracking-wider inline-flex items-center gap-2 transition-all hover:opacity-90 shadow-sm"
                  >
                    <span>View Live / Package</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-11 px-4 rounded-xl bg-white hover:bg-[#141418] hover:text-white border border-black/10 text-[#16161A] text-xs font-mono font-bold uppercase tracking-wider inline-flex items-center gap-2 transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    <span>Repository</span>
                  </a>
                )}
              </div>

              <button
                onClick={onClose}
                className="h-11 px-4 rounded-xl bg-[#EFECE5] hover:bg-[#141418] hover:text-white text-[#5A5852] text-xs font-mono font-semibold uppercase tracking-wider transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
