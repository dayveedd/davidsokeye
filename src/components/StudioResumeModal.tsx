import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, ExternalLink, FileText, Sparkles, Smartphone, Layers } from 'lucide-react';

interface StudioResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface ResumeTrack {
  id: 'flutter' | 'ios';
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  filePath: string;
  downloadName: string;
  accent: string;
  icon: 'flutter' | 'ios';
}

const RESUME_TRACKS: ResumeTrack[] = [
  {
    id: 'flutter',
    badge: 'Cross-Platform · Flutter',
    title: 'Mobile Software Engineer',
    subtitle: 'Flutter · Dart · Native iOS (Swift / SwiftUI)',
    description:
      'Tailored for cross-platform mobile roles—highlighting Flutter/Dart architecture, TransPay, GADA, Android HCE tap-to-pay, BLoC, and pub.dev SDK authorship.',
    highlights: ['Flutter & Dart (120 FPS)', 'BLoC & Offline-First', 'Android HCE & Payments', 'pub.dev SDK'],
    filePath: '/resume/David_Sokeye_Flutter_Mobile_Resume.pdf',
    downloadName: 'David_Sokeye_Flutter_Mobile_Resume.pdf',
    accent: '#5B1EE6',
    icon: 'flutter',
  },
  {
    id: 'ios',
    badge: 'Native Apple · iOS',
    title: 'iOS & Mobile Software Engineer',
    subtitle: 'Swift · SwiftUI · UIKit · Flutter',
    description:
      'Tailored for native iOS roles—highlighting WWDC26 Distinguished Winner distinction, SwiftUI, CoreML/VisionKit OCR, CoreLocation sensor fusion, Metal shaders, and StoreKit 2.',
    highlights: ['Swift · SwiftUI · UIKit', 'CoreML & VisionKit', 'Metal Shaders & StoreKit 2', 'Liquid Glass Bridging'],
    filePath: '/resume/David_Sokeye_iOS_Mobile_Resume.pdf',
    downloadName: 'David_Sokeye_iOS_Mobile_Resume.pdf',
    accent: '#1D57E8',
    icon: 'ios',
  },
];

export const StudioResumeModal: React.FC<StudioResumeModalProps> = ({ isOpen, onClose }) => {
  const [selectedId, setSelectedId] = useState<'flutter' | 'ios'>('flutter');
  const [showPreview, setShowPreview] = useState<boolean>(false);

  useEffect(() => {
    if (!isOpen) return;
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

  if (!isOpen) return null;

  const activeTrack = RESUME_TRACKS.find((t) => t.id === selectedId) || RESUME_TRACKS[0];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#121216]/75 backdrop-blur-md"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 16 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-3xl max-h-[92vh] bg-[#F6F4EF] border border-black/10 rounded-[24px] shadow-2xl z-10 flex flex-col my-auto overflow-hidden text-[#16161A]"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-5 sm:px-7 py-4 bg-[#F6F4EF] border-b border-black/[0.08]">
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-xl bg-[#141418] text-white flex items-center justify-center">
                <FileText className="w-4 h-4" />
              </span>
              <div>
                <div className="text-sm font-extrabold tracking-tight text-[#16161A]">
                  Download Resume · David Sokeye
                </div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#7A7770]">
                  Choose the tailored 1-page PDF for your role
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close Resume Modal"
              className="w-9 h-9 rounded-full bg-white hover:bg-[#141418] hover:text-white border border-black/10 flex items-center justify-center text-[#5A5852] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Body */}
          <div className="p-5 sm:p-7 overflow-y-auto space-y-5">
            {/* Two Tailored Resume Track Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {RESUME_TRACKS.map((track) => {
                const isSelected = selectedId === track.id;
                return (
                  <div
                    key={track.id}
                    onClick={() => setSelectedId(track.id)}
                    className={`group relative rounded-[20px] p-5 bg-white border cursor-pointer transition-all flex flex-col justify-between ${
                      isSelected
                        ? 'border-[#141418] shadow-[0_16px_40px_-16px_rgba(20,20,24,0.22)] ring-1 ring-[#141418]'
                        : 'border-black/[0.08] hover:border-black/25 shadow-sm'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span
                          className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full font-mono text-[10px] font-bold uppercase tracking-wider text-white"
                          style={{ backgroundColor: track.accent }}
                        >
                          {track.icon === 'flutter' ? (
                            <Layers className="w-3 h-3" />
                          ) : (
                            <Smartphone className="w-3 h-3" />
                          )}
                          {track.badge}
                        </span>
                        <span className="font-mono text-[10px] uppercase text-[#8E8B84]">
                          PDF · 1 Page
                        </span>
                      </div>

                      <h3 className="font-sans font-extrabold text-base text-[#16161A] leading-snug">
                        {track.title}
                      </h3>
                      <p className="font-mono text-[11px] font-semibold mt-0.5" style={{ color: track.accent }}>
                        {track.subtitle}
                      </p>

                      <p className="mt-2.5 text-xs text-[#5A5852] leading-relaxed">
                        {track.description}
                      </p>

                      <div className="mt-3.5 flex flex-wrap gap-1.5">
                        {track.highlights.map((chip) => (
                          <span
                            key={chip}
                            className="px-2 py-0.5 rounded-full bg-[#F6F4EF] border border-black/[0.06] font-mono text-[10px] text-[#3A3935]"
                          >
                            {chip}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Direct Download + Open Actions */}
                    <div
                      className="mt-5 pt-3.5 border-t border-black/[0.07] flex items-center gap-2"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <a
                        href={track.filePath}
                        download={track.downloadName}
                        className="flex-1 h-10 px-3.5 rounded-xl bg-[#141418] hover:bg-[#5B1EE6] text-white font-mono text-[11px] font-bold uppercase tracking-wider inline-flex items-center justify-center gap-1.5 transition-all active:scale-95 shadow-sm"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Download PDF</span>
                      </a>
                      <a
                        href={track.filePath}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${track.badge} resume in new tab`}
                        className="h-10 w-10 rounded-xl bg-[#F6F4EF] hover:bg-[#141418] hover:text-white border border-black/[0.08] text-[#16161A] inline-flex items-center justify-center transition-colors flex-shrink-0"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Inline Quick PDF Preview Toggle */}
            <div className="rounded-2xl bg-white border border-black/[0.08] overflow-hidden">
              <div className="px-4 py-3 flex items-center justify-between gap-3 bg-[#EFECE5]/60 border-b border-black/[0.06]">
                <div className="flex items-center gap-2 font-mono text-[11px] text-[#4A4843]">
                  <Sparkles className="w-3.5 h-3.5 text-[#5B1EE6]" />
                  <span>
                    Selected: <strong className="text-[#16161A]">{activeTrack.badge}</strong>
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setShowPreview((prev) => !prev)}
                  className="px-3 py-1.5 rounded-lg bg-white hover:bg-[#141418] hover:text-white border border-black/10 font-mono text-[10px] font-bold uppercase tracking-wider text-[#16161A] transition-colors"
                >
                  {showPreview ? 'Hide Inline Preview' : 'Preview PDF Here'}
                </button>
              </div>

              {showPreview && (
                <div className="w-full h-[520px] bg-[#E5E2DC]">
                  <iframe
                    key={activeTrack.filePath}
                    src={`${activeTrack.filePath}#toolbar=0&view=FitH`}
                    title={`${activeTrack.title} Resume Preview`}
                    className="w-full h-full border-0"
                  />
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
