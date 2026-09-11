import React from 'react';
import { Shield, ArrowRight, ShieldCheck, Cpu, HardDrive, Lock, AlertTriangle, FileText, CheckCircle2, FileCheck } from 'lucide-react';

interface HeroProps {
  onNavigateTab: (tabId: string) => void;
  onOpenEmergencyModal: () => void;
  onOpenFileVerifier?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigateTab, onOpenEmergencyModal, onOpenFileVerifier }) => {
  return (
    <section id="hero" className="relative pt-28 pb-16 md:pt-36 md:pb-24 grid-bg bg-white border-b forensic-border overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column - Headline & CTAs */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-slate-100 forensic-border text-slate-700 text-xs font-mono">
              <ShieldCheck className="w-4 h-4 text-slate-900" />
              <span className="font-semibold uppercase tracking-wider text-[11px]">ISO/IEC 27037:2012 Evidentiary Cleanroom</span>
              <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]"></span>
            </div>

            {/* Main Title */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 leading-[1.1]">
              The precision of truth in the <span className="text-slate-400">digital world.</span>
            </h1>

            {/* Subtitle */}
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-2xl">
              Elite digital forensics, ransomware exfiltration analysis, and expert witness litigation support for legal counsels, Fortune 500 corporations, and federal agencies. We recover the lost and reveal the hidden.
            </p>

            {/* Feature Highlights Bullets */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm font-semibold text-slate-700 pt-2">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>100% Federal Court Admissibility Record</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Bit-Stream Physical Imaging & Memory Dumps</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>15-Minute Emergency Response SLA</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Air-Gapped Faraday Shielded Cleanroom Labs</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                onClick={onOpenEmergencyModal}
                className="bg-slate-900 hover:bg-slate-800 text-white px-7 py-3.5 rounded font-bold shadow-xl transition-colors text-xs uppercase tracking-wider text-center"
              >
                Crisis Incident Intake
              </button>

              {onOpenFileVerifier && (
                <button
                  onClick={onOpenFileVerifier}
                  className="bg-emerald-700 hover:bg-emerald-800 text-white border border-emerald-800 px-7 py-3.5 rounded font-bold transition-colors text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm"
                >
                  <FileCheck className="w-4 h-4 text-white" />
                  <span>Verify Original File</span>
                </button>
              )}

              <button
                onClick={() => onNavigateTab('simulator')}
                className="bg-white hover:bg-slate-50 border forensic-border px-6 py-3.5 rounded font-bold text-slate-900 transition-colors text-xs flex items-center justify-center gap-2"
              >
                <Cpu className="w-4 h-4 text-slate-900" />
                <span>Workbench</span>
                <ArrowRight className="w-4 h-4 text-slate-400" />
              </button>
            </div>

            {/* Quick Estimator link */}
            <div className="pt-2 text-xs text-slate-500 font-mono flex items-center gap-2">
              <span>Planning litigation or an audit?</span>
              <button 
                onClick={() => onNavigateTab('scope-calculator')}
                className="text-slate-900 font-bold hover:underline flex items-center gap-1 uppercase tracking-wider text-[11px]"
              >
                Calculate Scope & Retainer Cost &rarr;
              </button>
            </div>

          </div>

          {/* Right Column - Interactive Forensic Command Terminal Widget */}
          <div className="lg:col-span-5">
            <div className="rounded-lg bg-white forensic-border p-5 shadow-lg">
              
              {/* Top Terminal Bar */}
              <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-slate-300"></div>
                  <div className="w-3 h-3 rounded-full bg-slate-300"></div>
                  <div className="w-3 h-3 rounded-full bg-slate-300"></div>
                  <span className="ml-2 text-xs font-mono font-bold text-slate-600">cyberintel-forensic-kernel v4.8</span>
                </div>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 border border-emerald-200">
                  CHAIN OF CUSTODY VALID
                </span>
              </div>

              {/* Terminal Display Output */}
              <div className="mt-4 space-y-3 font-mono text-xs text-slate-800 bg-slate-50 p-4 rounded forensic-border">
                <div className="text-slate-500">[02:05:57 UTC] INITIALIZING FORENSIC DISK IMAGE ACQUISITION...</div>
                <div className="flex items-center justify-between text-slate-900 font-bold">
                  <span>TARGET: NVMe_SERVER_DC01.E01</span>
                  <span className="text-emerald-600 font-extrabold">100% COMPLETE</span>
                </div>
                
                <div className="space-y-1 text-[11px] text-slate-600 pt-2 border-t border-slate-200">
                  <div className="flex justify-between">
                    <span>SHA-256 HASH:</span>
                    <span className="text-slate-900 font-bold truncate max-w-[200px]" title="e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855">
                      e3b0c442...52b855
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>MD5 HASH:</span>
                    <span className="text-slate-900 font-bold">5d41402abc4b2a76b9719d911017c592</span>
                  </div>
                  <div className="flex justify-between">
                    <span>WRITE-BLOCKER STATUS:</span>
                    <span className="text-emerald-700 font-bold">HARDWARE LOCKED (PASS)</span>
                  </div>
                </div>

                {/* Simulated Scan Process Bar */}
                <div className="pt-2">
                  <div className="flex justify-between text-[10px] text-slate-600 mb-1">
                    <span>MFT Artifact Carving (NTFS)</span>
                    <span className="text-slate-900 font-bold">42,109 Artifacts Recovered</span>
                  </div>
                  <div className="w-full bg-slate-200 h-2 rounded overflow-hidden">
                    <div className="bg-slate-900 h-full w-[88%]"></div>
                  </div>
                </div>

                <div className="text-[11px] text-slate-600 pt-2 border-t border-slate-200 flex items-center justify-between">
                  <span className="text-emerald-700 font-bold flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    FRE Rule 702 Admissible
                  </span>
                  <span className="text-slate-500 font-medium">RAM Image Captured</span>
                </div>
              </div>

              {/* Quick Workbench Preview Button */}
              <div className="mt-4 pt-2 flex items-center justify-between">
                <div className="text-xs text-slate-600 font-medium">
                  Test our Interactive Investigation Engine
                </div>
                <button
                  onClick={() => onNavigateTab('simulator')}
                  className="px-3 py-1.5 rounded bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 transition-colors flex items-center gap-1.5 uppercase tracking-wider"
                >
                  <Cpu className="w-3.5 h-3.5" />
                  <span>Launch Workbench</span>
                </button>
              </div>

            </div>
          </div>

        </div>

        {/* Live Metrics Row */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 pt-8 border-t forensic-border bg-white p-6 rounded-lg">
          <div>
            <div className="text-3xl font-bold text-slate-900 mb-1">4.2PB</div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Data Processed</p>
            <p className="text-xs text-slate-500 leading-relaxed">Evidence volume managed across high-profile litigations.</p>
          </div>
          <div>
            <div className="text-3xl font-bold text-slate-900 mb-1">99.8%</div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Admissibility</p>
            <p className="text-xs text-slate-500 leading-relaxed">Flawless chain of custody standards verified in over 150 court jurisdictions.</p>
          </div>
          <div>
            <div className="text-3xl font-bold text-slate-900 mb-1">15 MIN</div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Initial Response</p>
            <p className="text-xs text-slate-500 leading-relaxed">Rapid remote triage SLA for critical data breaches & ransomware.</p>
          </div>
          <div>
            <div className="text-3xl font-bold text-slate-900 mb-1">10TB+/DAY</div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Imaging Capacity</p>
            <p className="text-xs text-slate-500 leading-relaxed">Air-gapped parallel acquisition nodes running hardware write blockers.</p>
          </div>
        </div>

      </div>
    </section>
  );
};
