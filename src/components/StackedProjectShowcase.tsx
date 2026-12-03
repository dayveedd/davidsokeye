import React, { useRef, useState } from 'react';
import {
  motion,
  MotionValue,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from 'framer-motion';
import {
  ArrowRight,
  ExternalLink,
  Github,
  Smartphone,
  Terminal,
  Sparkles,
} from 'lucide-react';
import { Project } from '../types/portfolio';

interface StackedProjectShowcaseProps {
  projects: Project[];
  onSelectProject: (project: Project) => void;
}

interface PeelDeckCardProps {
  project: Project;
  index: number;
  total: number;
  scrollYProgress: MotionValue<number>;
  isActive: boolean;
  isGone: boolean;
  onSelect: (project: Project) => void;
  onJumpTo: (index: number) => void;
}

const AppPreviewFrame: React.FC<{
  src: string;
  alt: string;
  projectTitle: string;
  accent: string;
  frameIdx: number;
}> = ({ src, alt, projectTitle, accent, frameIdx }) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="relative w-full h-full rounded-[14px] bg-black/30 border border-white/20 backdrop-blur-md p-3 flex flex-col justify-between overflow-hidden">
        <div className="flex items-center justify-between">
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: accent }} />
          <span className="font-mono text-[9px] uppercase tracking-wider text-white/60">
            0{frameIdx + 1}
          </span>
        </div>
        <div className="my-auto">
          <div className="font-mono text-[10px] text-white/85 font-semibold truncate">
            {projectTitle}
          </div>
          <div className="h-1.5 w-2/3 rounded-full bg-white/25 mt-2" />
        </div>
        <div className="font-mono text-[9px] text-white/55 uppercase tracking-wider">
          Preview
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full rounded-[14px] overflow-hidden bg-black/25 border border-white/20 shadow-[0_14px_30px_rgba(0,0,0,0.28)]">
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onError={() => setFailed(true)}
        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
      />
    </div>
  );
};

const PeelDeckCard: React.FC<PeelDeckCardProps> = ({
  project,
  index,
  total,
  scrollYProgress,
  isActive,
  isGone,
  onSelect,
  onJumpTo,
}) => {
  // Continuous scroll delta:
  // d = 0   -> Active card front & center
  // d < 0   -> Top card visibly scrolling UP off the screen in 3D perspective to uncover the card beneath
  // d > 0   -> Cards stacked underneath waiting to be revealed (bottom lips visibly peeking)
  const delta = useTransform(scrollYProgress, (p) => {
    const span = Math.max(total - 1, 1);
    return index - p * span;
  });

  // Visibly scroll UP and OFF the top of the viewport using uniform % units
  // for guaranteed silky-smooth Framer Motion GPU interpolation!
  const y = useTransform(
    delta,
    [-1.15, -1, -0.5, 0, 1, 2, 3],
    ['-160%', '-135%', '-65%', '0%', '5%', '9.5%', '13.5%']
  );

  // Subtle scale expansion as card rises from stack underneath into front focus
  const scale = useTransform(
    delta,
    [-1, -0.5, 0, 1, 2, 3],
    [1.02, 1.01, 1, 0.945, 0.89, 0.84]
  );

  // Exact Brand Appart trapezoid 3D tilt (top narrows away, bottom flares closer) as top card scrolls off
  const rotateX = useTransform(
    delta,
    [-1, -0.55, -0.15, 0, 1],
    [24, 20, 7, 0, 0]
  );

  // Stay 100% opaque while visibly scrolling off-screen, hide cleanly once past -1.08 or deep in back
  const opacity = useTransform(
    delta,
    [-1.12, -1.02, 0, 2, 3, 3.6],
    [0, 1, 1, 1, 0.6, 0]
  );

  // Subtle darkening for cards stacked underneath so foreground card pops cleanly
  const scrimOpacity = useTransform(
    delta,
    [-1, 0, 1, 2, 3],
    [0, 0, 0.14, 0.3, 0.44]
  );

  const previewImages = project.images.slice(0, 3);

  return (
    <motion.article
      onClick={() => {
        if (isActive) {
          onSelect(project);
        } else if (!isGone) {
          onJumpTo(index);
        }
      }}
      style={{
        y,
        scale,
        rotateX,
        opacity,
        zIndex: total - index,
        transformOrigin: 'center bottom',
        pointerEvents: isGone ? 'none' : 'auto',
        background: `linear-gradient(145deg, ${project.cardTheme.bg} 0%, ${project.cardTheme.bgEnd} 100%)`,
      }}
      className="preserve-3d group absolute inset-0 w-full h-full rounded-[24px] sm:rounded-[28px] p-5 sm:p-8 lg:p-10 text-white cursor-pointer overflow-hidden shadow-[0_28px_70px_-20px_rgba(15,15,28,0.44)] border border-white/20 flex flex-col justify-between"
    >
      {/* Ambient theme glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full blur-3xl opacity-25"
        style={{ backgroundColor: project.cardTheme.accent }}
      />

      {/* Depth scrim when stacked underneath */}
      <motion.div
        aria-hidden="true"
        style={{ opacity: scrimOpacity }}
        className="pointer-events-none absolute inset-0 bg-black z-30 rounded-[inherit]"
      />

      {/* Top Row: Headline + (0X) Index */}
      <div className="relative z-10">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="inline-flex flex-wrap items-center gap-2 mb-2.5">
              <span
                className="px-2.5 py-0.5 rounded-full font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-white border border-white/25"
                style={{ backgroundColor: project.cardTheme.surfaceTint }}
              >
                {project.title}
              </span>
              <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-white/75 truncate">
                {project.category}
              </span>
            </div>

            <h3 className="font-sans font-extrabold text-[clamp(22px,3.4vw,42px)] leading-[1.04] tracking-[-0.03em] text-white max-w-[22ch]">
              {project.displayHeadline}
            </h3>
          </div>

          <span className="font-sans font-light text-2xl sm:text-3xl lg:text-4xl text-white/55 tracking-tight select-none flex-shrink-0">
            ({project.number})
          </span>
        </div>

        <p className="mt-3 text-xs sm:text-[15px] leading-[1.5] text-white/85 max-w-[60ch] line-clamp-2 sm:line-clamp-3">
          {project.shortSummary}
        </p>

        {/* Tech Chips */}
        <div className="mt-3 hidden sm:flex flex-wrap gap-1.5">
          {project.techStack.slice(0, 5).map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-0.5 rounded-full font-mono text-[10px] text-white/90 border border-white/15 backdrop-blur-sm"
              style={{ backgroundColor: project.cardTheme.surfaceTint }}
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom Split Row: Architecture Quote + Links | Multi-Screenshot Showcase */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-7 items-end pt-2">
        {/* Left: Highlight Callout + Store/Repo Actions */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-3">
          <div
            className="hidden sm:block p-3.5 rounded-2xl border border-white/15 backdrop-blur-md"
            style={{ backgroundColor: 'rgba(0, 0, 0, 0.18)' }}
          >
            <p className="text-xs leading-[1.5] text-white/90 line-clamp-3">
              “{project.architectureDetails[0]}”
            </p>
            {project.metrics && project.metrics.length > 0 && (
              <div className="mt-2.5 pt-2.5 border-t border-white/15 flex flex-wrap items-center gap-x-3.5 gap-y-1">
                {project.metrics.slice(0, 2).map((m) => (
                  <div key={m.label} className="flex items-baseline gap-1">
                    <span className="font-sans font-bold text-xs text-white">
                      {m.value}
                    </span>
                    <span className="font-mono text-[9px] uppercase tracking-wider text-white/60">
                      {m.label}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div
            className="flex flex-wrap items-center gap-2"
            onClick={(e) => e.stopPropagation()}
          >
            {project.appStoreUrl && (
              <a
                href={project.appStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="h-8 sm:h-9 px-3 rounded-lg bg-white/15 hover:bg-white hover:text-[#141418] border border-white/25 text-white font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-wider inline-flex items-center gap-1.5 transition-all"
              >
                <span> App Store</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            )}
            {project.playStoreUrl && (
              <a
                href={project.playStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="h-8 sm:h-9 px-3 rounded-lg bg-white/15 hover:bg-white hover:text-[#141418] border border-white/25 text-white font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-wider inline-flex items-center gap-1.5 transition-all"
              >
                <Smartphone className="w-3 h-3" />
                <span>Play Store</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="h-8 sm:h-9 px-3 rounded-lg bg-white/15 hover:bg-white hover:text-[#141418] border border-white/25 text-white font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-wider inline-flex items-center gap-1.5 transition-all"
              >
                <span>Live</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="h-8 sm:h-9 px-3 rounded-lg bg-black/25 hover:bg-black/45 border border-white/20 text-white font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider inline-flex items-center gap-1.5 transition-all"
              >
                <Github className="w-3.5 h-3.5" />
                <span>Repo</span>
              </a>
            )}
          </div>
        </div>

        {/* Right: Multi-Screenshot Showcase Strip + Floating White CTA Pill */}
        <div className="lg:col-span-7 relative">
          {project.hasNoUi ? (
            <div className="rounded-2xl bg-[#120714]/85 border border-white/15 p-4 font-mono text-xs space-y-2.5 shadow-xl">
              <div className="flex items-center justify-between border-b border-white/10 pb-2">
                <span className="flex items-center gap-2 font-bold text-white">
                  <Terminal className="w-3.5 h-3.5 text-emerald-400" />
                  Slack Agent @AuraOps
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-400/15 text-emerald-300 border border-emerald-400/30">
                  HEADLESS · NO UI
                </span>
              </div>
              <div className="p-2 rounded-lg bg-black/40 border border-white/10 text-white/85 text-[11px]">
                <span className="text-emerald-400">ops-lead:</span> &quot;@AuraOps settle vendor milestone &amp; book sync&quot;
              </div>
              <div className="p-2 rounded-lg bg-white/10 border border-white/15 text-white text-[11px]">
                <span className="text-emerald-300 font-bold">@AuraOps:</span> Auth0 HITL Verified ✓ → Paystack Dispatched · Supabase Logged
              </div>
            </div>
          ) : (
            <div
              className={`grid gap-2.5 sm:gap-3 ${
                previewImages.length === 1
                  ? 'grid-cols-1 h-[175px] sm:h-[215px]'
                  : 'grid-cols-2 sm:grid-cols-3 h-[185px] sm:h-[225px]'
              }`}
            >
              {previewImages.map((img, i) => (
                <div
                  key={img}
                  className={`${i === 2 ? 'hidden sm:block' : 'block'} h-full`}
                >
                  <AppPreviewFrame
                    src={img}
                    alt={`${project.title} screenshot ${i + 1}`}
                    projectTitle={project.title}
                    accent={project.cardTheme.accent}
                    frameIdx={i}
                  />
                </div>
              ))}
            </div>
          )}

          {/* Floating High-Contrast White CTA Pill */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelect(project);
            }}
            className="absolute right-2.5 bottom-2.5 sm:-right-2 sm:top-1/2 sm:-translate-y-1/2 sm:bottom-auto z-20 h-9 sm:h-11 px-3.5 sm:px-5 rounded-xl bg-white text-[#141418] font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-wider inline-flex items-center gap-2 shadow-[0_14px_34px_rgba(0,0,0,0.34)] border border-black/10 transition-all duration-300 group-hover:scale-105 hover:bg-[#F6F4EF] active:scale-95"
          >
            <span>Inspect Case Study</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>
    </motion.article>
  );
};

interface DeckTrackProps {
  visibleProjects: Project[];
  onSelectProject: (project: Project) => void;
}

const DeckTrack: React.FC<DeckTrackProps> = ({ visibleProjects, onSelectProject }) => {
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const deckRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: deckRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const span = Math.max(visibleProjects.length - 1, 1);
    const nextIdx = Math.min(visibleProjects.length - 1, Math.max(0, Math.round(latest * span)));
    setActiveIdx((prev) => (prev === nextIdx ? prev : nextIdx));
  });

  const jumpToCard = (targetIndex: number) => {
    if (!deckRef.current) return;
    const rect = deckRef.current.getBoundingClientRect();
    const deckTop = window.scrollY + rect.top;
    const scrollable = Math.max(deckRef.current.offsetHeight - window.innerHeight, 1);
    const span = Math.max(visibleProjects.length - 1, 1);
    const targetScrollY = deckTop + (targetIndex / span) * scrollable;
    window.scrollTo({ top: targetScrollY, behavior: 'smooth' });
  };

  return (
    <div
      ref={deckRef}
      className="relative w-full"
      style={{ height: `${Math.max(visibleProjects.length, 2) * 90}vh` }}
    >
      <div className="sticky top-0 h-[100dvh] w-full flex flex-col items-center justify-center px-4 sm:px-8 lg:px-24 pt-12 pb-20 sm:pt-14 sm:pb-24">
        {/* Interactive Deck Stepper Rail */}
        <div className="mb-5 sm:mb-7 flex items-center justify-center flex-wrap gap-1.5 max-w-[1040px] z-30">
          {visibleProjects.map((p, idx) => {
            const current = idx === activeIdx;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => jumpToCard(idx)}
                className={`px-2.5 py-1 rounded-full font-mono text-[10px] uppercase tracking-wider transition-all border ${
                  current
                    ? 'text-white font-bold shadow-sm scale-105 border-transparent'
                    : 'bg-white/80 text-[#64615B] border-black/[0.08] hover:bg-white hover:text-[#16161A]'
                }`}
                style={current ? { backgroundColor: p.cardTheme.bg } : undefined}
              >
                {p.number} {p.title}
              </button>
            );
          })}
        </div>

        {/* 3D Perspective Peel-Off Stacked Stage */}
        <div className="relative w-full max-w-[1020px] h-[510px] sm:h-[520px] lg:h-[535px] perspective-stage">
          {visibleProjects.map((project, idx) => (
            <PeelDeckCard
              key={project.id}
              project={project}
              index={idx}
              total={visibleProjects.length}
              scrollYProgress={scrollYProgress}
              isActive={idx === activeIdx}
              isGone={idx < activeIdx}
              onSelect={onSelectProject}
              onJumpTo={jumpToCard}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export const StackedProjectShowcase: React.FC<StackedProjectShowcaseProps> = ({
  projects,
  onSelectProject,
}) => {
  const [filter, setFilter] = useState<'flagship' | 'all'>('flagship');

  const visibleProjects =
    filter === 'flagship' ? projects.filter((p) => p.featured) : projects;

  return (
    <section id="work" className="relative pt-14 sm:pt-20 pb-8">
      {/* Centered Two-Tone Section Heading */}
      <div className="max-w-[920px] mx-auto text-center px-4 sm:px-8 mb-6 sm:mb-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="font-sans font-extrabold text-[clamp(32px,5.2vw,62px)] leading-[1.04] tracking-[-0.035em] m-0">
            <span className="block text-[#8E8B84]">What I ship.</span>
            <span className="block text-[#16161A]">Apps built to move fast</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#5A5852] max-w-[48ch] mx-auto">
            Scroll down to peel each build away in 3D perspective and reveal the next launch stacked underneath.
          </p>
        </motion.div>

        {/* Deck Filter Toggle */}
        <div className="mt-6 inline-flex items-center p-1 rounded-full bg-[#EAE6DE] border border-black/[0.07]">
          <button
            type="button"
            onClick={() => setFilter('flagship')}
            className={`px-4 py-2 rounded-full font-mono text-[11px] font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
              filter === 'flagship'
                ? 'bg-[#141418] text-white shadow-sm'
                : 'text-[#5A5852] hover:text-[#16161A]'
            }`}
          >
            <Sparkles className="w-3 h-3" />
            <span>Flagship ({projects.filter((p) => p.featured).length})</span>
          </button>
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-full font-mono text-[11px] font-bold uppercase tracking-wider transition-all ${
              filter === 'all'
                ? 'bg-[#141418] text-white shadow-sm'
                : 'text-[#5A5852] hover:text-[#16161A]'
            }`}
          >
            All Builds ({projects.length})
          </button>
        </div>
      </div>

      {/* Keyed DeckTrack ensures Framer Motion useScroll re-measures height cleanly on filter change */}
      <DeckTrack
        key={filter}
        visibleProjects={visibleProjects}
        onSelectProject={onSelectProject}
      />
    </section>
  );
};
