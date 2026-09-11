import React, { useState } from 'react';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Lock, 
  Clock, 
  ChevronDown, 
  ChevronUp, 
  ShieldCheck, 
  Send, 
  CheckCircle2 
} from 'lucide-react';

interface ContactSectionProps {
  onOpenEmergencyModal: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onOpenEmergencyModal }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [sentMessage, setSentMessage] = useState<boolean>(false);

  const faqs = [
    {
      q: 'How quickly can CyberIntel Solutions deploy to an active ransomware incident?',
      a: 'Our emergency incident response teams deploy remotely within 15 minutes globally, and can be on-site at major financial hubs in Washington D.C., New York, San Francisco, Austin, and London within 2 to 4 hours.'
    },
    {
      q: 'Are your digital forensic reports admissible in US Federal & State Courts?',
      a: 'Yes. Every disk image, memory capture, and log analysis performed by CyberIntel Solutions adheres strictly to Federal Rules of Evidence (FRE) Rule 702 and ISO/IEC 27037 standards, supported by sworn expert witness affidavits.'
    },
    {
      q: 'What is your process for maintaining evidence Chain of Custody?',
      a: 'We utilize hardware write-blockers during acquisition, generate cryptographic SHA-256 and MD5 hashes immediately upon capture, and store physical media inside Faraday-shielded, biometrically monitored air-gapped lockers.'
    },
    {
      q: 'Can you recover deleted chats or data after an anti-forensic wipe program was executed?',
      a: 'In over 85% of cases, yes. Even when anti-forensic tools (e.g. SDelete or CCleaner) are run, unallocated Master File Table (MFT) records, VSS shadow copies, registry Shimcache, and SQLite database fragments remain recoverable.'
    }
  ];

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSentMessage(true);
    setTimeout(() => setSentMessage(false), 5000);
  };

  return (
    <section id="contact" className="py-20 bg-slate-50 border-b forensic-border relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Inquiries & Lab HQ</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            Contact CyberIntel Solutions
          </h2>
          <p className="text-slate-600 text-sm leading-relaxed">
            Reach our intake team for forensic scope evaluations, eDiscovery consultations, or expert witness engagements.
          </p>
        </div>

        {/* 2-Column Contact Layout */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column - Locations & Direct Phone Info (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="rounded bg-white forensic-border p-6 space-y-6 shadow-sm">
              <h3 className="text-base font-bold text-slate-900 border-b border-slate-200 pb-3">
                Global Forensic Cleanroom Hubs
              </h3>

              <div className="space-y-4 text-xs font-mono text-slate-700">
                
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded bg-slate-100 text-slate-900 border forensic-border mt-0.5">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="text-slate-900 block font-sans text-sm font-bold">Primary Air-Gapped Lab (HQ)</strong>
                    <span>1100 Pennsylvania Ave NW, Suite 800</span>
                    <span className="block text-slate-500">Washington, D.C. 20004</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 rounded bg-slate-100 text-slate-900 border forensic-border mt-0.5">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="text-slate-900 block font-sans text-sm font-bold">24/7 Hotline & Dispatch</strong>
                    <span className="text-slate-900 font-bold">+1 (800) 555-CYBER</span>
                    <span className="block text-slate-500 text-[10px] uppercase font-bold">Toll-Free Emergency Line</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 rounded bg-slate-100 text-slate-900 border forensic-border mt-0.5">
                    <Lock className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="text-slate-900 block font-sans text-sm font-bold">Encrypted PGP Intake</strong>
                    <span className="text-slate-700">intake@cyberintelsolutions.com</span>
                    <span className="block text-slate-500 text-[10px] font-bold">Key Fingerprint: 8821 4FA9 09A1 B120</span>
                  </div>
                </div>

              </div>

              {/* Regional Hubs Tags */}
              <div className="pt-4 border-t border-slate-200 space-y-2">
                <span className="text-[10px] font-mono text-slate-500 uppercase block font-bold">Regional Dispatch Locations:</span>
                <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
                  <span className="px-2.5 py-1 rounded bg-slate-100 text-slate-800 border forensic-border font-bold">New York (NYC)</span>
                  <span className="px-2.5 py-1 rounded bg-slate-100 text-slate-800 border forensic-border font-bold">Austin (TX)</span>
                  <span className="px-2.5 py-1 rounded bg-slate-100 text-slate-800 border forensic-border font-bold">San Francisco</span>
                  <span className="px-2.5 py-1 rounded bg-slate-100 text-slate-800 border forensic-border font-bold">London (UK)</span>
                </div>
              </div>

            </div>

            {/* Emergency Hotline Trigger Box */}
            <div className="rounded bg-slate-900 text-white p-6 space-y-3 shadow-sm">
              <h4 className="text-sm font-bold text-amber-400 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-amber-400" /> Active Data Breach or Subpoena Deadline?
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Do not wait. Bypassing standard intake forms routes your incident directly to our on-call forensic examiners.
              </p>
              <button
                onClick={onOpenEmergencyModal}
                className="w-full py-2.5 rounded bg-white text-slate-900 font-bold text-xs hover:bg-slate-100 transition-colors uppercase tracking-wider"
              >
                Trigger 15-Minute Emergency Response
              </button>
            </div>

          </div>

          {/* Right Column - FAQ Accordion & General Inquiry Form (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* General Inquiry Form */}
            <div className="rounded bg-white forensic-border p-6 space-y-4 shadow-sm">
              <h3 className="text-base font-bold text-slate-900 border-b border-slate-200 pb-3">
                General Litigation & Forensic Consultation
              </h3>

              {sentMessage ? (
                <div className="p-4 rounded bg-emerald-950/90 border border-emerald-500/50 text-emerald-300 text-xs font-mono flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Thank you. Your consultation request has been routed to our practice principals.</span>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-3 text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      required
                      placeholder="Your Name"
                      className="w-full bg-white forensic-border rounded px-3 py-2 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-slate-900 font-sans"
                    />
                    <input
                      type="email"
                      required
                      placeholder="Work Email"
                      className="w-full bg-white forensic-border rounded px-3 py-2 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-slate-900 font-sans"
                    />
                  </div>

                  <input
                    type="text"
                    required
                    placeholder="Organization / Law Firm Name"
                    className="w-full bg-white forensic-border rounded px-3 py-2 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-slate-900 font-sans"
                  />

                  <textarea
                    rows={3}
                    required
                    placeholder="Provide brief details regarding scope, timeline, or expert witness requirements..."
                    className="w-full bg-white forensic-border rounded p-3 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-slate-900 font-sans"
                  />

                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs transition-colors flex items-center gap-2 uppercase tracking-wider shadow-sm"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Send Consultation Request</span>
                  </button>
                </form>
              )}
            </div>

            {/* FAQ Accordion */}
            <div className="rounded bg-white forensic-border p-6 space-y-4 shadow-sm">
              <h3 className="text-xs font-mono text-slate-900 font-bold uppercase tracking-wider">
                Frequently Asked Forensic Questions
              </h3>

              <div className="space-y-3">
                {faqs.map((faq, index) => {
                  const isOpen = openFaq === index;
                  return (
                    <div key={index} className="rounded bg-slate-50 forensic-border overflow-hidden">
                      <button
                        onClick={() => setOpenFaq(isOpen ? null : index)}
                        className="w-full p-3.5 text-left text-xs font-bold text-slate-900 flex items-center justify-between gap-3 focus:outline-none hover:text-slate-700 transition-colors"
                      >
                        <span>{faq.q}</span>
                        {isOpen ? <ChevronUp className="w-4 h-4 text-slate-900 shrink-0" /> : <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />}
                      </button>

                      {isOpen && (
                        <div className="px-3.5 pb-3.5 pt-0 text-xs text-slate-600 leading-relaxed border-t border-slate-200 mt-1">
                          {faq.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
