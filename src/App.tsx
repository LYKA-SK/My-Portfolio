import React, { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { EducationSection } from './components/EducationSection';
import { VolunteerSection } from './components/VolunteerSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
export function App() {
  const [isDark, setIsDark] = useState(false);
  useEffect(() => {
    // Check localStorage or system preference on mount
    const savedTheme = localStorage.getItem('theme');
    if (
    savedTheme === 'dark' ||
    !savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)
    {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    } else {
      setIsDark(false);
      document.documentElement.classList.remove('dark');
    }
  }, []);
  const toggleDark = () => {
    const newDark = !isDark;
    setIsDark(newDark);
    if (newDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };
  return (
    <div
      className={`min-h-screen font-sans selection:bg-pink-100 selection:text-pink-600 dark:selection:bg-pink-900 dark:selection:text-pink-300 transition-colors duration-300 ${isDark ? 'dark' : ''}`}>

      <Navbar isDark={isDark} toggleDark={toggleDark} />
      <main className="dark:bg-slate-900 transition-colors duration-300">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <EducationSection />
        <VolunteerSection />
        <ContactSection />
      </main>
      <Footer />
    </div>);

}