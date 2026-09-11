import React, { useState, useEffect } from 'react';
import { Shield, PhoneCall, Menu, X, FileCheck, Cpu, Scale, Lock, Calculator, Search, Activity } from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenEmergencyModal: () => void;
  onOpenFileVerifier?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab, onOpenEmergencyModal, onOpenFileVerifier }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'services', label: 'LAB CAPABILITIES', icon: Shield },
    { id: 'simulator', label: 'INVESTIGATION WORKBENCH', icon: Cpu, badge: 'LIVE' },
    { id: 'evidence-tools', label: 'EVIDENCE INTEGRITY', icon: FileCheck },
    { id: 'scope-calculator', label: 'ESTIMATOR', icon: Calculator },
    { id: 'case-studies', label: 'CASE STUDIES', icon: Search },
    { id: 'experts', label: 'EXPERT WITNESS', icon: Scale },
    { id: 'compliance', label: 'STANDARDS', icon: Lock },
  ];

  const handleNavClick = (id: string) => {
    setActiveTab(id);
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* Top emergency dispatch bar */}
      <div className="bg-slate-900 text-white forensic-border border-t-0 border-x-0 py-1.5 px-4 text-xs font-mono">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-emerald-400 font-bold uppercase tracking-widest text-[11px]">24/7 Incident Response Dispatch Active</span>
            <span className="hidden sm:inline text-slate-400">• ISO/IEC 27037 Evidence Air-Gapped Cleanroom</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden md:inline text-slate-300">Direct Hotline: <strong className="text-white">888.555.0199</strong></span>
            <button
              onClick={onOpenEmergencyModal}
              className="text-amber-300 hover:text-amber-200 font-bold flex items-center gap-1.5 transition-colors uppercase tracking-wider text-[11px]"
            >
              <Activity className="w-3.5 h-3.5 animate-pulse text-amber-400" />
              <span>Crisis Response</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className={`bg-white/95 backdrop-blur-md forensic-border border-t-0 border-x-0 transition-all duration-200 ${
        isScrolled ? 'py-3 shadow-sm' : 'py-4'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Brand Logo */}
          <button 
            onClick={() => handleNavClick('hero')} 
            className="flex items-center gap-3 group text-left focus:outline-none"
          >
            <div className="w-8 h-8 bg-slate-900 flex items-center justify-center rounded">
              <div className="w-4 h-4 border-2 border-white rotate-45"></div>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-lg font-bold tracking-tight text-slate-900 uppercase">
                  CyberIntel Solutions
                </span>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-teal-50 text-teal-800 font-mono font-bold border border-teal-200">
                  LAB HQ
                </span>
              </div>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-6 text-xs font-semibold tracking-wider">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center gap-1.5 py-1 uppercase transition-colors ${
                    isActive
                      ? 'text-teal-950 font-extrabold border-b-2 border-teal-700'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className="px-1.5 py-0.2 text-[9px] font-mono rounded bg-emerald-100 text-emerald-900 border border-emerald-300 font-bold">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Action Callout Buttons */}
          <div className="hidden sm:flex items-center gap-2.5">
            <button
              onClick={onOpenEmergencyModal}
              className="bg-slate-900 hover:bg-slate-800 text-white px-5 py-2 rounded text-xs font-bold tracking-widest uppercase transition-colors shadow-sm"
            >
              Crisis Response
            </button>
          </div>

          {/* Mobile menu trigger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden p-2 rounded bg-slate-100 forensic-border text-slate-700 hover:text-slate-900 focus:outline-none"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-white forensic-border border-x-0 px-4 py-4 space-y-2 animate-in slide-in-from-top duration-200 shadow-xl">
          <div className="grid grid-cols-1 gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center justify-between px-4 py-2.5 rounded text-xs font-bold uppercase tracking-wider transition-colors ${
                    isActive
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span className="px-2 py-0.5 text-[10px] font-mono rounded bg-emerald-100 text-emerald-800 border border-emerald-200">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
          <div className="pt-3 border-t border-slate-200 flex flex-col gap-2">
            {onOpenFileVerifier && (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenFileVerifier();
                }}
                className="w-full py-2.5 rounded bg-slate-100 forensic-border text-slate-900 font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2"
              >
                <FileCheck className="w-4 h-4 text-slate-900" />
                <span>Verify Original File</span>
              </button>
            )}
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenEmergencyModal();
              }}
              className="w-full py-3 rounded bg-slate-900 text-white font-bold text-xs uppercase tracking-widest"
            >
              Trigger Crisis Response (888.555.0199)
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
