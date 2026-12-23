import React, { useState, useCallback } from 'react';
import { profileData } from './data/profileData';
import { experienceData } from './data/experienceData';
import { organizationData } from './data/organizationData';
import { projectData } from './data/projectData';
import { showcaseData } from './data/showcaseData';
import { skillsData } from './data/skillsData';
import { useTheme } from './context/ThemeContext';
import { useScrollSpy } from './hooks/useScrollSpy';
import { useToast } from './hooks/useToast';
import { Toast } from './components/Toast';
import { Lightbox } from './components/Lightbox';
import { Navbar } from './components/Navbar';
import { RadialSidebar } from './components/RadialSidebar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Experience } from './components/Experience';
import { Organization } from './components/Organization';
import { VerticalShowcase } from './components/VerticalShowcase';
import { Projects } from './components/Projects';
import { ProjectModal } from './components/ProjectModal';
import { Skills } from './components/Skills';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { WaveDivider } from './components/DecorativeElements';

const SECTION_IDS = [
  'home',
  'about',
  'experience',
  'organization',
  'showcase',
  'projects',
  'skills',
  'contact',
];

export default function App() {
  const { isDark } = useTheme();
  const { activeSection, scrollProgress } = useScrollSpy(SECTION_IDS, 240);
  const { toast, notify } = useToast();

  const [activeProject, setActiveProject] = useState(null);
  const [lightboxState, setLightboxState] = useState(null);

  const scrollToSection = useCallback((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleOpenLightbox = useCallback((items, initialIndex = 0) => {
    if (!items) return;
    if (Array.isArray(items)) {
      if (items.length === 0) return;
      setLightboxState({ items, initialIndex });
    } else {
      setLightboxState({ items: [items], initialIndex: 0 });
    }
  }, []);

  const handleCloseProject = useCallback(() => setActiveProject(null), []);
  const handleCloseLightbox = useCallback(() => setLightboxState(null), []);

  const navSection = activeSection === 'showcase' ? 'organization' : activeSection;

  return (
    <div
      className={`min-h-screen overflow-x-clip transition-colors duration-500 selection:bg-[#F5C6D6] selection:text-[#3A2E39] ${
        isDark ? 'bg-[#241F33] text-[#F5EEF8]' : 'bg-[#FFF7EB] text-[#544653]'
      }`}
    >
      <Toast toast={toast} />

      <Navbar
        activeSection={navSection}
        scrollProgress={scrollProgress}
        onNavigate={scrollToSection}
      />

      <main>
        {/* Cream #FFF7EB */}
        <Hero
          hero={profileData.hero}
          education={profileData.about.education}
          onExploreClick={() => scrollToSection('projects')}
          onConnectClick={() => scrollToSection('contact')}
        />

        {/* Wave: Cream → Soft Pink Blush */}
        <WaveDivider
          topColor="#FFF7EB"
          layerColor="#F5C6D6"
          bottomColor="#FCE8EF"
          darkTopColor="#241F33"
          darkLayerColor="rgba(245,198,214,0.18)"
          darkBottomColor="#2D2640"
          variant="soft"
        />

        {/* Blush Pink #FCE8EF */}
        <About
          about={profileData.about}
          fallbackImage={profileData.hero.profileImage}
        />

        {/* Wave: Blush Pink → Baby Blue */}
        <WaveDivider
          topColor="#FCE8EF"
          layerColor="#BFDDF2"
          bottomColor="#E1F0FA"
          darkTopColor="#2D2640"
          darkLayerColor="rgba(191,221,242,0.18)"
          darkBottomColor="#26233B"
          variant="bubbly"
        />

        {/* Baby Blue #E1F0FA */}
        <Experience
          experiences={experienceData}
          onMediaClick={handleOpenLightbox}
        />

        {/* Wave: Baby Blue → Butter Yellow */}
        <WaveDivider
          topColor="#E1F0FA"
          layerColor="#F8E5A5"
          bottomColor="#FDF2CC"
          darkTopColor="#26233B"
          darkLayerColor="rgba(248,229,165,0.16)"
          darkBottomColor="#332D42"
          variant="tilt"
        />

        {/* Butter Yellow #FDF2CC */}
        <Organization
          organizations={organizationData}
          onMediaClick={handleOpenLightbox}
        />

        {/* Wave: Butter Yellow → Lavender */}
        <WaveDivider
          topColor="#FDF2CC"
          layerColor="#DCD1F1"
          bottomColor="#EDE7F8"
          darkTopColor="#332D42"
          darkLayerColor="rgba(220,209,241,0.18)"
          darkBottomColor="#29223B"
          variant="soft"
          flip
        />

        {/* Lavender #EDE7F8 */}
        <VerticalShowcase
          verticalShowcase={showcaseData}
          onMediaClick={handleOpenLightbox}
        />

        {/* Wave: Lavender → Sage Green */}
        <WaveDivider
          topColor="#EDE7F8"
          layerColor="#C6D8BB"
          bottomColor="#E4EFE0"
          darkTopColor="#29223B"
          darkLayerColor="rgba(198,216,187,0.16)"
          darkBottomColor="#263229"
          variant="bubbly"
          flip
        />

        {/* Sage Green #E4EFE0 */}
        <Projects
          projects={projectData}
          onProjectSelect={setActiveProject}
        />

        {/* Wave: Sage Green → Soft Peach */}
        <WaveDivider
          topColor="#E4EFE0"
          layerColor="#F5D0B5"
          bottomColor="#FCE8D9"
          darkTopColor="#263229"
          darkLayerColor="rgba(245,208,181,0.16)"
          darkBottomColor="#362834"
          variant="tilt"
          flip
        />

        {/* Soft Peach #FCE8D9 */}
        <Skills skills={skillsData} />

        {/* Wave: Soft Peach → Baby Blue Contact */}
        <WaveDivider
          topColor="#FCE8D9"
          layerColor="#F5C6D6"
          bottomColor="#E1F0FA"
          darkTopColor="#362834"
          darkLayerColor="rgba(245,198,214,0.18)"
          darkBottomColor="#26233B"
          variant="soft"
        />

        {/* Baby Blue Dreamy Contact */}
        <Contact contact={profileData.contact} onNotify={notify} />
      </main>

      <Footer onBackToTop={() => scrollToSection('home')} />

      <RadialSidebar activeSection={navSection} onNavigate={scrollToSection} />

      {activeProject && (
        <ProjectModal
          project={activeProject}
          onClose={handleCloseProject}
          onMediaClick={handleOpenLightbox}
        />
      )}

      {lightboxState && (
        <Lightbox
          items={lightboxState.items}
          initialIndex={lightboxState.initialIndex}
          onClose={handleCloseLightbox}
        />
      )}
    </div>
  );
}
