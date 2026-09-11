import React, { useState } from 'react';
import { SERVICES_DATA } from '../data/forensicsData';
import { ForensicService } from '../types';
import { 
  HardDrive, 
  ShieldAlert, 
  Cloud, 
  Scale, 
  UserCheck, 
  Code, 
  CheckCircle2, 
  ArrowRight, 
  Search, 
  Clock, 
  Award,
  FileCheck,
  ChevronRight
} from 'lucide-react';

interface ServicesSectionProps {
  onSelectServiceForScope: (serviceId: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectServiceForScope }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeModalService, setActiveModalService] = useState<ForensicService | null>(null);

  const iconMap: Record<string, React.FC<{ className?: string }>> = {
    HardDrive,
    ShieldAlert,
    Cloud,
    Scale,
    UserCheck,
    Code
  };

  const categories = [
    { id: 'all', label: 'All Services' },
    { id: 'digital_forensics', label: 'Computer & Mobile' },
    { id: 'incident_response', label: 'Ransomware Response' },
    { id: 'cloud_ediscovery', label: 'Cloud & eDiscovery' },
    { id: 'expert_witness', label: 'Expert Witness' }
  ];

  const filteredServices = SERVICES_DATA.filter((service) => {
    const matchesCategory = selectedCategory === 'all' || service.category === selectedCategory;
    const matchesSearch = service.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          service.shortDesc.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          service.keyFeatures.some(f => f.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="services" className="py-20 bg-slate-50 border-b forensic-border relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Lab Capabilities</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            Certified Digital Evidence Services
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Every digital artifact gathered by Aegis complies strictly with Federal Rules of Evidence (FRE) Rule 702 and ISO/IEC 27037 chain of custody standards.
          </p>
        </div>

        {/* Filters & Search Row */}
        <div className="mt-10 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          
          {/* Category Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded text-xs font-bold uppercase tracking-wider transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-teal-950 text-white shadow-sm'
                    : 'bg-white text-slate-700 hover:text-teal-900 hover:bg-teal-50/60 border border-slate-300'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search services or tools..."
              className="w-full bg-white forensic-border rounded pl-9 pr-4 py-2 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-slate-900 transition-colors font-sans"
            />
          </div>

        </div>

        {/* Services Grid */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service) => {
            const IconComponent = iconMap[service.iconName] || HardDrive;
            return (
              <div
                key={service.id}
                className="group relative rounded bg-white forensic-border hover:border-slate-400 p-6 transition-all shadow-sm flex flex-col justify-between"
              >
                <div>
                  
                  {/* Top Bar Icon & Badge */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded bg-slate-900 text-white flex items-center justify-center font-bold">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <div className="flex items-center gap-1 text-[10px] font-mono text-emerald-800 bg-emerald-100 border border-emerald-200 px-2 py-0.5 rounded font-bold">
                      <Award className="w-3 h-3" />
                      <span>Court Admissible</span>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-slate-700 transition-colors">
                    {service.title}
                  </h3>

                  {/* Short Description */}
                  <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                    {service.shortDesc}
                  </p>

                  {/* Key Features List */}
                  <div className="mt-4 space-y-1.5 pt-4 border-t border-slate-100">
                    {service.keyFeatures.slice(0, 3).map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                        <CheckCircle2 className="w-3.5 h-3.5 text-slate-900 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>

                </div>

                {/* Footer Meta & Actions */}
                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-1 text-[11px] font-mono text-slate-500">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    <span>SLA: {service.typicalTurnaround}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setActiveModalService(service)}
                      className="px-3 py-1.5 rounded bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition-colors"
                    >
                      Details
                    </button>
                    <button
                      onClick={() => onSelectServiceForScope(service.id)}
                      className="px-3 py-1.5 rounded bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-colors flex items-center gap-1 uppercase tracking-wider"
                    >
                      <span>Scope</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

        {/* Detailed Service Modal */}
        {activeModalService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white forensic-border rounded-lg p-6 sm:p-8 shadow-2xl text-slate-900">
              
              <div className="flex items-start justify-between pb-4 border-b border-slate-200">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded bg-slate-900 text-white flex items-center justify-center">
                    <FileCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">{activeModalService.title}</h3>
                    <span className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider">{activeModalService.category.replace('_', ' ')}</span>
                  </div>
                </div>
                <button
                  onClick={() => setActiveModalService(null)}
                  className="p-1 rounded text-slate-400 hover:text-slate-900 hover:bg-slate-100 text-xl font-bold"
                >
                  &times;
                </button>
              </div>

              <div className="mt-6 space-y-6 text-sm text-slate-700">
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Full Service Overview</h4>
                  <p className="leading-relaxed">{activeModalService.fullDesc}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-slate-50 p-4 rounded forensic-border">
                    <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-slate-900" /> Key Capabilities
                    </h4>
                    <ul className="space-y-1.5 text-xs text-slate-700">
                      {activeModalService.keyFeatures.map((kf, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <span className="text-slate-900 font-bold">•</span>
                          <span>{kf}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-slate-50 p-4 rounded forensic-border">
                    <h4 className="text-xs font-bold text-emerald-800 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                      <FileCheck className="w-3.5 h-3.5 text-emerald-700" /> Client Deliverables
                    </h4>
                    <ul className="space-y-1.5 text-xs text-slate-700">
                      {activeModalService.deliverables.map((del, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <span className="text-emerald-700 font-bold">•</span>
                          <span>{del}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Primary Forensic Tools & Hardware</h4>
                  <div className="flex flex-wrap gap-2">
                    {activeModalService.toolsUsed.map((tool, idx) => (
                      <span key={idx} className="px-2.5 py-1 rounded bg-slate-100 forensic-border text-xs font-mono font-bold text-slate-800">
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-slate-200 flex items-center justify-between">
                <div className="text-xs text-slate-600 font-mono">
                  SLA: <strong className="text-slate-900">{activeModalService.typicalTurnaround}</strong>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setActiveModalService(null)}
                    className="px-4 py-2 rounded text-xs font-bold text-slate-600 hover:text-slate-900"
                  >
                    Close
                  </button>
                  <button
                    onClick={() => {
                      const serviceId = activeModalService.id;
                      setActiveModalService(null);
                      onSelectServiceForScope(serviceId);
                    }}
                    className="px-5 py-2 rounded bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center gap-1.5 uppercase tracking-wider"
                  >
                    <span>Request Scope Estimate</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
};
