import React from 'react';
import { Shield, PhoneCall, Lock, Scale, ExternalLink, Heart } from 'lucide-react';

interface FooterProps {
  onNavigateTab: (tabId: string) => void;
  onOpenEmergencyModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigateTab, onOpenEmergencyModal }) => {
  return (
    <footer className="bg-slate-900 text-slate-400 text-xs font-sans relative overflow-hidden">
      
      {/* Top Banner Callout */}
      <div className="bg-slate-900 border-b border-slate-800 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="space-y-1">
            <h3 className="text-base font-bold text-white flex items-center justify-center sm:justify-start gap-2">
              <Shield className="w-5 h-5 text-white" />
              <span>Need Immediate Digital Forensics or Incident Containment?</span>
            </h3>
            <p className="text-xs text-slate-300">
              Our 24/7 On-Call Examiners deploy within 15 minutes globally with ISO 27037 evidentiary guarantees.
            </p>
          </div>

          <button
            onClick={onOpenEmergencyModal}
            className="px-5 py-2.5 rounded bg-white hover:bg-slate-100 text-slate-900 font-bold text-xs transition-colors shrink-0 uppercase tracking-wider"
          >
            Dispatch On-Call Team
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          
          {/* Col 1 - Brand Info (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded bg-slate-800 border border-slate-700 flex items-center justify-center text-white">
                <Shield className="w-5 h-5" />
              </div>
              <div>
                <span className="text-lg font-bold text-white tracking-tight">CYBERINTEL</span>
                <span className="ml-1 text-xs px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700 font-mono font-bold">
                  SOLUTIONS
                </span>
              </div>
            </div>

            <p className="text-slate-400 text-xs leading-relaxed max-w-sm">
              CyberIntel Solutions provides court-admissible digital forensics, ransomware incident response, eDiscovery, and expert witness testimony for Am Law 100 law firms, government entities, and corporate enterprises.
            </p>

            <div className="font-mono text-[11px] text-slate-500 space-y-1 pt-2 font-bold">
              <div>ISO/IEC 27037 Evidence Handling Compliant</div>
              <div>Federal Rules of Evidence (FRE) Rule 702 Qualified</div>
              <div>Air-Gapped Cleanrooms & Faraday Shielded Storage</div>
            </div>
          </div>

          {/* Col 2 - Quick Navigation */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-bold text-white uppercase tracking-wider">Forensic Practice</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => onNavigateTab('services')} className="hover:text-white transition-colors">
                  Computer & Mobile Forensics
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateTab('services')} className="hover:text-white transition-colors">
                  Ransomware & Incident Response
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateTab('services')} className="hover:text-white transition-colors">
                  Cloud & Office 365 eDiscovery
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateTab('services')} className="hover:text-white transition-colors">
                  Insider Threat & IP Theft
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateTab('services')} className="hover:text-white transition-colors">
                  Malware Reverse Engineering
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3 - Interactive Tools */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-bold text-white uppercase tracking-wider">Interactive Tools</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => onNavigateTab('simulator')} className="hover:text-white transition-colors flex items-center gap-1">
                  <span>Investigation Workbench</span>
                  <span className="px-1.5 text-[9px] font-mono rounded bg-slate-800 text-slate-200 border border-slate-700">Live</span>
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateTab('evidence-tools')} className="hover:text-white transition-colors">
                  SHA-256 / MD5 Hash Calculator
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateTab('evidence-tools')} className="hover:text-white transition-colors">
                  Chain-of-Custody Log Generator
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateTab('scope-calculator')} className="hover:text-white transition-colors">
                  Scope & Retainer Estimator
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateTab('case-studies')} className="hover:text-white transition-colors">
                  Case Precedents & Archive
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4 - Emergency Hotline & Contact */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-bold text-white uppercase tracking-wider">24/7 Response Line</h4>
            <div className="space-y-2 text-xs font-mono">
              <div className="text-white font-bold text-sm">+1 (800) 555-CYBER</div>
              <div className="text-slate-400">intake@cyberintelsolutions.com</div>
              <div className="text-slate-500 text-[10px]">1100 Pennsylvania Ave NW, Washington D.C.</div>
            </div>

            <div className="pt-2">
              <button
                onClick={onOpenEmergencyModal}
                className="w-full py-2 rounded bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold transition-colors uppercase tracking-wider"
              >
                Report Emergency Breach
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Legal Disclaimer & Copyright */}
        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-slate-500 font-mono">
          <div>
            &copy; {new Date().getFullYear()} CyberIntel Solutions Inc. All rights reserved.
          </div>

          <div className="flex items-center gap-4">
            <span className="hover:text-slate-300 transition-colors">Privacy Policy</span>
            <span>•</span>
            <span className="hover:text-slate-300 transition-colors">Chain-of-Custody SLA</span>
            <span>•</span>
            <span className="hover:text-slate-300 transition-colors">FRE Rule 702 Compliance</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
