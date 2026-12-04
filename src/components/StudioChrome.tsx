import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Home, Layers, Sparkles, Package, Mail, ArrowUpRight, FileDown } from 'lucide-react';
import { developerProfile } from '../data/portfolioData';

interface StudioChromeProps {
  onOpenContact: () => void;
  onOpenResume: () => void;
}

const NAV_ITEMS = [
  { id: 'home', label: 'Overview', icon: Home },
  { id: 'work', label: 'What I Ship', icon: Layers },
  { id: 'apps', label: 'Live Apps', icon: Sparkles },
  { id: 'craft', label: 'Craft & SDK', icon: Package },
];

export const StudioChrome: React.FC<StudioChromeProps> = ({ onOpenContact, onOpenResume }) => {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [localTime, setLocalTime] = useState<string>('');
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-US', {
          timeZone: 'Africa/Lagos',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        }).format(new Date());
        setLocalTime(formatted);
      } catch {
        setLocalTime('WAT');
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const sections = ['home', 'work', 'apps', 'craft'];
    const handleScroll = () => {
      const scrollMid = window.scrollY + window.innerHeight * 0.38;
      let current = 'home';
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollMid) {
          current = id;
        }
      }
      setActiveSection(current);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* Top Bar Corners (mirrors Brand Appart persistent top-left emblem + top-right pill CTA) */}
      <div className="fixed top-4 left-4 right-4 sm:top-6 sm:left-6 sm:right-6 z-40 pointer-events-none flex items-center justify-between">
        {/* Top-Left Brand Emblem */}
        <button
          type="button"
          onClick={() => scrollToSection('home')}
          aria-label="Scroll to top"
          className="pointer-events-auto group relative w-11 h-11 rounded-full bg-[#4F21E8] text-white flex items-center justify-center shadow-[0_6px_22px_rgba(79,33,232,0.32)] hover:scale-105 active:scale-95 transition-transform border border-white/25"
        >
          <span className="font-sans font-extrabold text-sm tracking-tighter">DS</span>
          <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-400 border-2 border-[#F6F4EF]" />
        </button>

        {/* Top-Right CTA Buttons */}
        <div className="pointer-events-auto flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex items-center gap-1.5 h-10 px-3.5 rounded-lg bg-[#EFECE5]/90 backdrop-blur-md border border-black/10 text-[#16161A] font-mono text-[11px] font-bold uppercase tracking-wider hover:bg-white transition-all shadow-sm active:scale-95"
          >
            <FileDown className="w-3.5 h-3.5 text-[#5B1EE6]" />
            <span>Resume</span>
          </button>
          <a
            href={developerProfile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 h-10 px-3.5 rounded-lg bg-[#EFECE5]/90 backdrop-blur-md border border-black/10 text-[#16161A] font-mono text-[11px] font-semibold uppercase tracking-wider hover:bg-white transition-all shadow-sm"
          >
            <span>GitHub</span>
            <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
          </a>
          <button
            type="button"
            onClick={onOpenContact}
            className="h-10 px-4 sm:px-5 rounded-lg bg-[#141418] text-white font-mono text-[11px] font-bold uppercase tracking-wider hover:bg-[#272730] hover:scale-[1.02] active:scale-95 transition-all shadow-[0_6px_20px_rgba(20,20,24,0.22)]"
          >
            Book a Call Now
          </button>
        </div>
      </div>

      {/* Left-Middle Floating Vertical Icon Rail (Desktop) */}
      <aside
        aria-label="Section navigation"
        className="fixed left-5 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col gap-1.5 p-1.5 rounded-2xl bg-[#ECE8E0]/85 backdrop-blur-xl border border-black/[0.07] shadow-[0_12px_36px_rgba(22,22,26,0.08)]"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToSection(item.id)}
              aria-label={item.label}
              className={`group relative w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                isActive ? 'text-[#141418]' : 'text-[#7C7972] hover:text-[#141418]'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="studio-dock-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-xl bg-white shadow-[0_2px_10px_rgba(22,22,26,0.10)] border border-black/[0.05]"
                />
              )}
              <Icon className="w-[18px] h-[18px] relative z-10" strokeWidth={2.1} />

              {/* Hover Tooltip */}
              <span className="pointer-events-none absolute left-14 whitespace-nowrap px-2.5 py-1 rounded-md bg-[#141418] text-white font-mono text-[10px] uppercase tracking-wider opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all shadow-lg">
                {item.label}
              </span>
            </button>
          );
        })}

        <div className="h-px w-6 mx-auto bg-black/10 my-0.5" />

        <button
          type="button"
          onClick={onOpenResume}
          aria-label="Download Resume"
          className="group relative w-10 h-10 rounded-xl flex items-center justify-center text-[#7C7972] hover:text-white hover:bg-[#5B1EE6] transition-all"
        >
          <FileDown className="w-[18px] h-[18px]" strokeWidth={2.1} />
          <span className="pointer-events-none absolute left-14 whitespace-nowrap px-2.5 py-1 rounded-md bg-[#141418] text-white font-mono text-[10px] uppercase tracking-wider opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all shadow-lg">
            Resume PDF
          </span>
        </button>

        <button
          type="button"
          onClick={onOpenContact}
          aria-label="Send Enquiry"
          className="group relative w-10 h-10 rounded-xl flex items-center justify-center text-[#7C7972] hover:text-white hover:bg-[#141418] transition-all"
        >
          <Mail className="w-[18px] h-[18px]" strokeWidth={2.1} />
          <span className="pointer-events-none absolute left-14 whitespace-nowrap px-2.5 py-1 rounded-md bg-[#141418] text-white font-mono text-[10px] uppercase tracking-wider opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all shadow-lg">
            Contact
          </span>
        </button>
      </aside>

      {/* Right-Edge Minimal Vertical Scroll Indicator (Desktop) */}
      <div
        aria-hidden="true"
        className="fixed right-5 top-1/2 -translate-y-1/2 z-30 hidden lg:flex flex-col items-center gap-2 pointer-events-none"
      >
        <div className="w-[3px] h-28 rounded-full bg-black/10 relative overflow-hidden">
          <motion.div
            style={{ scaleY: smoothProgress, transformOrigin: 'top' }}
            className="w-full h-full bg-[#141418] rounded-full"
          />
        </div>
      </div>

      {/* Bottom Persistent Studio Bar */}
      <div className="fixed bottom-4 left-4 right-4 sm:bottom-5 sm:left-6 sm:right-6 z-40 pointer-events-none flex items-end justify-between gap-4">
        {/* Bottom-Left Stacked Wordmark (Desktop) */}
        <div className="hidden lg:flex flex-col items-start select-none pointer-events-auto">
          <button
            type="button"
            onClick={() => scrollToSection('home')}
            className="text-left group"
          >
            <div className="font-sans font-extrabold text-[17px] leading-[0.95] tracking-tight text-[#16161A]">
              David<br />Sokeye
            </div>
            <span className="mt-1 inline-block px-2 py-0.5 rounded-full bg-[#16161A] text-[#F6F4EF] font-mono text-[9px] font-semibold tracking-wide">
              Mobile Software Engineer
            </span>
          </button>
        </div>

        {/* Bottom-Center Floating Action Pill (Mirrors Brand Appart bottom pill) */}
        <div className="pointer-events-auto mx-auto flex items-center gap-2 sm:gap-3.5 bg-[#EFECE5]/92 backdrop-blur-xl border border-black/[0.09] rounded-full pl-3.5 sm:pl-5 pr-1.5 py-1.5 shadow-[0_14px_40px_rgba(22,22,26,0.14)]">
          <span className="text-xs font-medium text-[#5A5852] whitespace-nowrap">
            <span className="hidden sm:inline">Build your next flagship mobile app</span>
            <span className="sm:hidden">Let's build together</span>
          </span>
          <button
            type="button"
            onClick={onOpenContact}
            className="h-9 pl-4 pr-2.5 rounded-full bg-[#141418] hover:bg-[#272730] text-white font-mono text-[11px] font-bold uppercase tracking-wider flex items-center gap-2 transition-all active:scale-95 shadow-sm"
          >
            <span>Send Enquiry</span>
            <span className="w-5 h-5 rounded-full bg-[#5B1EE6] text-white flex items-center justify-center text-[9px] font-extrabold">
              DS
            </span>
          </button>
        </div>

        {/* Bottom-Right Live Location & Time (Desktop) */}
        <div className="hidden lg:flex items-center gap-2 font-mono text-[11px] text-[#6E6B64] pointer-events-auto select-none pb-1">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <span>{developerProfile.location}</span>
          <span className="text-[#16161A] font-semibold">{localTime}</span>
        </div>
      </div>
    </>
  );
};
