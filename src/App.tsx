import React, { useState } from 'react';
import { StudioChrome } from './components/StudioChrome';
import { StudioHero } from './components/StudioHero';
import { StackedProjectShowcase } from './components/StackedProjectShowcase';
import { TrustedAppsSection } from './components/TrustedAppsSection';
import { StudioCraftAndPackage } from './components/StudioCraftAndPackage';
import { StudioOutro } from './components/StudioOutro';
import { BragProjectModal } from './components/BragProjectModal';
import { BragContactModal } from './components/BragContactModal';
import { StudioResumeModal } from './components/StudioResumeModal';
import { projects } from './data/portfolioData';
import { Project } from './types/portfolio';

export function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [contactOpen, setContactOpen] = useState<boolean>(false);
  const [resumeOpen, setResumeOpen] = useState<boolean>(false);

  return (
    <div className="min-h-screen bg-[#F6F4EF] text-[#16161A] font-sans antialiased selection:bg-[#141418] selection:text-[#F6F4EF] w-full max-w-full">
      {/* Persistent Brand Appart Viewport Chrome (Emblem, CTA, Left Dock, Bottom Action Pill, Clock) */}
      <StudioChrome
        onOpenContact={() => setContactOpen(true)}
        onOpenResume={() => setResumeOpen(true)}
      />

      {/* 1. Centered Porcelain Studio Hero + Hanging Gallery Wire Cards */}
      <StudioHero
        featuredCards={projects.slice(0, 4)}
        onSelectProject={(project) => setSelectedProject(project)}
        onOpenContact={() => setContactOpen(true)}
        onOpenResume={() => setResumeOpen(true)}
      />

      <main className="w-full max-w-full">
        {/* 2. Signature 3D Sticky Stacked Cards (App-Theme Blended Backgrounds) */}
        <StackedProjectShowcase
          projects={projects}
          onSelectProject={(project) => setSelectedProject(project)}
        />

        {/* 3. Fanned Tilted Cards Carousel ("Trusted & live +10 shipped apps") */}
        <TrustedAppsSection
          projects={projects}
          onSelectProject={(project) => setSelectedProject(project)}
        />

        {/* 4. Engineering Craft Pillars + Open-Source Flutter Package */}
        <StudioCraftAndPackage />
      </main>

      {/* 5. Editorial Studio Outro & Colophon */}
      <StudioOutro
        onOpenContact={() => setContactOpen(true)}
        onOpenResume={() => setResumeOpen(true)}
      />

      {/* 6. Theme-Blended Multi-Screenshot Case Study Inspector Modal */}
      <BragProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* 7. Functional Contact Enquiry Modal */}
      <BragContactModal
        isOpen={contactOpen}
        onClose={() => setContactOpen(false)}
      />

      {/* 8. Tailored PDF Resume Download & Inline Preview Modal */}
      <StudioResumeModal
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
      />
    </div>
  );
}

export default App;
