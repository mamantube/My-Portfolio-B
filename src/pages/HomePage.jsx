import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { HeroSection } from '../components/HeroSection';
import { ProfileSection } from '../components/ProfileSection';
import { ServicesSection } from '../components/ServicesSection';
import { ProjectSection } from '../components/ProjectSection';
import { ExperienceSkillsSection } from '../components/ExperienceSkillsSection';
import { ContactSection } from '../components/ContactSection';

export function HomePage() {
  const location = useLocation();

  useEffect(() => {
    const targetId = location.state?.scrollTo;
    if (!targetId) return;

    const timer = setTimeout(() => {
      const el = document.getElementById(targetId);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);

    return () => clearTimeout(timer);
  }, [location.state]);

  return (
    <main>
      <HeroSection />
      <ProfileSection />
      <ServicesSection />
      <ProjectSection />
      <ExperienceSkillsSection />
      <ContactSection />
    </main>
  );
}
