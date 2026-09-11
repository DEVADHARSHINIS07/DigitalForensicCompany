import React from 'react';
import { COMPLIANCE_STANDARDS } from '../data/forensicsData';
import { Lock, ShieldCheck, Cpu, HardDrive, Zap, CheckCircle2 } from 'lucide-react';

export const CertificationsSection: React.FC = () => {
  return (
    <section id="compliance" className="py-20 bg-slate-50 border-b forensic-border relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Air-Gapped Standards</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            ISO 27037 Certified Forensic Laboratory
          </h2>
          <p className="text-slate-600 text-sm leading-relaxed">
            Aegis operates biometric air-gapped forensic laboratories equipped with Faraday shielding to eliminate signal interference during mobile chip-off and physical disk acquisition.
          </p>
        </div>

        {/* Standards Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {COMPLIANCE_STANDARDS.map((std, idx) => (
            <div
              key={idx}
              className="p-6 rounded bg-white forensic-border hover:border-slate-400 transition-all space-y-3 shadow-sm"
            >
              <div className="w-10 h-10 rounded bg-slate-900 flex items-center justify-center text-white">
                <ShieldCheck className="w-5 h-5" />
              </div>

              <div className="font-mono text-xs text-slate-900 font-bold">{std.code}</div>
              <h3 className="text-sm font-bold text-slate-900">{std.name}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{std.desc}</p>
            </div>
          ))}
        </div>

        {/* Faraday & Cleanroom Spec Banner */}
        <div className="mt-12 rounded bg-slate-900 text-white p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-emerald-400 text-xs font-mono font-bold">
              <Zap className="w-4 h-4 text-emerald-400" />
              <span>RF-Shielded Faraday Enclosure Active</span>
            </div>
            <h3 className="text-xl font-bold text-white">
              Zero Signal Leakage & Hardware Write-Blocker Guarantees
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Mobile phones and IoT evidence are sealed immediately inside 100dB RF-attenuating Faraday enclosures to prevent remote wipe commands via cellular, Wi-Fi, or Bluetooth channels.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
            <div className="p-4 rounded bg-slate-800 border border-slate-700 text-center font-mono text-xs">
              <span className="block text-white font-bold text-lg">100dB+</span>
              <span className="text-slate-400 text-[10px] font-bold uppercase">RF Signal Attenuation</span>
            </div>
            <div className="p-4 rounded bg-slate-800 border border-slate-700 text-center font-mono text-xs">
              <span className="block text-emerald-400 font-bold text-lg">24/7/365</span>
              <span className="text-slate-400 text-[10px] font-bold uppercase">Biometric Access Log</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
