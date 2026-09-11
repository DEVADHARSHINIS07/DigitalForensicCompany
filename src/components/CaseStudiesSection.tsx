import React, { useState } from 'react';
import { CASE_STUDIES } from '../data/forensicsData';
import { CaseStudy } from '../types';
import { 
  Search, 
  CheckCircle2, 
  ChevronDown, 
  ChevronUp, 
  Clock, 
  Award, 
  ShieldAlert, 
  FileCode, 
  ArrowRight,
  Filter
} from 'lucide-react';

export const CaseStudiesSection: React.FC = () => {
  const [selectedIndustry, setSelectedIndustry] = useState<string>('all');
  const [expandedCaseId, setExpandedCaseId] = useState<string>(CASE_STUDIES[0].id);

  const filteredCases = CASE_STUDIES.filter((cs) => {
    if (selectedIndustry === 'all') return true;
    return cs.clientIndustry.toLowerCase().includes(selectedIndustry.toLowerCase());
  });

  return (
    <section id="case-studies" className="py-20 bg-slate-50 border-b forensic-border relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Case Archive & Precedents</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            Digital Forensic Case Studies
          </h2>
          <p className="text-slate-600 text-sm leading-relaxed">
            Examine real-world forensic investigations where Aegis evidence collection influenced Federal Court injunctions, prevented regulatory fines, and recovered stolen assets.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="mt-8 flex justify-center items-center gap-2 flex-wrap">
          {[
            { id: 'all', label: 'All Industries' },
            { id: 'Healthcare', label: 'Healthcare Network' },
            { id: 'Defense', label: 'Defense & Aerospace' },
            { id: 'Real Estate', label: 'Financial & Real Estate' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setSelectedIndustry(item.id)}
              className={`px-4 py-2 rounded text-xs font-bold transition-all ${
                selectedIndustry === item.id
                  ? 'bg-teal-950 text-white shadow-sm'
                  : 'bg-white text-slate-700 forensic-border hover:bg-teal-50 hover:text-teal-950'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Case Studies List */}
        <div className="mt-10 space-y-4">
          {filteredCases.map((caseStudy) => {
            const isExpanded = expandedCaseId === caseStudy.id;
            return (
              <div
                key={caseStudy.id}
                className={`rounded forensic-border bg-white transition-all duration-200 overflow-hidden ${
                  isExpanded ? 'shadow-md' : 'hover:border-slate-300'
                }`}
              >
                {/* Accordion Header */}
                <button
                  onClick={() => setExpandedCaseId(isExpanded ? '' : caseStudy.id)}
                  className="w-full text-left p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 focus:outline-none"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded bg-slate-100 text-slate-800 border forensic-border text-[10px] font-mono font-bold uppercase">
                        {caseStudy.clientIndustry}
                      </span>
                      <span className="text-xs font-mono text-amber-700 font-bold">{caseStudy.threatType}</span>
                    </div>
                    <h3 className="text-lg font-bold text-slate-900">
                      {caseStudy.title}
                    </h3>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
                    <div className="text-right font-mono text-xs">
                      <span className="block text-emerald-800 font-bold">{caseStudy.timeToResolve}</span>
                      <span className="text-[10px] text-slate-500 font-bold uppercase">Turnaround Time</span>
                    </div>

                    <div className="w-8 h-8 rounded bg-slate-100 flex items-center justify-center text-slate-700">
                      {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                    </div>
                  </div>
                </button>

                {/* Accordion Expanded Content */}
                {isExpanded && (
                  <div className="p-6 pt-0 border-t forensic-border bg-slate-50/50 space-y-6 animate-in fade-in duration-200">
                    
                    {/* Summary & Challenge */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs mt-6">
                      <div className="p-4 rounded bg-white forensic-border">
                        <span className="font-mono text-slate-900 font-bold uppercase block mb-1">Investigation Summary:</span>
                        <p className="text-slate-600 leading-relaxed">{caseStudy.summary}</p>
                      </div>

                      <div className="p-4 rounded bg-white forensic-border">
                        <span className="font-mono text-slate-900 font-bold uppercase block mb-1">Primary Challenge & Mandate:</span>
                        <p className="text-slate-600 leading-relaxed">{caseStudy.challenge}</p>
                      </div>
                    </div>

                    {/* Investigation Phases */}
                    <div className="space-y-3">
                      <h4 className="text-xs font-mono uppercase text-slate-900 font-bold">Forensic Investigation Phases:</h4>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        {caseStudy.investigationSteps.map((step, idx) => (
                          <div key={idx} className="p-4 rounded bg-white forensic-border space-y-2">
                            <span className="text-[10px] font-mono font-bold text-slate-900 px-2 py-0.5 rounded bg-slate-100 border forensic-border uppercase">
                              {step.phase}
                            </span>
                            <p className="text-xs text-slate-600 leading-normal">{step.description}</p>
                            <div className="text-[11px] font-mono text-emerald-800 pt-1 border-t border-slate-100 font-bold">
                              <strong>Finding:</strong> {step.findings}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Evidence & Legal Outcome */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                      
                      <div className="p-4 rounded bg-white forensic-border space-y-2">
                        <h4 className="text-xs font-mono uppercase text-slate-900 font-bold flex items-center gap-1.5">
                          <FileCode className="w-3.5 h-3.5 text-slate-900" /> Seized Evidence Artifacts
                        </h4>
                        <ul className="space-y-1 text-xs text-slate-600 font-mono">
                          {caseStudy.evidenceArtifacts.map((art, i) => (
                            <li key={i} className="flex items-start gap-1.5">
                              <span className="text-slate-900">•</span>
                              <span className="truncate">{art}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="p-4 rounded bg-slate-900 text-white space-y-2">
                        <h4 className="text-xs font-mono uppercase text-emerald-400 font-bold flex items-center gap-1.5">
                          <Award className="w-3.5 h-3.5 text-emerald-400" /> Courtroom / Business Impact
                        </h4>
                        <p className="text-xs text-slate-200 leading-relaxed font-sans font-medium">
                          {caseStudy.legalOutcome}
                        </p>
                      </div>

                    </div>

                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
