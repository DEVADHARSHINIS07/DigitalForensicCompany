import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { ForensicSimulator } from './components/ForensicSimulator';
import { EvidenceTools } from './components/EvidenceTools';
import { ScopeEstimator } from './components/ScopeEstimator';
import { CaseStudiesSection } from './components/CaseStudiesSection';
import { ExpertTeamSection } from './components/ExpertTeamSection';
import { CertificationsSection } from './components/CertificationsSection';
import { ContactSection } from './components/ContactSection';
import { ContactEmergencyModal } from './components/ContactEmergencyModal';
import { FileVerificationModal } from './components/FileVerificationModal';
import { Footer } from './components/Footer';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('services');
  const [isEmergencyModalOpen, setIsEmergencyModalOpen] = useState<boolean>(false);
  const [isFileVerifierOpen, setIsFileVerifierOpen] = useState<boolean>(false);
  const [selectedServiceForScope, setSelectedServiceForScope] = useState<string | undefined>(undefined);

  const handleSelectServiceForScope = (serviceId: string) => {
    setSelectedServiceForScope(serviceId);
    setActiveTab('scope-calculator');
    const element = document.getElementById('scope-calculator');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleNavigateTab = (tabId: string) => {
    setActiveTab(tabId);
    const element = document.getElementById(tabId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
      
      {/* Top Fixed Header & Dispatch Hotline Banner */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenEmergencyModal={() => setIsEmergencyModalOpen(true)}
        onOpenFileVerifier={() => setIsFileVerifierOpen(true)}
      />

      {/* Main Page Sections */}
      <main className="relative">
        {/* Hero Section */}
        <Hero
          onNavigateTab={handleNavigateTab}
          onOpenEmergencyModal={() => setIsEmergencyModalOpen(true)}
          onOpenFileVerifier={() => setIsFileVerifierOpen(true)}
        />

        {/* Services Section */}
        <ServicesSection
          onSelectServiceForScope={handleSelectServiceForScope}
        />

        {/* Interactive Forensic Investigation Workbench */}
        <ForensicSimulator
          onNavigateToHashTool={() => handleNavigateTab('evidence-tools')}
        />

        {/* Cryptographic Hash Calculator & Chain-of-Custody Vault */}
        <EvidenceTools 
          onOpenFileVerifier={() => setIsFileVerifierOpen(true)}
        />

        {/* Scope & Retainer Calculator */}
        <ScopeEstimator
          initialServiceId={selectedServiceForScope}
          onOpenEmergencyModal={() => setIsEmergencyModalOpen(true)}
        />

        {/* Anonymized Case Studies Archive */}
        <CaseStudiesSection />

        {/* Expert Witnesses & Lead Examiners */}
        <ExpertTeamSection />

        {/* ISO 27037 & Faraday Cleanroom Standards */}
        <CertificationsSection />

        {/* Contact & FAQ */}
        <ContactSection
          onOpenEmergencyModal={() => setIsEmergencyModalOpen(true)}
        />
      </main>

      {/* Footer */}
      <Footer
        onNavigateTab={handleNavigateTab}
        onOpenEmergencyModal={() => setIsEmergencyModalOpen(true)}
      />

      {/* 24/7 Incident Emergency Modal */}
      <ContactEmergencyModal
        isOpen={isEmergencyModalOpen}
        onClose={() => setIsEmergencyModalOpen(false)}
      />

      {/* Original File Verification Modal */}
      <FileVerificationModal
        isOpen={isFileVerifierOpen}
        onClose={() => setIsFileVerifierOpen(false)}
      />

    </div>
  );
}
