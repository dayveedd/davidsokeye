import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ExternalLink, Star, Terminal, Smartphone } from 'lucide-react';
import { Project } from '../types/portfolio';

interface TrustedAppsSectionProps {
  projects: Project[];
  onSelectProject: (project: Project) => void;
}

const CARD_ANGLES = [-3.5, 1.4, -2.2, 3.1, -1.6, 2.5, -2.8, 1.8, -2.0, 2.6];
const CARD_OFFSETS = [12, -8, 16, -4, 14, -10, 8, -6, 12, -8];

const AppMiniThumb: React.FC<{ project: Project }> = ({ project }) => {
  const [imgErr, setImgErr] = useState(false);

  if (project.hasNoUi || !project.images[0] || imgErr) {
    return (
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-xs flex-shrink-0 shadow-sm border border-white/20"
        style={{ backgroundColor: project.cardTheme.bg }}
      >
        {project.hasNoUi ? (
          <Terminal className="w-4 h-4" />
        ) : (
          project.title.slice(0, 2).toUpperCase()
        )}
      </div>
    );
  }

  return (
    <div
      className="w-10 h-10 rounded-xl overflow-hidden flex-shrink-0 border shadow-sm"
      style={{ borderColor: `${project.cardTheme.bg}40` }}
    >
      <img
        src={project.images[0]}
        alt={project.title}
        onError={() => setImgErr(true)}
        className="w-full h-full object-cover object-top"
        loading="lazy"
      />
    </div>
  );
};

export const TrustedAppsSection: React.FC<TrustedAppsSectionProps> = ({
  projects,
  onSelectProject,
}) => {
  const scrollerRef = useRef<HTMLDivElement | null>(null);

  const scrollByAmount = (dir: -1 | 1) => {
    if (!scrollerRef.current) return;
    scrollerRef.current.scrollBy({
      left: dir * 340,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="apps"
      className="relative py-20 sm:py-28 overflow-x-clip"
    >
      {/* Heading Row (Mirrors Brand Appart Frame 00:08 "Trusted by / +40 founders") */}
      <div className="max-w-[1140px] mx-auto px-4 sm:px-8 lg:px-24 mb-10 sm:mb-14 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="font-sans font-extrabold text-[clamp(34px,5.2vw,64px)] leading-[1.02] tracking-[-0.035em] m-0">
            <span className="block text-[#8E8B84]">Trusted &amp; live</span>
            <span className="block text-[#16161A]">+{projects.length} shipped apps</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#5A5852] max-w-[44ch]">
            From App Store &amp; Play Store consumer launches to pure-Dart packages and autonomous Slack agents—hover or swipe any card to inspect.
          </p>
        </motion.div>

        {/* Scroll Controls */}
        <div className="flex items-center gap-2 self-start sm:self-end">
          <button
            type="button"
            onClick={() => scrollByAmount(-1)}
            aria-label="Scroll apps left"
            className="w-11 h-11 rounded-full bg-white hover:bg-[#141418] hover:text-white text-[#16161A] border border-black/10 flex items-center justify-center transition-all shadow-sm active:scale-95"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollByAmount(1)}
            aria-label="Scroll apps right"
            className="w-11 h-11 rounded-full bg-[#141418] hover:bg-[#5B1EE6] text-white border border-black/10 flex items-center justify-center transition-all shadow-sm active:scale-95"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Fanned & Tilted Horizontal Showcase Deck */}
      <div
        ref={scrollerRef}
        className="no-scrollbar flex items-stretch gap-5 sm:gap-6 overflow-x-auto px-4 sm:px-8 lg:px-24 pt-8 pb-14 snap-x snap-mandatory scroll-smooth"
      >
        {projects.map((project, idx) => {
          const angle = CARD_ANGLES[idx % CARD_ANGLES.length];
          const yOffset = CARD_OFFSETS[idx % CARD_OFFSETS.length];
          const isDarkCard = project.cardTheme.trustedText === 'light';
          const primaryStoreUrl = project.appStoreUrl || project.playStoreUrl || project.liveUrl || project.githubUrl;

          return (
            <motion.article
              key={project.id}
              onClick={() => onSelectProject(project)}
              initial={{ opacity: 0, y: 30, rotate: angle }}
              whileInView={{ opacity: 1, y: yOffset, rotate: angle }}
              whileHover={{
                rotate: 0,
                y: yOffset - 16,
                scale: 1.03,
                zIndex: 30,
                transition: { type: 'spring', stiffness: 320, damping: 24 },
              }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: Math.min(idx * 0.05, 0.3) }}
              style={{
                backgroundColor: project.cardTheme.trustedBg,
              }}
              className={`snap-center flex-none w-[285px] sm:w-[325px] min-h-[375px] rounded-[22px] p-6 flex flex-col justify-between cursor-pointer relative shadow-[0_20px_50px_-20px_rgba(22,22,26,0.22)] hover:shadow-[0_32px_68px_-18px_rgba(22,22,26,0.32)] border transition-shadow ${
                isDarkCard
                  ? 'text-white border-white/15'
                  : 'text-[#16161A] border-black/[0.08]'
              }`}
            >
              {/* Subtle top color accent bar blending with app theme */}
              <div
                className="absolute top-0 left-6 right-6 h-1 rounded-b-full opacity-90"
                style={{ backgroundColor: project.cardTheme.bg }}
              />

              {/* Top Row: Theme Stars / Signal + Micro CTA Pill (mirrors Brand Appart 00:08) */}
              <div className="flex items-center justify-between gap-2 pt-1">
                <div className="flex items-center gap-0.5">
                  {[0, 1, 2, 3, 4].map((s) => (
                    <Star
                      key={s}
                      className="w-3.5 h-3.5 fill-current"
                      style={{
                        color: isDarkCard ? project.cardTheme.accent : project.cardTheme.bg,
                      }}
                    />
                  ))}
                </div>

                {primaryStoreUrl ? (
                  <a
                    href={primaryStoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className={`px-2.5 py-1 rounded-md font-mono text-[9px] font-bold uppercase tracking-wider inline-flex items-center gap-1 transition-all ${
                      isDarkCard
                        ? 'bg-white/15 hover:bg-white text-white hover:text-[#141418]'
                        : 'bg-[#141418] hover:bg-[#5B1EE6] text-white'
                    }`}
                  >
                    <span>
                      {project.appStoreUrl
                        ? 'App Store'
                        : project.playStoreUrl
                        ? 'Play Store'
                        : project.liveUrl
                        ? 'Live'
                        : 'GitHub'}
                    </span>
                    <ExternalLink className="w-2.5 h-2.5" />
                  </a>
                ) : (
                  <span
                    className={`px-2.5 py-1 rounded-md font-mono text-[9px] font-bold uppercase tracking-wider ${
                      isDarkCard ? 'bg-white/15 text-white' : 'bg-[#141418] text-white'
                    }`}
                  >
                    Inspect
                  </span>
                )}
              </div>

              {/* Center Editorial Summary */}
              <div className="my-5 space-y-3">
                <p
                  className={`text-[15px] sm:text-[16px] leading-[1.45] font-medium tracking-[-0.01em] ${
                    isDarkCard ? 'text-white/90' : 'text-[#242320]'
                  }`}
                >
                  {project.shortSummary}
                </p>

                {/* Store / Platform badges */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.appStoreUrl && (
                    <span
                      className="px-2 py-0.5 rounded-full font-mono text-[10px] font-semibold"
                      style={{
                        backgroundColor: isDarkCard
                          ? 'rgba(255,255,255,0.12)'
                          : `${project.cardTheme.bg}18`,
                        color: isDarkCard ? '#FFFFFF' : project.cardTheme.bg,
                      }}
                    >
                       iOS
                    </span>
                  )}
                  {project.playStoreUrl && (
                    <span
                      className="px-2 py-0.5 rounded-full font-mono text-[10px] font-semibold inline-flex items-center gap-1"
                      style={{
                        backgroundColor: isDarkCard
                          ? 'rgba(255,255,255,0.12)'
                          : `${project.cardTheme.bg}18`,
                        color: isDarkCard ? '#FFFFFF' : project.cardTheme.bg,
                      }}
                    >
                      <Smartphone className="w-2.5 h-2.5" />
                      Android
                    </span>
                  )}
                  {project.metrics && project.metrics[0] && (
                    <span
                      className={`px-2 py-0.5 rounded-full font-mono text-[10px] font-semibold ${
                        isDarkCard
                          ? 'bg-white/10 text-white/80'
                          : 'bg-black/[0.06] text-[#45433E]'
                      }`}
                    >
                      {project.metrics[0].value}
                    </span>
                  )}
                </div>
              </div>

              {/* Bottom Attribution Row: Mini Thumbnail + App Name + Category */}
              <div
                className={`pt-4 border-t flex items-center gap-3 ${
                  isDarkCard ? 'border-white/15' : 'border-black/[0.08]'
                }`}
              >
                <AppMiniThumb project={project} />
                <div className="min-w-0">
                  <div className="font-sans font-bold text-sm leading-tight truncate">
                    {project.title}
                  </div>
                  <div
                    className={`font-mono text-[10px] uppercase tracking-wider mt-0.5 truncate ${
                      isDarkCard ? 'text-white/60' : 'text-[#6E6B64]'
                    }`}
                  >
                    {project.category}
                  </div>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
};
