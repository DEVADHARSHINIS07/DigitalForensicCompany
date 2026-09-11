import { ForensicService, CaseStudy, IncidentScenario, ForensicExpert, ChainOfCustodyRecord } from '../types';

export const SERVICES_DATA: ForensicService[] = [
  {
    id: 'computer-mobile-forensics',
    title: 'Computer & Mobile Forensic Investigation',
    category: 'digital_forensics',
    shortDesc: 'Bit-stream disk imaging, RAM volatile memory extraction, deleted file recovery, and mobile physical dumps.',
    fullDesc: 'Deep-level forensic extraction from workstations, servers, smartphones (iOS & Android chip-off), and encrypted storage media. Our certified examiners reconstruct user activity, file access logs, chat histories, and unallocated disk clusters.',
    iconName: 'HardDrive',
    keyFeatures: [
      'Write-blocker bit-stream physical disk imaging',
      'RAM volatile memory payload extraction & malware decryption',
      'Encrypted smartphone physical extraction (Cellebrite / Magnet AXIOM)',
      'Unallocated space carving & anti-forensic artifact detection',
      'Browser history, USB insertion & registry timeline analysis'
    ],
    deliverables: [
      'Verified Forensics Image (.E01 / .RAW)',
      'Cryptographic Hash Verification Certificate (MD5 / SHA-256)',
      'Comprehensive Technical Artifact Matrix',
      'Executive Briefing & Chain of Custody Documentation'
    ],
    typicalTurnaround: '24 - 48 Hours',
    courtAdmissible: true,
    toolsUsed: ['EnCase Forensic', 'FTK Importer', 'Volatility 3', 'Cellebrite UFED', 'X-Ways Forensics']
  },
  {
    id: 'ransomware-incident-response',
    title: 'Ransomware & Breach Emergency Response',
    category: 'incident_response',
    shortDesc: '24/7 rapid containment, ransomware strain reverse engineering, exfiltration auditing, and threat actor negotiation.',
    fullDesc: 'When cyber adversaries compromise your network, our 24/7 Incident Response team deploys within 15 minutes to isolate threat vectors, identify lateral movement paths, audit data exfiltration scope, and secure evidence for insurance and regulators.',
    iconName: 'ShieldAlert',
    keyFeatures: [
      'Rapid zero-trust endpoint containment & isolation',
      'Ransomware binary disassembly & key analysis (IDA Pro / Ghidra)',
      'Dark web breach monitoring & data exfiltration auditing',
      'Threat actor communication & ransomware negotiation support',
      'Active Directory & Kerberos compromise remediation'
    ],
    deliverables: [
      'Root Cause Analysis (RCA) Forensic Report',
      'Data Exfiltration Scope Analysis (HIPAA/GDPR Notification Support)',
      'Threat Actor Attribution Profile',
      'Network Security Hardening Directive'
    ],
    typicalTurnaround: 'Immediate 15-Min Response',
    courtAdmissible: true,
    toolsUsed: ['Ghidra', 'Wireshark', 'Magnet AXIOM', 'CrowdStrike Falcon IR', 'KAPE']
  },
  {
    id: 'cloud-ediscovery',
    title: 'Cloud & Office 365 eDiscovery Forensics',
    category: 'cloud_ediscovery',
    shortDesc: 'Unified log investigation across AWS, Azure, GCP, Microsoft 365, Slack, and Google Workspace.',
    fullDesc: 'Comprehensive cloud tenant investigations to detect Business Email Compromise (BEC), rogue API integrations, unauthorized cloud storage sync, and mailbox rule tampering. Complete ESI preservation for civil and criminal litigation.',
    iconName: 'Cloud',
    keyFeatures: [
      'M365 Unified Audit Log (UAL) & Exchange Online tracing',
      'Azure AD / Entra ID conditional access log auditing',
      'AWS CloudTrail & GCP audit trail correlation',
      'Slack & Teams encrypted message thread reconstruction',
      'Legal Hold enforcement & eDiscovery ESI processing'
    ],
    deliverables: [
      'eDiscovery EDRM-compliant PST/MSG/JSON export',
      'Mailbox Forwarding & Rule Manipulation Audit',
      'Cloud IP Geolocation & Access Map',
      'Privileged User Access Audit Log'
    ],
    typicalTurnaround: '24 - 72 Hours',
    courtAdmissible: true,
    toolsUsed: ['Microsoft Purview', 'AWS Athena', 'Splunk Enterprise', 'Nuix Discover', 'Relativity']
  },
  {
    id: 'expert-witness-litigation',
    title: 'Expert Witness & Litigation Support',
    category: 'expert_witness',
    shortDesc: 'Courtroom expert testimony, Daubert standard compliance, cross-examination preparation, and rebuttal reports.',
    fullDesc: 'Our senior forensic principals have provided sworn testimony in Federal, State, and International arbitration courts. We translate complex hexadecimal artifacts into clear, persuasive, and legally sound evidence for judge and jury.',
    iconName: 'Scale',
    keyFeatures: [
      'Sworn Expert Witness Affidavits & Courtroom Testimony',
      'Daubert / Frye Standard Evidentiary Challenge Preparation',
      'Opposing Expert Forensic Report Rebuttal & Critique',
      'Federal Rule of Civil Procedure 26(a)(2) Disclosures',
      'Demonstrative Trial Evidence & Interactive Visual Timelines'
    ],
    deliverables: [
      'Court-Admissible Expert Forensic Declaration',
      'Opposing Expert Vulnerability Assessment',
      'Deposition Cross-Examination Question Sets',
      'Trial-Ready Interactive Evidence Timeline'
    ],
    typicalTurnaround: 'As Per Court Calendar',
    courtAdmissible: true,
    toolsUsed: ['EnCase', 'i2 Analyst Notebook', 'Magnet REVIEW', 'Adobe Acrobat Legal Pro']
  },
  {
    id: 'insider-threat-ip-theft',
    title: 'Insider Threat & Trade Secret Exfiltration',
    category: 'digital_forensics',
    shortDesc: 'Detecting departing employee trade secret theft, USB file copying, cloud sync bypass, and spoliation of evidence.',
    fullDesc: 'When key personnel depart for competitors or set up competing ventures, we perform covert forensic audits to identify unauthorized file transfers, external media mounting, email forwarding, or systematic file wiping.',
    iconName: 'UserCheck',
    keyFeatures: [
      'USB device insertion history & LNK file artifact parsing',
      'Cloud storage web activity & file download tracking',
      'Anti-forensic wipe program detection (Eraser, CCleaner, SDelete)',
      'Shadow copy & unallocated MFT record recovery',
      'Non-compete breach evidence compilation'
    ],
    deliverables: [
      'Trade Secret Transfer Forensic Matrix',
      'Device Connection & File Activity Timeline',
      'Spoliation / Intentional Wiping Forensic Affidavit',
      'Preservation Order Verification Certificate'
    ],
    typicalTurnaround: '48 Hours',
    courtAdmissible: true,
    toolsUsed: ['FTK', 'Registry Explorer', 'USBDetective', 'Volatility', 'Axiom Cyber']
  },
  {
    id: 'malware-reverse-engineering',
    title: 'Malware Reverse Engineering & Threat Intel',
    category: 'incident_response',
    shortDesc: 'Dynamic sandbox analysis, static disassembly, C2 infrastructure mapping, and IOC generation.',
    fullDesc: 'In-depth binary analysis of zero-day exploits, trojans, wiper malware, and custom command-and-control payloads. We extract hardcoded IP addresses, encryption keys, and exfiltration mechanisms to fortify defenses.',
    iconName: 'Code',
    keyFeatures: [
      'Static & Dynamic Malware Analysis in Air-Gapped Labs',
      'Command-and-Control (C2) Domain & IP Extraction',
      'Cryptographic Routine & Key Extraction',
      'YARA Rule Creation & Threat Intelligence IOC Generation',
      'Custom Exploit Payload Behavior Profiling'
    ],
    deliverables: [
      'Reverse Engineering Technical Analysis Report',
      'Custom YARA & Sigma Detection Rules',
      'Indicators of Compromise (IOC) STIX/TAXII Export',
      'Payload De-obfuscation Tooling'
    ],
    typicalTurnaround: '3 - 5 Days',
    courtAdmissible: true,
    toolsUsed: ['Ghidra', 'IDA Pro', 'x64dbg', 'Cuckoo Sandbox', 'Wireshark']
  }
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'case-01',
    title: 'Multi-Million Dollar Healthcare Ransomware & Exfiltration Audit',
    clientIndustry: 'Healthcare & Hospital Network',
    threatType: 'ALPHV / BlackCat Ransomware',
    summary: 'A 14-hospital regional healthcare network suffered an enterprise-wide ransomware deployment via a compromised VPN account, threatening 500k patient records.',
    challenge: 'Determining if PHI (Protected Health Information) was exfiltrated prior to encryption to meet HIPAA 60-day notification mandates and negotiating safe system recovery.',
    investigationSteps: [
      {
        phase: 'Phase 1: Emergency Triage',
        description: 'Deployed air-gapped forensic collectors across 450 server endpoints and memory-captured active domain controllers within 30 minutes.',
        findings: 'Identified Cobalt Strike beaconing from domain controller DC-02 to malicious IP 185.220.101.4.'
      },
      {
        phase: 'Phase 2: Artifact Parsing & MFT Reconstruction',
        description: 'Analyzed NTFS Master File Table (MFT), USN Journal, and RDP event logs to reconstruct 14 days of adversary dwell time.',
        findings: 'Discovered adversary staged MEGAsync cloud client to attempt exfiltration.'
      },
      {
        phase: 'Phase 3: Network Traffic Correlation',
        description: 'Correlated firewall NetFlow logs with MEGASync staging directory timestamps.',
        findings: 'Proved with cryptographic certainty that outbound transfer failed at 1.2GB due to automated rate limiting — zero PHI database files were exfiltrated.'
      }
    ],
    evidenceArtifacts: [
      'DC-02 RAM Dump (128GB raw memory image)',
      'NTFS MFT Record #34190 (MEGAsync.exe execution timestamp)',
      'Palo Alto Firewall Traffic Log 2024-11-12_NetFlow.pcap',
      'VSS Shadow Copy Recovery Log'
    ],
    legalOutcome: 'Avoided $4.5M in HIPAA breach notification fines by proving no exfiltration occurred. Systems fully restored from immutable backups within 72 hours.',
    timeToResolve: '4 Days (Continuous 24/7 Deployment)'
  },
  {
    id: 'case-02',
    title: 'Executive Trade Secret Theft & Mobile Chip-off Forensics',
    clientIndustry: 'Defense Aerospace Engineering',
    threatType: 'Insider IP Theft & Intentional Spoliation',
    summary: 'A Chief Technology Officer resigned abruptly to join a primary competitor, taking an encrypted company iPad and laptop after wiping local drives.',
    challenge: 'Recovering deleted CAD schematics and proving intentional wiping (spoliation) for an urgent Federal Trade Secret Injunction (Defend Trade Secrets Act).',
    investigationSteps: [
      {
        phase: 'Phase 1: Physical Chip-off & Hardware Dumping',
        description: 'Performed physical memory chip-off extraction on encrypted iPad flash NAND memory using microscopic de-soldering.',
        findings: 'Bypassed passcode lock to acquire full 256GB physical memory binary image.'
      },
      {
        phase: 'Phase 2: Anti-Forensic Wiping Analysis',
        description: 'Examined laptop SSD TRIM status and SDelete unallocated cluster patterns.',
        findings: 'Located SDelete execution artifacts in registry Shimcache executed 2 hours prior to resignation letter submission.'
      },
      {
        phase: 'Phase 3: SQLite Database Reconstruction',
        description: 'Carved unallocated SQLite database fragments from iPad NAND flash.',
        findings: 'Recovered 1,420 deleted iMessage & Signal chat logs detailing negotiations with competitor and 14 transferred proprietary CAD files.'
      }
    ],
    evidenceArtifacts: [
      'iPad Physical NAND Flash Raw Binary (256GB)',
      'Shimcache Registry Key HKLM\\SYSTEM\\ControlSet001\\Services\\sdbinst',
      'SQLite database carving output (Chat_Messages.db)',
      'USB Serial Number Registry Correlation Matrix'
    ],
    legalOutcome: 'US District Court granted immediate Preliminary Injunction and ordered competitor to cease production based on Aegis expert witness affidavit.',
    timeToResolve: '5 Days'
  },
  {
    id: 'case-03',
    title: 'Business Email Compromise (BEC) $3.2M Wire Fraud Trace',
    clientIndustry: 'Commercial Real Estate Finance',
    threatType: 'M365 Cloud Account Takeover & Wire Interception',
    summary: 'A sophisticated threat actor compromised a Senior VP email account, inserted hidden inbox forwarding rules, and altered escrow bank wire instructions.',
    challenge: 'Tracing threat actor origin, demonstrating lack of internal negligence, and freezing intercepted escrow funds across international banking rails.',
    investigationSteps: [
      {
        phase: 'Phase 1: M365 Unified Audit Log Analysis',
        description: 'Extracted 180 days of M365 Azure Active Directory Sign-in Logs and MailboxAuditBypass logs.',
        findings: 'Identified session token hijacking via Adversary-in-the-Middle (AiTM) phishing site hosted on Cloudflare.'
      },
      {
        phase: 'Phase 2: Rule Tampering & Infiltration Mapping',
        description: 'Audited Exchange Online transport rules and hidden client-side inbox rules.',
        findings: 'Found inbox rule "Process_Invoices" auto-deleting incoming emails containing keywords "Wire", "Escrow", "Bank", and redirecting to attacker mailbox.'
      },
      {
        phase: 'Phase 3: Financial Freeze & Law Enforcement Package',
        description: 'Compiled urgent FinCEN Rapid Response Team (RRT) forensic evidence packet with verified IP routes and fraudulent account details.',
        findings: 'Successfully traced wire transit to intermediary escrow bank in London.'
      }
    ],
    evidenceArtifacts: [
      'M365 Unified Audit Log (JSON export - 42,000 records)',
      'Exchange Inbox Rule GUID {B4A2190E-7119}',
      'AiTM Session Cookie Token Extraction Payload',
      'FinCEN Evidence Affidavit #2024-8819'
    ],
    legalOutcome: '$2.95M of the $3.2M wire was frozen and successfully returned to escrow within 48 hours. M365 tenant secured with FIDO2 hardware keys.',
    timeToResolve: '36 Hours'
  }
];

export const INCIDENT_SCENARIOS: IncidentScenario[] = [
  {
    id: 'scenario-01',
    title: 'Operation ShadowGate: Ransomware Exfiltration Trace',
    category: 'Ransomware & Exfiltration',
    difficulty: 'Advanced',
    description: 'An enterprise finance domain controller fired critical alerts. Investigate memory dumps, MFT records, and network PCAPs to determine if customer financial records were exfiltrated before encryption.',
    initialAlert: 'SIEM Alert #9902: LSASS Memory Dump executed on FIN-DC01 by Process Rundll32.exe. Lateral movement detected.',
    suspectedVector: 'Compromised Remote Desktop (RDP) credential via brute-force attack from external IP 194.26.29.112.',
    evidenceItems: [
      {
        id: 'ev-101',
        name: 'FIN-DC01 Volatile RAM Capture',
        type: 'Memory Dump',
        rawSnippet: '0x00007FF61A2B: CobaltStrike_Beacon.dll -> Injection into explorer.exe (PID: 3412)\nC2 Server: https://update-msft-cloud.com/api/v2/get\nAES-256 Key: 4F8A109C...B219E',
        forensicAnnotation: 'Volatility 3 malfind plugin confirmed memory injection in process explorer.exe with active HTTPS beacon every 30 seconds.',
        isKeyEvidence: true
      },
      {
        id: 'ev-102',
        name: 'NTFS MFT File System Record',
        type: 'Disk Image',
        rawSnippet: 'FILE_NAME: 2024-06-18_CustomerDB_Export.7z (Size: 842 MB)\nCreated: 2024-06-18 03:14:22 UTC\nLast Accessed: 2024-06-18 03:16:01 UTC\nPath: C:\\Windows\\Temp\\Staging\\',
        forensicAnnotation: 'Attacker staged compressed database export in C:\\Windows\\Temp\\Staging\\ 12 minutes prior to executing ransomware payload.',
        isKeyEvidence: true
      },
      {
        id: 'ev-103',
        name: 'Palo Alto Network PCAP Capture',
        type: 'SIEM Log',
        rawSnippet: '10.0.4.15:49812 -> 185.220.101.5:443 [TLS 1.3] Total Bytes Sent: 14,210 Bytes (TCP Handshake + TLS Client Hello)\nConnection Status: RESET by Peer at 03:16:45 UTC',
        forensicAnnotation: 'Network PCAP shows connection to exfiltration IP was immediately dropped by egress firewall rule #402. Zero bytes of 842MB database transferred.',
        isKeyEvidence: true
      }
    ],
    reconstructionTimeline: [
      { timestamp: '02:45:10 UTC', event: 'Initial RDP Access from IP 194.26.29.112 using account admin_svc', source: 'Windows Security Event Log 4624', severity: 'medium' },
      { timestamp: '03:02:18 UTC', event: 'LSASS Process Memory Dump via procdump.exe executed', source: 'Sysmon Event ID 10', severity: 'high' },
      { timestamp: '03:14:22 UTC', event: 'CustomerDB_Export.7z created in Staging directory', source: 'NTFS $UsnJrnl', severity: 'high' },
      { timestamp: '03:16:05 UTC', event: 'Exfiltration attempt blocked by Firewall Egress Rule #402', source: 'Palo Alto Traffic Log', severity: 'critical' },
      { timestamp: '03:22:40 UTC', event: 'LockBit 3.0 Ransomware binary executed; Volume Shadow Copies deleted', source: 'VSSAdmin & Event 7045', severity: 'critical' }
    ],
    rootCause: 'Weak RDP credentials without multi-factor authentication (MFA) enabled on legacy management gateway.',
    mitigationSteps: [
      'Enforce mandatory FIDO2 / TOTP MFA across all internal and external remote access portals.',
      'Implement LSASS Credential Guard in Windows Enterprise.',
      'Deploy automated Egress Traffic Filtering and Immudb Backups.'
    ]
  },
  {
    id: 'scenario-02',
    title: 'Operation RogueToken: Cloud M365 Insider Exfiltration',
    category: 'Cloud & Insider Threat',
    difficulty: 'Basic',
    description: 'An executive assistant submitted resignation. Analyze Azure AD sign-in logs, OAuth application authorizations, and Exchange audit logs to determine if confidential litigation documents were stolen.',
    initialAlert: 'M365 Security Alert: An unapproved third-party app "CloudSync Pro" was granted full ReadWrite Mail & Files access.',
    suspectedVector: 'OAuth Consent Grant Abuse via malicious third-party OAuth app authorization.',
    evidenceItems: [
      {
        id: 'ev-201',
        name: 'Azure AD OAuth App Audit Log',
        type: 'Cloud Audit Log',
        rawSnippet: 'AppDisplayName: "CloudSync Pro"\nAppId: 9f821a3b-410d\nUser: sarah.m@cyberintel-demo.com\nPermissions Granted: Files.ReadWrite.All, Mail.ReadWrite, Mail.Send\nIP Address: 72.14.201.88 (Residential ISP)',
        forensicAnnotation: 'User authorized malicious OAuth application allowing persistent cloud API file access without needing domain password.',
        isKeyEvidence: true
      },
      {
        id: 'ev-202',
        name: 'M365 Unified Audit Log - FileDownloaded',
        type: 'Cloud Audit Log',
        rawSnippet: 'Operation: FileDownloaded\nClientIP: 72.14.201.88\nTargetFile: "2024_Q3_Acquisition_TermSheet_CONFIDENTIAL.pdf"\nUserAgent: CloudSync-Worker/2.4',
        forensicAnnotation: 'Automated script downloaded 142 confidential M&A PDFs via OAuth API token over a 4-hour period.',
        isKeyEvidence: true
      }
    ],
    reconstructionTimeline: [
      { timestamp: '14:10:00 UTC', event: 'User clicked phishing link and authorized OAuth app "CloudSync Pro"', source: 'Azure AD Audit Logs', severity: 'high' },
      { timestamp: '14:15:30 UTC', event: 'API refresh token generated for client IP 72.14.201.88', source: 'Entra ID Sign-in Logs', severity: 'medium' },
      { timestamp: '14:30:00 UTC - 18:30:00 UTC', event: '142 Confidential M&A files downloaded via Microsoft Graph API', source: 'M365 Unified Audit Log', severity: 'critical' }
    ],
    rootCause: 'User Consent Settings in Azure AD allowed non-admin users to grant permissions to unverified multi-tenant applications.',
    mitigationSteps: [
      'Revoke "CloudSync Pro" OAuth Enterprise Application GUID immediately across tenant.',
      'Restrict user consent in Microsoft Entra ID to admin-approved applications only.',
      'Enable Microsoft Purview Information Protection Sensitivity Labels with encryption.'
    ]
  }
];

export const EXPERT_TEAM: ForensicExpert[] = [
  {
    id: 'exp-01',
    name: 'Dr. Marcus Vance, Ph.D., EnCE, CCE',
    title: 'Managing Principal Forensic Examiner',
    credentials: ['EnCE', 'CCE', 'GIAC GCFA', 'CISSP', 'Ph.D. Computer Science'],
    yearsExperience: 22,
    testimonyCount: 145,
    specialization: 'Federal Litigation, Deep Disk Artifact Parsing, Mobile NAND Chip-off',
    bio: 'Former FBI Cyber Task Force Technical Advisor. Dr. Vance has served as lead forensic expert witness in over 140 Federal & State trials, specializing in trade secret spoliation and complex ransomware attribution.',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'exp-02',
    name: 'Elena Rostova, M.S., GIAC GREM',
    title: 'Director of Threat Intelligence & Reverse Engineering',
    credentials: ['GIAC GREM', 'GNFA', 'OSCP', 'M.S. Cybersecurity'],
    yearsExperience: 16,
    testimonyCount: 62,
    specialization: 'Malware Disassembly, Zero-Day Exploit Analysis, Dark Web Intelligence',
    bio: 'Former NSA Threat Analyst specializing in nation-state cyber espionage reverse engineering. Elena leads CyberIntel rapid malware disassembly and ransomware key recovery operations.',
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'exp-03',
    name: 'Robert "Bob" Chen, Esq., CEDS',
    title: 'Special Counsel & eDiscovery Principal',
    credentials: ['CEDS', 'J.D. Law', 'GIAC GSEC', 'Certified Relativity Master'],
    yearsExperience: 18,
    testimonyCount: 98,
    specialization: 'eDiscovery ESI Protocols, FRCP Rule 26, Cloud Tenant Forensics',
    bio: 'Dual-qualified Attorney and Digital Forensic Examiner. Bob bridges the gap between technical binary evidence and Federal Rules of Civil Procedure court mandates.',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400'
  }
];

export const INITIAL_EVIDENCE_RECORDS: ChainOfCustodyRecord[] = [
  {
    caseNumber: 'CYBER-2026-8819',
    evidenceId: 'EVID-001-SSD',
    description: 'Samsung 980 Pro 2TB NVMe SSD (Server DC-01 Primary System Drive)',
    sourceDevice: 'Dell PowerEdge R750 (S/N: 9X22B14)',
    serialNumber: 'S6B0NS0R118204X',
    acquiredBy: 'Senior Examiner J. Miller (EnCE #8821)',
    acquisitionDate: '2026-07-28 09:15 UTC',
    hashSHA256: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
    hashMD5: '5d41402abc4b2a76b9719d911017c592',
    storageLocation: 'Air-Gapped Vault Alpha - Locker 04B (Faraday Shielded)',
    status: 'Under Analysis'
  },
  {
    caseNumber: 'CYBER-2026-8819',
    evidenceId: 'EVID-002-MEM',
    description: 'Volatile RAM Dump File (128GB Uncompressed Raw Binary Image)',
    sourceDevice: 'Finance Domain Controller FIN-DC01',
    serialNumber: 'RAM-CAPTURE-RAW-02',
    acquiredBy: 'Examiner E. Rostova (GREM #1042)',
    acquisitionDate: '2026-07-28 09:40 UTC',
    hashSHA256: '9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08',
    hashMD5: '098f6bcd4621d373cade4e832627b4f6',
    storageLocation: 'Secure Encrypted SAN Storage (AES-256 Volume #8)',
    status: 'In Vault'
  },
  {
    caseNumber: 'CYBER-2026-9041',
    evidenceId: 'EVID-003-MOB',
    description: 'Apple iPhone 15 Pro Max 512GB (Target Executive Device)',
    sourceDevice: 'iOS Device (IMEI: 358921098412049)',
    serialNumber: 'F2LDK091P019',
    acquiredBy: 'Dr. M. Vance (EnCE #1102)',
    acquisitionDate: '2026-07-30 14:20 UTC',
    hashSHA256: 'a591a6d40bf420404a011733cfb7b190d62c65bf0bcda32b57b277d9ad9f146e',
    hashMD5: '7b8b965ad4bca0e41ab51d7b31363a1f',
    storageLocation: 'Air-Gapped Vault Beta - Specimen Box #12',
    status: 'In Vault'
  }
];

export const COMPLIANCE_STANDARDS = [
  {
    code: 'ISO/IEC 27037',
    name: 'Digital Evidence Preservation & Handling Standard',
    desc: 'Strict protocol compliance for identification, collection, acquisition, and preservation of digital evidence.'
  },
  {
    code: 'NIST SP 800-86',
    name: 'Guide to Integrating Forensic Techniques into Incident Response',
    desc: 'NIST-approved methodologies for file system, network, and volatile memory forensic execution.'
  },
  {
    code: 'FRE Rule 702',
    name: 'Federal Rules of Evidence - Expert Witness Qualification',
    desc: 'Meeting the rigorous Daubert & Frye evidentiary thresholds across US District Courts.'
  },
  {
    code: 'CJIS Compliant Lab',
    name: 'Criminal Justice Information Services Security Policy',
    desc: 'Air-gapped cleanroom forensic lab with biometrically monitored perimeter security and Faraday shielding.'
  }
];
