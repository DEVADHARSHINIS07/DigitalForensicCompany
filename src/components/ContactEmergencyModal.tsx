import React, { useState } from 'react';
import { SeverityLevel } from '../types';
import { 
  PhoneCall, 
  AlertTriangle, 
  ShieldAlert, 
  CheckCircle2, 
  Send, 
  Lock, 
  Clock, 
  FileCheck,
  X
} from 'lucide-react';

interface ContactEmergencyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactEmergencyModal: React.FC<ContactEmergencyModalProps> = ({ isOpen, onClose }) => {
  const [severity, setSeverity] = useState<SeverityLevel>('CRITICAL_BREACH');
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    organization: '',
    description: '',
    requiresPgp: false
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white forensic-border rounded p-6 sm:p-8 shadow-2xl text-slate-900">
        
        {/* Header */}
        <div className="flex items-start justify-between pb-4 border-b border-slate-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded bg-amber-100 border border-amber-300 flex items-center justify-center text-amber-800">
              <AlertTriangle className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900">24/7 Incident Dispatch Intake</h3>
              <span className="text-xs font-mono text-slate-600 font-bold">Direct Priority Router to On-Call Examiner</span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded text-slate-400 hover:text-slate-900 hover:bg-slate-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="mt-6 space-y-5 text-xs">
            
            {/* Severity Level Picker */}
            <div>
              <label className="block font-mono text-slate-900 uppercase font-bold mb-2">
                1. Incident Severity Classification:
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { id: 'CRITICAL_BREACH', label: 'Ransomware / Active Breach', badge: '15-Min SLA', color: 'bg-rose-50 border-rose-300 text-rose-900' },
                  { id: 'URGENT_LITIGATION', label: 'Litigation Subpoena', badge: '2-Hr SLA', color: 'bg-amber-50 border-amber-300 text-amber-900' },
                  { id: 'STANDARD_AUDIT', label: 'Scheduled Audit', badge: 'Same Day', color: 'bg-slate-100 border-slate-300 text-slate-900' },
                  { id: 'GENERAL_INQUIRY', label: 'General Scope Inquiry', badge: 'Normal', color: 'bg-slate-50 border-slate-200 text-slate-800' },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSeverity(item.id as SeverityLevel)}
                    className={`p-2.5 rounded border text-left transition-all ${
                      severity === item.id
                        ? `${item.color} font-bold shadow-sm`
                        : 'bg-white text-slate-600 forensic-border hover:bg-slate-50'
                    }`}
                  >
                    <div className="text-[11px] leading-tight">{item.label}</div>
                    <div className="text-[9px] font-mono mt-1 opacity-80 uppercase font-bold">{item.badge}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Form Fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-mono text-slate-600 font-bold mb-1">Full Name / Lead Counsel *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Attorney Sarah Jenkins"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-white forensic-border rounded px-3 py-2 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-slate-900 font-sans"
                />
              </div>

              <div>
                <label className="block font-mono text-slate-600 font-bold mb-1">Law Firm / Corporate Org *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Apex Legal LLP"
                  value={formData.organization}
                  onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                  className="w-full bg-white forensic-border rounded px-3 py-2 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-slate-900 font-sans"
                />
              </div>

              <div>
                <label className="block font-mono text-slate-600 font-bold mb-1">Work Email Address *</label>
                <input
                  type="email"
                  required
                  placeholder="s.jenkins@apexlegal.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-white forensic-border rounded px-3 py-2 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-slate-900 font-sans"
                />
              </div>

              <div>
                <label className="block font-mono text-slate-600 font-bold mb-1">Direct Phone Hotline *</label>
                <input
                  type="tel"
                  required
                  placeholder="+1 (555) 019-2834"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-white forensic-border rounded px-3 py-2 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-slate-900 font-sans"
                />
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block font-mono text-slate-600 font-bold mb-1">Incident Summary & Affected Systems:</label>
              <textarea
                rows={3}
                required
                placeholder="Describe compromised servers, suspected trade secret theft, or urgent court subpoena deadline..."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full bg-white forensic-border rounded p-3 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-slate-900 font-sans"
              />
            </div>

            {/* PGP Checkbox */}
            <div className="flex items-center gap-2 p-3 rounded bg-slate-50 forensic-border text-slate-800 font-mono text-[11px]">
              <input
                type="checkbox"
                id="pgpCheck"
                checked={formData.requiresPgp}
                onChange={(e) => setFormData({ ...formData, requiresPgp: e.target.checked })}
                className="accent-slate-900 rounded"
              />
              <label htmlFor="pgpCheck" className="cursor-pointer flex items-center gap-1.5 font-bold">
                <Lock className="w-3.5 h-3.5 text-slate-900" />
                <span>Encrypt response using CyberIntel Public PGP Key (Key ID: 0x88214FA9)</span>
              </label>
            </div>

            {/* Submit */}
            <div className="pt-2 flex items-center justify-between">
              <span className="text-[10px] font-mono text-slate-500 font-bold">
                Direct Toll-Free Line: <strong className="text-slate-900">+1 (800) 555-CYBER</strong>
              </span>

              <button
                type="submit"
                className="px-6 py-3 rounded bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider flex items-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>Transmit Priority Dispatch</span>
              </button>
            </div>

          </form>
        ) : (
          <div className="mt-8 py-8 px-6 rounded bg-emerald-50 border border-emerald-200 text-emerald-900 font-mono space-y-4 text-center animate-in fade-in">
            <div className="w-16 h-16 rounded-full bg-emerald-100 border border-emerald-300 flex items-center justify-center mx-auto text-emerald-800">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <h4 className="text-xl font-bold text-slate-900 font-sans">Emergency Dispatch Received</h4>
            <p className="text-xs text-slate-700 font-sans max-w-md mx-auto leading-relaxed">
              Ticket <strong>#DISPATCH-{Math.floor(100000 + Math.random() * 900000)}</strong> generated. A CyberIntel Senior Forensic Examiner has been paged and will call <strong>{formData.phone}</strong> within 15 minutes.
            </p>

            <div className="pt-4">
              <button
                onClick={handleReset}
                className="px-6 py-2.5 rounded bg-slate-900 text-white font-bold text-xs hover:bg-slate-800 transition-colors uppercase tracking-wider"
              >
                Close Dispatch Window
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
