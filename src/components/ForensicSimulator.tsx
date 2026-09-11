import React, { useState } from 'react';
import { INCIDENT_SCENARIOS } from '../data/forensicsData';
import { IncidentScenario } from '../types';
import { 
  Cpu, 
  Terminal, 
  FileCode, 
  Search, 
  CheckCircle2, 
  AlertTriangle, 
  ShieldAlert, 
  Clock, 
  FileText, 
  Download, 
  Layers, 
  Filter,
  ArrowRight,
  Sparkles,
  Lock,
  ExternalLink
} from 'lucide-react';

interface ForensicSimulatorProps {
  onNavigateToHashTool: () => void;
}

export const ForensicSimulator: React.FC<ForensicSimulatorProps> = ({ onNavigateToHashTool }) => {
  const [selectedScenarioId, setSelectedScenarioId] = useState<string>(INCIDENT_SCENARIOS[0].id);
  const [activeTab, setActiveTab] = useState<'artifacts' | 'timeline' | 'report'>('artifacts');
  const [selectedArtifactId, setSelectedArtifactId] = useState<string>(INCIDENT_SCENARIOS[0].evidenceItems[0].id);
  const [timelineSearch, setTimelineSearch] = useState<string>('');
  const [timelineSeverityFilter, setTimelineSeverityFilter] = useState<string>('all');
  const [exportNotice, setExportNotice] = useState<string | null>(null);

  const scenario = INCIDENT_SCENARIOS.find(s => s.id === selectedScenarioId) || INCIDENT_SCENARIOS[0];
  const activeArtifact = scenario.evidenceItems.find(item => item.id === selectedArtifactId) || scenario.evidenceItems[0];

  const handleScenarioChange = (id: string) => {
    setSelectedScenarioId(id);
    const newScenario = INCIDENT_SCENARIOS.find(s => s.id === id);
    if (newScenario && newScenario.evidenceItems.length > 0) {
      setSelectedArtifactId(newScenario.evidenceItems[0].id);
    }
  };

  const handleExportReport = () => {
    setExportNotice(`Forensic Report #${scenario.id.toUpperCase()}-COURT-READY successfully generated with MD5/SHA256 digital signature.`);
    setTimeout(() => {
      setExportNotice(null);
    }, 4000);
  };

  const filteredTimeline = scenario.reconstructionTimeline.filter(item => {
    const matchesSev = timelineSeverityFilter === 'all' || item.severity === timelineSeverityFilter;
    const matchesSearch = item.event.toLowerCase().includes(timelineSearch.toLowerCase()) ||
                          item.source.toLowerCase().includes(timelineSearch.toLowerCase());
    return matchesSev && matchesSearch;
  });

  return (
    <section id="simulator" className="py-20 bg-white border-b forensic-border relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-200 pb-8">
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Interactive Forensic Workbench</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
              Live Investigation & Artifact Analysis
            </h2>
            <p className="mt-2 text-slate-600 text-sm max-w-2xl">
              Experience how CyberIntel examiners analyze volatile RAM captures, extract NTFS file system artifacts, trace network C2 channels, and reconstruct breach chronologies.
            </p>
          </div>

          {/* Scenario Picker Selector */}
          <div className="flex flex-col gap-2">
            <label className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider">Select Case Scenario:</label>
            <div className="flex items-center gap-2">
              {INCIDENT_SCENARIOS.map((sc) => (
                <button
                  key={sc.id}
                  onClick={() => handleScenarioChange(sc.id)}
                  className={`px-3 py-2 rounded text-xs font-bold uppercase tracking-wider transition-all ${
                    selectedScenarioId === sc.id
                      ? 'bg-slate-900 text-white shadow-sm'
                      : 'bg-slate-100 text-slate-700 forensic-border hover:bg-slate-200'
                  }`}
                >
                  {sc.title.split(':')[0]}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Notification Banner */}
        {exportNotice && (
          <div className="mt-4 p-4 rounded bg-emerald-100 border border-emerald-200 text-emerald-900 text-xs font-mono flex items-center justify-between animate-in fade-in">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-700" />
              <span className="font-bold">{exportNotice}</span>
            </div>
            <span className="text-emerald-800 text-[10px] font-bold uppercase tracking-wider">Signed ISO 27037</span>
          </div>
        )}

        {/* Main Workbench Layout */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Left Column - Scenario Details & Evidence Items (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            
            {/* Scenario Overview Card */}
            <div className="rounded bg-slate-50 forensic-border p-5 space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-900 border border-amber-200 text-[10px] font-mono font-bold uppercase">
                  {scenario.difficulty} Threat Level
                </span>
                <span className="text-xs font-mono font-bold text-slate-500">{scenario.category}</span>
              </div>

              <h3 className="text-lg font-bold text-slate-900">{scenario.title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{scenario.description}</p>

              {/* Initial Alert */}
              <div className="p-3 rounded bg-white forensic-border text-xs font-mono space-y-1">
                <div className="text-amber-800 font-bold flex items-center gap-1.5">
                  <ShieldAlert className="w-3.5 h-3.5" /> Initial SIEM Alert:
                </div>
                <div className="text-slate-700 text-[11px] leading-snug">{scenario.initialAlert}</div>
              </div>

              {/* Suspected Attack Vector */}
              <div className="text-xs text-slate-500 space-y-1">
                <span className="font-mono font-bold uppercase text-[10px] text-slate-400">Suspected Vector:</span>
                <p className="text-slate-800 font-bold">{scenario.suspectedVector}</p>
              </div>
            </div>

            {/* Evidence Artifact Selector List */}
            <div className="rounded bg-slate-50 forensic-border p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5" /> Seized Evidence ({scenario.evidenceItems.length})
                </h4>
              </div>

              <div className="space-y-2">
                {scenario.evidenceItems.map((item) => {
                  const isSelected = item.id === selectedArtifactId;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        setSelectedArtifactId(item.id);
                        setActiveTab('artifacts');
                      }}
                      className={`w-full text-left p-3 rounded transition-all ${
                        isSelected
                          ? 'bg-slate-900 text-white font-bold shadow-sm'
                          : 'bg-white forensic-border text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs">{item.name}</span>
                        <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${
                          isSelected ? 'bg-slate-800 text-slate-200' : 'bg-slate-100 text-slate-600'
                        }`}>
                          {item.type}
                        </span>
                      </div>
                      <div className={`text-[11px] line-clamp-1 ${isSelected ? 'text-slate-300' : 'text-slate-500'}`}>
                        {item.rawSnippet.substring(0, 50)}...
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Right Column - Interactive Workbench Inspector Screen (8 cols) */}
          <div className="lg:col-span-8">
            <div className="rounded bg-white forensic-border overflow-hidden shadow-sm flex flex-col h-full min-h-[500px]">
              
              {/* Workbench Tab Bar */}
              <div className="flex items-center justify-between px-4 py-3 bg-slate-100 border-b border-slate-200">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setActiveTab('artifacts')}
                    className={`px-3 py-1.5 rounded text-xs font-mono font-bold transition-colors flex items-center gap-1.5 uppercase ${
                      activeTab === 'artifacts'
                        ? 'bg-slate-900 text-white'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200'
                    }`}
                  >
                    <FileCode className="w-3.5 h-3.5" />
                    <span>Raw Artifact Inspector</span>
                  </button>

                  <button
                    onClick={() => setActiveTab('timeline')}
                    className={`px-3 py-1.5 rounded text-xs font-mono font-bold transition-colors flex items-center gap-1.5 uppercase ${
                      activeTab === 'timeline'
                        ? 'bg-slate-900 text-white'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200'
                    }`}
                  >
                    <Clock className="w-3.5 h-3.5" />
                    <span>Reconstruction Timeline</span>
                  </button>

                  <button
                    onClick={() => setActiveTab('report')}
                    className={`px-3 py-1.5 rounded text-xs font-mono font-bold transition-colors flex items-center gap-1.5 uppercase ${
                      activeTab === 'report'
                        ? 'bg-slate-900 text-white'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200'
                    }`}
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>Forensic Report Preview</span>
                  </button>
                </div>

                <div className="hidden sm:flex items-center gap-2">
                  <button
                    onClick={onNavigateToHashTool}
                    className="text-[11px] font-mono text-slate-900 font-bold hover:underline flex items-center gap-1"
                  >
                    <ExternalLink className="w-3 h-3" />
                    <span>Verify Hash Integrity</span>
                  </button>
                </div>
              </div>

              {/* Tab Content 1: Raw Artifact Inspector */}
              {activeTab === 'artifacts' && (
                <div className="p-6 space-y-6 flex-1 bg-white">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                        <FileCode className="w-4 h-4 text-slate-900" />
                        <span>{activeArtifact.name}</span>
                      </h4>
                      <span className="text-xs font-mono text-slate-500">Type: {activeArtifact.type}</span>
                    </div>

                    <button
                      onClick={onNavigateToHashTool}
                      className="px-3 py-1.5 rounded bg-slate-900 text-white text-xs font-mono font-bold hover:bg-slate-800 transition-colors"
                    >
                      Compute SHA-256 Hash
                    </button>
                  </div>

                  {/* Code / Hex Snippet Display Box */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs font-mono text-slate-500 font-bold">
                      <span>HEX & ASCII STREAM DECODE</span>
                      <span className="text-emerald-700">WRITE-BLOCKER ACTIVE</span>
                    </div>
                    <pre className="p-4 rounded bg-slate-900 text-slate-100 text-xs font-mono overflow-x-auto whitespace-pre-wrap leading-relaxed selection:bg-slate-700">
                      {activeArtifact.rawSnippet}
                    </pre>
                  </div>

                  {/* Forensic Examiner Annotation Box */}
                  <div className="p-4 rounded bg-slate-50 forensic-border space-y-2">
                    <div className="text-xs font-mono text-slate-900 font-bold uppercase tracking-wider flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 text-slate-900" />
                      <span>Examiner Forensic Discovery & Annotation:</span>
                    </div>
                    <p className="text-xs text-slate-700 leading-relaxed font-sans font-medium">
                      {activeArtifact.forensicAnnotation}
                    </p>
                  </div>

                  <div className="pt-2 flex items-center justify-between text-xs text-slate-500 font-mono">
                    <span>Evidence Key ID: {activeArtifact.id}</span>
                    <span className="text-slate-400">RAM & Disk Preservation Compliant</span>
                  </div>
                </div>
              )}

              {/* Tab Content 2: Reconstruction Timeline */}
              {activeTab === 'timeline' && (
                <div className="p-6 space-y-4 flex-1 bg-white">
                  
                  {/* Filter & Search Bar */}
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pb-3 border-b border-slate-200">
                    <div className="relative w-full sm:w-64">
                      <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={timelineSearch}
                        onChange={(e) => setTimelineSearch(e.target.value)}
                        placeholder="Search timeline events..."
                        className="w-full bg-white forensic-border rounded pl-8 pr-3 py-1.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-slate-900"
                      />
                    </div>

                    <div className="flex items-center gap-2 w-full sm:w-auto">
                      <Filter className="w-3.5 h-3.5 text-slate-400" />
                      <select
                        value={timelineSeverityFilter}
                        onChange={(e) => setTimelineSeverityFilter(e.target.value)}
                        className="bg-white forensic-border rounded px-2.5 py-1.5 text-xs text-slate-800 focus:outline-none focus:border-slate-900 font-mono font-bold"
                      >
                        <option value="all">All Severities</option>
                        <option value="critical">Critical Only</option>
                        <option value="high">High Only</option>
                        <option value="medium">Medium Only</option>
                      </select>
                    </div>
                  </div>

                  {/* Vertical Timeline List */}
                  <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2">
                    {filteredTimeline.map((item, idx) => (
                      <div
                        key={idx}
                        className="p-3.5 rounded bg-slate-50 forensic-border flex items-start gap-3 hover:border-slate-400 transition-colors"
                      >
                        <div className="shrink-0 mt-0.5">
                          {item.severity === 'critical' ? (
                            <div className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse"></div>
                          ) : item.severity === 'high' ? (
                            <div className="w-2.5 h-2.5 rounded-full bg-amber-500"></div>
                          ) : (
                            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500"></div>
                          )}
                        </div>

                        <div className="flex-1 space-y-1">
                          <div className="flex items-center justify-between text-xs font-mono">
                            <span className="text-slate-900 font-bold">{item.timestamp}</span>
                            <span className="text-slate-500 text-[10px]">{item.source}</span>
                          </div>
                          <p className="text-xs text-slate-800 font-sans font-semibold">{item.event}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                </div>
              )}

              {/* Tab Content 3: Forensic Report Preview */}
              {activeTab === 'report' && (
                <div className="p-6 space-y-6 flex-1 bg-white">
                  <div className="p-6 rounded bg-slate-50 forensic-border space-y-4 font-mono text-xs">
                    <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                      <div>
                        <div className="text-slate-900 font-bold text-sm">AEGIS FORENSICS - EXPERT AFFIDAVIT SUMMARY</div>
                        <div className="text-slate-500 text-[11px]">CASE REF: {scenario.id.toUpperCase()}-2026-EVID</div>
                      </div>
                      <span className="px-2.5 py-1 rounded bg-emerald-100 text-emerald-800 border border-emerald-200 text-[10px] font-bold">
                        COURT ADMISSIBLE
                      </span>
                    </div>

                    <div className="space-y-2 text-slate-800">
                      <div className="text-slate-900 font-bold uppercase">1. Executive Root Cause Finding:</div>
                      <p className="font-sans text-xs text-slate-700 leading-relaxed bg-white p-3 rounded forensic-border font-medium">
                        {scenario.rootCause}
                      </p>
                    </div>

                    <div className="space-y-2 text-slate-800">
                      <div className="text-slate-900 font-bold uppercase">2. Recommended Remediation Directives:</div>
                      <ul className="space-y-1.5 font-sans text-xs">
                        {scenario.mitigationSteps.map((step, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                            <span className="text-slate-800 font-medium">{step}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-3 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-500">
                      <span>Lead Examiner: Dr. Marcus Vance, Ph.D., EnCE</span>
                      <span>Digital Seal: Verified SHA-256</span>
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <button
                      onClick={handleExportReport}
                      className="px-5 py-2.5 rounded bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs shadow transition-all flex items-center gap-2 uppercase tracking-wider"
                    >
                      <Download className="w-4 h-4" />
                      <span>Generate Signed PDF Report</span>
                    </button>
                  </div>
                </div>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
