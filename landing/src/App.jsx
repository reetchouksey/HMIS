import React from 'react';
import { useTheme } from './hooks/useTheme';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CredibilityStrip } from './components/CredibilityStrip';
import { Pillars } from './components/Pillars';
import { EnterprisePersonas } from './components/EnterprisePersonas';
import { ModulesExplorer } from './components/ModulesExplorer';
import { ProblemSolution } from './components/ProblemSolution';
import { PatientPortal } from './components/PatientPortal';
import { RolesExplorer } from './components/RolesExplorer';
import { Compliance } from './components/Compliance';
import { HowItWorks } from './components/HowItWorks';
import { FAQ } from './components/FAQ';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';

export default function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <main id="main-content">
        <Hero />
        <CredibilityStrip />
        <Pillars />
        <EnterprisePersonas />
        <ModulesExplorer />
        <ProblemSolution />
        <PatientPortal />
        <RolesExplorer />
        <Compliance />
        <HowItWorks />
        <FAQ />
        <FinalCTA />
      </main>

      <Footer />
    </>
  );
}
