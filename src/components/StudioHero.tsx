import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, FileDown, Sparkles } from 'lucide-react';
import { Project } from '../types/portfolio';

interface StudioHeroProps {
  featuredCards: Project[];
  onSelectProject: (project: Project) => void;
  onOpenContact: () => void;
  onOpenResume: () => void;
}

const HANG_CONFIG = [
  { rotate: -3.8, dropClass: 'md:mt-0', cordHeight: 42, subtitle: 'Events & QR Ticketing' },
  { rotate: 2.2, dropClass: 'md:mt-8', cordHeight: 62, subtitle: 'Campus Course Notes' },
  { rotate: -2.0, dropClass: 'md:mt-7', cordHeight: 60, subtitle: 'Expo Property Ops' },
  { rotate: 3.4, dropClass: 'md:mt-1', cordHeight: 44, subtitle: 'AP2 · PayPal Escrow' },
];

export const StudioHero: React.FC<StudioHeroProps> = ({
  featuredCards,
  onSelectProject,
  onOpenContact,
  onOpenResume,
}) => {
  const hangingProjects = featuredCards.slice(0, 4);

  const scrollToWork = () => {
    document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      id="home"
      className="relative min-h-screen flex flex-col justify-between pt-24 pb-16 sm:pt-28 sm:pb-20 px-4 sm:px-8 lg:px-20 overflow-x-clip"
      style={{
        background:
          'linear-gradient(180deg, #FCFCFE 0%, #F7F6FB 56%, #ECEAF3 86%, #F6F4EF 100%)',
      }}
    >
      {/* Subtle porcelain ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 left-1/2 -translate-x-1/2 w-[780px] h-[360px] rounded-full blur-3xl opacity-45"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(149, 141, 198, 0.22) 0%, rgba(255,255,255,0) 70%)',
        }}
      />

      {/* Centered Editorial Copy (Airy Porcelain + Soft Lavender Vibe) */}
      <div className="relative z-10 max-w-[920px] mx-auto w-full text-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center"
        >
          {/* Minimal Studio Tag */}
          <div className="inline-flex flex-wrap items-center justify-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-[#958DC6]/25 shadow-[0_4px_18px_rgba(30,26,64,0.05)] mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#8D84C7]" />
            <span className="font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5B5868]">
              Mobile Software Engineer
            </span>
            <span className="text-[#C7C3DA]">·</span>
            <span className="font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.12em] text-[#7D73BC] inline-flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              WWDC26 Distinguished Winner
            </span>
          </div>

          {/* Centered Two-Tone Headline (Exact text, matching Image 1's charcoal + soft lavender harmony) */}
          <h1 className="font-sans font-bold text-[clamp(32px,5.6vw,68px)] leading-[1.03] tracking-[-0.038em] lowercase m-0">
            <span className="block text-[#141418]">david sokeye.</span>
            <span className="block text-[#958DC6] mt-0.5">
              native feel. cross-platform scale.
            </span>
          </h1>

          {/* Centered Bio */}
          <p className="mt-5 max-w-[58ch] mx-auto text-[clamp(14px,1.45vw,17px)] leading-[1.6] font-medium text-[#64626E]">
            <strong className="text-[#18181E] font-semibold">Mobile Software Engineer</strong>, WWDC26{' '}
            <strong className="text-[#18181E] font-semibold">Distinguished Winner</strong>. I build high-performance iOS and Android applications with offline-first architectures, autonomous AI integrations, and local-first cryptography—shipping cross-platform apps with zero performance compromises.
          </p>

          {/* Centered Clean Action Buttons */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={scrollToWork}
              className="h-11 px-6 rounded-full bg-[#141418] hover:bg-[#2A2838] text-white font-mono text-[11px] font-bold uppercase tracking-wider inline-flex items-center gap-2 transition-all hover:-translate-y-0.5 active:scale-95 shadow-[0_10px_28px_rgba(20,20,28,0.18)]"
            >
              <span>See What I Ship</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={onOpenResume}
              className="h-11 px-5 rounded-full bg-white hover:bg-[#F3F1FA] text-[#18181E] border border-[#18181E]/10 font-mono text-[11px] font-bold uppercase tracking-wider inline-flex items-center gap-2 transition-all hover:-translate-y-0.5 active:scale-95 shadow-[0_4px_16px_rgba(24,22,48,0.06)]"
            >
              <FileDown className="w-3.5 h-3.5 text-[#5B1EE6]" />
              <span>Download Resume</span>
            </button>

            <button
              type="button"
              onClick={onOpenContact}
              className="h-11 px-5 rounded-full bg-white/75 hover:bg-white text-[#18181E] border border-[#18181E]/10 font-mono text-[11px] font-bold uppercase tracking-wider inline-flex items-center gap-2 transition-all hover:-translate-y-0.5 active:scale-95 shadow-[0_4px_16px_rgba(24,22,48,0.05)]"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#867DC0]" />
            </button>
          </div>
        </motion.div>
      </div>

      {/* Hanging Gallery Wire + 4 Floating Studio Cards (Inspired by Reference Image 1) */}
      <div className="relative z-10 max-w-[1100px] mx-auto w-full mt-10 sm:mt-12">
        {/* Delicate Curved Catenary Wire + Pin Drops (Desktop/Tablet) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1100 96"
          preserveAspectRatio="none"
          className="hidden md:block absolute -top-2 left-0 w-full h-24 pointer-events-none overflow-visible"
        >
          {/* Main sagging wire */}
          <path
            d="M 16,14 Q 550,62 1084,14"
            fill="none"
            stroke="#C7C5D3"
            strokeWidth="1.4"
          />
          {/* 4 anchor clips + thin vertical hanging strings */}
          {[
            { cx: 140, cy: 25, len: 36 },
            { cx: 414, cy: 36, len: 52 },
            { cx: 686, cy: 36, len: 50 },
            { cx: 960, cy: 25, len: 38 },
          ].map((pin, idx) => (
            <g key={idx}>
              <line
                x1={pin.cx}
                y1={pin.cy}
                x2={pin.cx}
                y2={pin.cy + pin.len}
                stroke="#C3C1CF"
                strokeWidth="1.2"
              />
              <circle cx={pin.cx} cy={pin.cy} r="3.2" fill="#9E9BAE" />
              <circle cx={pin.cx} cy={pin.cy} r="1.4" fill="#FFFFFF" />
            </g>
          ))}
        </svg>

        {/* 4 Hanging Cards Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 lg:gap-7 items-start pt-2 md:pt-12">
          {hangingProjects.map((project, idx) => {
            const cfg = HANG_CONFIG[idx % HANG_CONFIG.length];
            const cardIdxLabel = `#0${idx + 1}`;

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 26, rotate: cfg.rotate }}
                animate={{
                  opacity: 1,
                  y: 0,
                  rotate: [cfg.rotate - 0.55, cfg.rotate + 0.55, cfg.rotate - 0.55],
                }}
                transition={{
                  opacity: { duration: 0.55, delay: 0.14 + idx * 0.08 },
                  y: { duration: 0.6, delay: 0.14 + idx * 0.08, ease: [0.16, 1, 0.3, 1] },
                  rotate: {
                    duration: 6 + idx * 0.8,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  },
                }}
                whileHover={{
                  rotate: 0,
                  y: -12,
                  scale: 1.04,
                  zIndex: 30,
                  transition: { type: 'spring', stiffness: 320, damping: 22 },
                }}
                style={{ transformOrigin: 'top center' }}
                className={`relative ${cfg.dropClass}`}
              >
                {/* Metal Lanyard Clip at Top Center */}
                <div
                  aria-hidden="true"
                  className="hidden md:flex absolute -top-2.5 left-1/2 -translate-x-1/2 z-20 w-6 h-3.5 rounded-t-md rounded-b-sm bg-gradient-to-b from-[#EAE8F2] to-[#C8C6D6] border border-black/15 shadow-sm items-center justify-center"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#8B889C]" />
                </div>

                <article
                  onClick={() => onSelectProject(project)}
                  className="group relative bg-white rounded-[18px] sm:rounded-[20px] p-3 sm:p-3.5 cursor-pointer overflow-hidden border border-black/[0.06] shadow-[0_24px_48px_-18px_rgba(28,25,58,0.16)] hover:shadow-[0_32px_64px_-16px_rgba(28,25,58,0.26)] transition-shadow"
                >
                  {/* Hover Shimmer Gloss Sweep */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-[140%] group-hover:translate-x-[160%] transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/60 to-transparent skew-x-[-20deg] z-20"
                  />

                  {/* Micro Top Meta Row */}
                  <div className="flex items-center justify-between font-mono text-[8px] sm:text-[9px] uppercase tracking-wider text-[#9E9CAA] mb-2">
                    <span className="truncate">SHIPPED · STUDIO</span>
                    <span className="font-semibold text-[#7E7B8F]">{cardIdxLabel}</span>
                  </div>

                  {/* Tinted App Artwork Window */}
                  <div
                    className="relative aspect-[4/3.7] w-full rounded-[12px] overflow-hidden mb-3 border border-black/[0.05]"
                    style={{
                      background: `linear-gradient(145deg, ${project.cardTheme.bg} 0%, ${project.cardTheme.bgEnd} 100%)`,
                    }}
                  >
                    {project.images[0] && (
                      <img
                        src={project.images[0]}
                        alt={project.title}
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                    )}
                  </div>

                  {/* Card Title & Role */}
                  <div className="px-0.5">
                    <h2 className="font-sans font-bold text-sm sm:text-[15px] text-[#141418] leading-tight truncate">
                      {project.title}
                    </h2>
                    <p className="text-[11px] sm:text-xs text-[#7C7988] mt-0.5 truncate">
                      {cfg.subtitle}
                    </p>
                  </div>

                  {/* Bottom Micro Action Row (VIEW PROJECT + Dark Circle Arrow) */}
                  <div className="mt-3 pt-2.5 border-t border-black/[0.06] flex items-center justify-between px-0.5">
                    <span className="font-mono text-[8px] sm:text-[9px] font-bold uppercase tracking-wider text-[#7A7787] group-hover:text-[#141418] transition-colors">
                      View Build
                    </span>
                    <span className="w-6 h-6 rounded-full bg-[#141418] group-hover:bg-[#5B1EE6] text-white flex items-center justify-center transition-colors">
                      <ArrowUpRight className="w-3 h-3" />
                    </span>
                  </div>
                </article>
              </motion.div>
            );
          })}
        </div>

        {/* Minimal Gallery Footer Captions (Mirrors Reference Image 1) */}
        <div className="mt-8 sm:mt-10 flex flex-wrap items-center justify-between gap-2 font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.14em] text-[#9A97A8]">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            5 LIVE STORE APPS · SWIFT · FLUTTER · EXPO · AP2
          </span>
          <span className="hidden sm:inline">HOVER TO SHIMMER · CLICK TO INSPECT</span>
        </div>
      </div>
    </header>
  );
};
