import React, { useState } from 'react';
import { EXPERT_TEAM } from '../data/forensicsData';
import { ForensicExpert } from '../types';
import { Scale, Award, FileText, CheckCircle2, UserCheck, Shield } from 'lucide-react';

export const ExpertTeamSection: React.FC = () => {
  const [selectedExpertModal, setSelectedExpertModal] = useState<ForensicExpert | null>(null);

  return (
    <section id="experts" className="py-20 bg-white border-b forensic-border relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Sworn Expert Witnesses</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            Certified Forensic Principals & Courtroom Experts
          </h2>
          <p className="text-slate-600 text-sm leading-relaxed">
            Our lead examiners carry top industry certifications and have provided expert testimony in over 300 Federal, State, and International arbitration matters.
          </p>
        </div>

        {/* Team Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {EXPERT_TEAM.map((expert) => (
            <div
              key={expert.id}
              className="rounded bg-slate-50 forensic-border p-6 flex flex-col justify-between hover:border-slate-400 transition-all duration-200 shadow-sm group"
            >
              <div>
                
                {/* Avatar & Badges */}
                <div className="flex items-center gap-4 mb-4">
                  <div className="relative w-16 h-16 rounded overflow-hidden forensic-border shrink-0 bg-white">
                    <img
                      src={expert.avatarUrl}
                      alt={expert.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">
                      {expert.name}
                    </h3>
                    <p className="text-xs text-slate-600 font-mono font-bold">{expert.title}</p>
                  </div>
                </div>

                {/* Experience Metrics */}
                <div className="grid grid-cols-2 gap-2 my-4 py-3 border-y border-slate-200 text-center font-mono text-xs">
                  <div className="bg-white p-2 rounded forensic-border">
                    <span className="block text-slate-900 font-bold">{expert.yearsExperience}+ Years</span>
                    <span className="text-[10px] text-slate-500 font-bold uppercase">Experience</span>
                  </div>
                  <div className="bg-white p-2 rounded forensic-border">
                    <span className="block text-emerald-800 font-bold">{expert.testimonyCount} Cases</span>
                    <span className="text-[10px] text-slate-500 font-bold uppercase">Testimonies</span>
                  </div>
                </div>

                {/* Credentials Pills */}
                <div className="space-y-2">
                  <span className="text-[10px] font-mono font-bold text-slate-500 uppercase block">Certifications & Credentials:</span>
                  <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
                    {expert.credentials.map((cred, idx) => (
                      <span key={idx} className="px-2 py-0.5 rounded bg-white text-slate-900 forensic-border font-bold">
                        {cred}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bio Snippet */}
                <p className="mt-4 text-xs text-slate-600 leading-relaxed line-clamp-3">
                  {expert.bio}
                </p>

              </div>

              {/* Action Button */}
              <div className="mt-6 pt-4 border-t border-slate-200">
                <button
                  onClick={() => setSelectedExpertModal(expert)}
                  className="w-full py-2.5 rounded bg-white forensic-border hover:bg-slate-100 text-slate-800 text-xs font-bold transition-colors flex items-center justify-center gap-2 uppercase tracking-wider"
                >
                  <FileText className="w-3.5 h-3.5 text-slate-900" />
                  <span>View Qualification CV</span>
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Qualification Modal */}
        {selectedExpertModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
            <div className="relative w-full max-w-xl bg-white forensic-border rounded p-6 sm:p-8 text-slate-900 shadow-2xl space-y-6">
              
              <div className="flex items-start justify-between pb-4 border-b border-slate-200">
                <div className="flex items-center gap-3">
                  <img
                    src={selectedExpertModal.avatarUrl}
                    alt={selectedExpertModal.name}
                    className="w-12 h-12 rounded object-cover forensic-border"
                  />
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">{selectedExpertModal.name}</h3>
                    <p className="text-xs font-mono text-slate-600 font-bold">{selectedExpertModal.title}</p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedExpertModal(null)}
                  className="text-slate-400 hover:text-slate-900 text-xl font-bold"
                >
                  &times;
                </button>
              </div>

              <div className="space-y-4 text-xs text-slate-600">
                <div>
                  <h4 className="font-mono text-slate-900 font-bold uppercase mb-1">Biography & Courtroom Background</h4>
                  <p className="leading-relaxed text-sm text-slate-800">{selectedExpertModal.bio}</p>
                </div>

                <div className="p-4 rounded bg-slate-50 forensic-border space-y-2">
                  <h4 className="font-mono text-emerald-800 font-bold uppercase flex items-center gap-1.5">
                    <Scale className="w-4 h-4 text-emerald-700" /> Courtroom Testimony History
                  </h4>
                  <div className="grid grid-cols-2 gap-2 text-slate-800 font-mono font-bold">
                    <div>Sworn Affidavits Filed: <strong>{selectedExpertModal.testimonyCount}</strong></div>
                    <div>FRE Rule 702 Status: <strong className="text-emerald-800">QUALIFIED</strong></div>
                  </div>
                </div>

                <div>
                  <h4 className="font-mono text-slate-500 font-bold uppercase mb-1">Primary Specialization</h4>
                  <p className="font-mono text-slate-900 font-bold">{selectedExpertModal.specialization}</p>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 flex justify-end">
                <button
                  onClick={() => setSelectedExpertModal(null)}
                  className="px-5 py-2 rounded bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider"
                >
                  Close Qualification
                </button>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
};
