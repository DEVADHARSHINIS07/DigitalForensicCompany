import React, { useState } from 'react';
import { EstimatorSelection } from '../types';
import { 
  Calculator, 
  CheckCircle2, 
  ArrowRight, 
  Clock, 
  Users, 
  ShieldCheck, 
  Scale, 
  AlertTriangle, 
  Send, 
  Check,
  DollarSign
} from 'lucide-react';

interface ScopeEstimatorProps {
  initialServiceId?: string;
  onOpenEmergencyModal: () => void;
}

export const ScopeEstimator: React.FC<ScopeEstimatorProps> = ({ initialServiceId, onOpenEmergencyModal }) => {
  const [selection, setSelection] = useState<EstimatorSelection>({
    incidentType: initialServiceId || 'ransomware-incident-response',
    endpointsCount: 15,
    mobileDevicesCount: 2,
    cloudTenantsCount: 1,
    storageTB: 2,
    urgency: 'priority',
    requiresExpertWitness: true,
    requiresEDiscovery: false
  });

  const [formSubmitted, setFormSubmitted] = useState<boolean>(false);
  const [clientEmail, setClientEmail] = useState<string>('');
  const [clientOrg, setClientOrg] = useState<string>('');

  // Calculate scope metrics dynamically
  const calculateEstimate = () => {
    let baseHours = 20;
    
    // Incident type complexity
    if (selection.incidentType === 'ransomware-incident-response') baseHours += 35;
    else if (selection.incidentType === 'cloud-ediscovery') baseHours += 25;
    else if (selection.incidentType === 'insider-threat-ip-theft') baseHours += 20;
    else if (selection.incidentType === 'malware-reverse-engineering') baseHours += 40;

    // Infrastructure multipliers
    baseHours += selection.endpointsCount * 1.5;
    baseHours += selection.mobileDevicesCount * 4;
    baseHours += selection.cloudTenantsCount * 10;
    baseHours += selection.storageTB * 5;

    // Legal & Urgency
    if (selection.requiresExpertWitness) baseHours += 15;
    if (selection.requiresEDiscovery) baseHours += 20;

    let hourlyRate = 375; // Standard forensic principal rate
    if (selection.urgency === 'emergency') hourlyRate = 550;
    else if (selection.urgency === 'priority') hourlyRate = 425;

    const totalCost = Math.round(baseHours * hourlyRate);
    const initialRetainer = Math.round(totalCost * 0.4);

    return {
      estimatedHours: Math.round(baseHours),
      hourlyRate,
      estimatedTotal: totalCost,
      initialRetainer,
      turnaroundDays: selection.urgency === 'emergency' ? '24 - 48 Hours' : selection.urgency === 'priority' ? '3 - 5 Days' : '7 - 10 Days'
    };
  };

  const estimate = calculateEstimate();

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  return (
    <section id="scope-calculator" className="py-20 bg-white border-b forensic-border relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Scope & Fee Estimator</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            Forensic Scope & Retainer Calculator
          </h2>
          <p className="text-slate-600 text-sm leading-relaxed">
            Configure technical parameters to generate an immediate, transparent estimation of investigation hours, team composition, and retainer requirements.
          </p>
        </div>

        {/* Calculator Grid */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column - Configuration Inputs (7 cols) */}
          <div className="lg:col-span-7 rounded bg-slate-50 forensic-border p-6 sm:p-8 space-y-6 shadow-sm">
            
            {/* Step 1: Incident / Service Type */}
            <div className="space-y-3">
              <label className="text-xs font-bold font-mono text-slate-900 uppercase tracking-wider block">
                1. Select Forensic Investigation Scope
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {[
                  { id: 'ransomware-incident-response', name: 'Ransomware & Breach Response' },
                  { id: 'computer-mobile-forensics', name: 'Computer & Mobile Disk Forensics' },
                  { id: 'cloud-ediscovery', name: 'Cloud & Office 365 eDiscovery' },
                  { id: 'insider-threat-ip-theft', name: 'Insider Threat & Trade Secret Theft' },
                  { id: 'malware-reverse-engineering', name: 'Malware Reverse Engineering' },
                  { id: 'expert-witness-litigation', name: 'Expert Witness Testimony Only' },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelection({ ...selection, incidentType: item.id })}
                    className={`p-3 rounded text-xs font-bold text-left transition-all ${
                      selection.incidentType === item.id
                        ? 'bg-slate-900 text-white shadow-sm'
                        : 'bg-white text-slate-800 forensic-border hover:bg-slate-100'
                    }`}
                  >
                    {item.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Infrastructure Sliders & Quantity Controls */}
            <div className="space-y-4 pt-4 border-t border-slate-200">
              <label className="text-xs font-bold font-mono text-slate-900 uppercase tracking-wider block">
                2. Target Infrastructure & Media Volume
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Endpoints */}
                <div className="bg-white p-4 rounded forensic-border space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-700 font-bold">Workstations / Servers:</span>
                    <span className="font-mono text-slate-900 font-bold">{selection.endpointsCount} Units</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="100"
                    value={selection.endpointsCount}
                    onChange={(e) => setSelection({ ...selection, endpointsCount: parseInt(e.target.value) })}
                    className="w-full accent-slate-900 cursor-pointer"
                  />
                </div>

                {/* Mobile Devices */}
                <div className="bg-white p-4 rounded forensic-border space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-700 font-bold">Smartphones / Tablets:</span>
                    <span className="font-mono text-slate-900 font-bold">{selection.mobileDevicesCount} Devices</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="20"
                    value={selection.mobileDevicesCount}
                    onChange={(e) => setSelection({ ...selection, mobileDevicesCount: parseInt(e.target.value) })}
                    className="w-full accent-slate-900 cursor-pointer"
                  />
                </div>

                {/* Cloud Tenants */}
                <div className="bg-white p-4 rounded forensic-border space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-700 font-bold">Cloud Tenants (M365/AWS):</span>
                    <span className="font-mono text-slate-900 font-bold">{selection.cloudTenantsCount} Tenants</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="10"
                    value={selection.cloudTenantsCount}
                    onChange={(e) => setSelection({ ...selection, cloudTenantsCount: parseInt(e.target.value) })}
                    className="w-full accent-slate-900 cursor-pointer"
                  />
                </div>

                {/* Storage Volume */}
                <div className="bg-white p-4 rounded forensic-border space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-700 font-bold">Raw Data Volume:</span>
                    <span className="font-mono text-slate-900 font-bold">{selection.storageTB} TB</span>
                  </div>
                  <input
                    type="range"
                    min="0.5"
                    max="50"
                    step="0.5"
                    value={selection.storageTB}
                    onChange={(e) => setSelection({ ...selection, storageTB: parseFloat(e.target.value) })}
                    className="w-full accent-slate-900 cursor-pointer"
                  />
                </div>

              </div>
            </div>

            {/* Step 3: Urgency Level */}
            <div className="space-y-3 pt-4 border-t border-slate-200">
              <label className="text-xs font-bold font-mono text-slate-900 uppercase tracking-wider block">
                3. Dispatch SLA & Response Urgency
              </label>

              <div className="grid grid-cols-3 gap-2.5">
                {[
                  { id: 'emergency', label: '24/7 Emergency', desc: '15-Min SLA' },
                  { id: 'priority', label: 'Priority Dispatch', desc: '48-Hour SLA' },
                  { id: 'standard', label: 'Standard Audit', desc: 'Normal Pace' }
                ].map((urg) => (
                  <button
                    key={urg.id}
                    type="button"
                    onClick={() => setSelection({ ...selection, urgency: urg.id as any })}
                    className={`p-3 rounded text-center transition-all ${
                      selection.urgency === urg.id
                        ? 'bg-slate-900 text-white font-bold shadow-sm'
                        : 'bg-white text-slate-700 forensic-border hover:bg-slate-100'
                    }`}
                  >
                    <div className="text-xs">{urg.label}</div>
                    <div className="text-[10px] font-mono text-slate-400 mt-0.5">{urg.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 4: Legal / Courtroom Requirements */}
            <div className="pt-4 border-t border-slate-200 space-y-3">
              <label className="text-xs font-bold font-mono text-slate-900 uppercase tracking-wider block">
                4. Legal & Litigation Requirements
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <label className="flex items-center gap-2 p-3 rounded bg-white forensic-border cursor-pointer hover:border-slate-400 font-medium text-slate-800">
                  <input
                    type="checkbox"
                    checked={selection.requiresExpertWitness}
                    onChange={(e) => setSelection({ ...selection, requiresExpertWitness: e.target.checked })}
                    className="accent-slate-900 rounded"
                  />
                  <span>Expert Witness Sworn Affidavit</span>
                </label>

                <label className="flex items-center gap-2 p-3 rounded bg-white forensic-border cursor-pointer hover:border-slate-400 font-medium text-slate-800">
                  <input
                    type="checkbox"
                    checked={selection.requiresEDiscovery}
                    onChange={(e) => setSelection({ ...selection, requiresEDiscovery: e.target.checked })}
                    className="accent-slate-900 rounded"
                  />
                  <span>FRCP Rule 26 eDiscovery Processing</span>
                </label>
              </div>
            </div>

          </div>

          {/* Right Column - Calculated Quote & Booking Intake (5 cols) */}
          <div className="lg:col-span-5 rounded bg-slate-900 text-white p-6 sm:p-8 space-y-6 shadow-sm flex flex-col justify-between">
            
            <div className="space-y-6">
              
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <div>
                  <h3 className="text-lg font-bold text-white">Estimated Scope</h3>
                  <span className="text-xs font-mono text-slate-400">Non-Binding Preliminary Estimate</span>
                </div>
                <span className="px-2.5 py-1 rounded bg-slate-800 text-emerald-400 border border-emerald-500/30 text-xs font-mono font-bold">
                  ISO 27037 VALID
                </span>
              </div>

              {/* Estimate Summary Numbers */}
              <div className="space-y-3 font-mono">
                
                <div className="flex items-center justify-between p-3 rounded bg-slate-800/80">
                  <span className="text-xs text-slate-300 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-slate-400" /> Forensic Hours:
                  </span>
                  <span className="text-sm font-bold text-white">{estimate.estimatedHours} Hours</span>
                </div>

                <div className="flex items-center justify-between p-3 rounded bg-slate-800/80">
                  <span className="text-xs text-slate-300 flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-slate-400" /> Hourly Rate:
                  </span>
                  <span className="text-sm font-bold text-slate-200">${estimate.hourlyRate} / Hr</span>
                </div>

                <div className="flex items-center justify-between p-3 rounded bg-slate-800/80">
                  <span className="text-xs text-slate-300 flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> Turnaround SLA:
                  </span>
                  <span className="text-sm font-bold text-emerald-400">{estimate.turnaroundDays}</span>
                </div>

                {/* Total Cost Display Box */}
                <div className="p-4 rounded bg-slate-800 border border-slate-700 space-y-1">
                  <div className="text-[11px] text-slate-400 uppercase tracking-wider font-bold">Estimated Total Range:</div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-white">
                    ${estimate.estimatedTotal.toLocaleString()} <span className="text-xs font-normal text-slate-400">USD</span>
                  </div>
                  <div className="text-[10px] text-slate-400 pt-1">
                    Initial Engagement Retainer: <strong className="text-white">${estimate.initialRetainer.toLocaleString()}</strong>
                  </div>
                </div>

              </div>

              {/* Assigned Team Breakdown */}
              <div className="text-xs space-y-2">
                <span className="font-mono text-slate-400 uppercase text-[10px] block font-bold">Assigned Response Team:</span>
                <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
                  <span className="px-2 py-1 rounded bg-slate-800 text-slate-200 border border-slate-700">1x Lead Principal (EnCE)</span>
                  <span className="px-2 py-1 rounded bg-slate-800 text-slate-200 border border-slate-700">2x Senior Examiners</span>
                  {selection.incidentType === 'malware-reverse-engineering' && (
                    <span className="px-2 py-1 rounded bg-slate-800 text-amber-300 border border-slate-700">1x Malware Reverse Engineer</span>
                  )}
                </div>
              </div>

            </div>

            {/* Direct Scope Submission Form */}
            {!formSubmitted ? (
              <form onSubmit={handleBookingSubmit} className="space-y-3 pt-4 border-t border-slate-800">
                <div className="text-xs font-mono text-white font-bold uppercase tracking-wider">Lock In Scope & Request Engagement Letter:</div>
                <input
                  type="text"
                  required
                  placeholder="Law Firm / Company Name"
                  value={clientOrg}
                  onChange={(e) => setClientOrg(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded px-3 py-2 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-white font-sans"
                />
                <input
                  type="email"
                  required
                  placeholder="Counsel / Executive Work Email"
                  value={clientEmail}
                  onChange={(e) => setClientEmail(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded px-3 py-2 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-white font-sans"
                />
                <button
                  type="submit"
                  className="w-full py-3 rounded bg-white text-slate-900 font-bold text-xs hover:bg-slate-100 transition-all flex items-center justify-center gap-2 uppercase tracking-wider"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Request Form Engagement Letter</span>
                </button>
              </form>
            ) : (
              <div className="p-4 rounded bg-emerald-950/90 border border-emerald-500/50 text-emerald-300 text-xs font-mono space-y-2 animate-in fade-in">
                <div className="font-bold text-sm flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span>Scope Request Transmitted</span>
                </div>
                <p className="text-slate-300 font-sans text-xs">
                  An engagement proposal packet has been routed to <strong>{clientEmail}</strong>. An Aegis Senior Principal will contact you within 15 minutes.
                </p>
              </div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
};
