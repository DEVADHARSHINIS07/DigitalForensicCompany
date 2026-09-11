export type SeverityLevel = 'CRITICAL_BREACH' | 'URGENT_LITIGATION' | 'STANDARD_AUDIT' | 'GENERAL_INQUIRY';

export interface ForensicService {
  id: string;
  title: string;
  category: 'digital_forensics' | 'incident_response' | 'cloud_ediscovery' | 'expert_witness';
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  keyFeatures: string[];
  deliverables: string[];
  typicalTurnaround: string;
  courtAdmissible: boolean;
  toolsUsed: string[];
}

export interface CaseStudy {
  id: string;
  title: string;
  clientIndustry: string;
  threatType: string;
  summary: string;
  challenge: string;
  investigationSteps: {
    phase: string;
    description: string;
    findings: string;
  }[];
  evidenceArtifacts: string[];
  legalOutcome: string;
  timeToResolve: string;
}

export interface IncidentScenario {
  id: string;
  title: string;
  category: string;
  difficulty: 'Basic' | 'Advanced' | 'Nation-State';
  description: string;
  initialAlert: string;
  suspectedVector: string;
  evidenceItems: {
    id: string;
    name: string;
    type: 'Memory Dump' | 'Disk Image' | 'SIEM Log' | 'Cloud Audit Log' | 'Mobile Dump';
    rawSnippet: string;
    forensicAnnotation: string;
    isKeyEvidence: boolean;
  }[];
  reconstructionTimeline: {
    timestamp: string;
    event: string;
    source: string;
    severity: 'low' | 'medium' | 'high' | 'critical';
  }[];
  rootCause: string;
  mitigationSteps: string[];
}

export interface ForensicExpert {
  id: string;
  name: string;
  title: string;
  credentials: string[];
  yearsExperience: number;
  testimonyCount: number;
  specialization: string;
  bio: string;
  avatarUrl: string;
}

export interface ChainOfCustodyRecord {
  caseNumber: string;
  evidenceId: string;
  description: string;
  sourceDevice: string;
  serialNumber: string;
  acquiredBy: string;
  acquisitionDate: string;
  hashSHA256: string;
  hashMD5: string;
  storageLocation: string;
  status: 'In Vault' | 'Under Analysis' | 'Released for Trial';
}

export interface EstimatorSelection {
  incidentType: string;
  endpointsCount: number;
  mobileDevicesCount: number;
  cloudTenantsCount: number;
  storageTB: number;
  urgency: 'emergency' | 'priority' | 'standard';
  requiresExpertWitness: boolean;
  requiresEDiscovery: boolean;
}
