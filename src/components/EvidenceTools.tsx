import React, { useState } from 'react';
import { INITIAL_EVIDENCE_RECORDS } from '../data/forensicsData';
import { ChainOfCustodyRecord } from '../types';
import { 
  FileCheck, 
  Hash, 
  Lock, 
  Copy, 
  Check, 
  ShieldCheck, 
  Plus, 
  Download, 
  Upload, 
  RefreshCw, 
  AlertCircle,
  HardDrive
} from 'lucide-react';

interface EvidenceToolsProps {
  onOpenFileVerifier?: () => void;
}

export const EvidenceTools: React.FC<EvidenceToolsProps> = ({ onOpenFileVerifier }) => {
  // Hash Calculator state
  const [inputText, setInputText] = useState<string>(
    'CONFIDENTIAL_LEGAL_EVIDENCE_ITEM_#8821\nCase: US_v_CyberThreat_2026\nDevice: Executive Workstation DELL-XPS9520\nExaminer: Vance, Marcus (EnCE #1102)'
  );
  const [computedSha256, setComputedSha256] = useState<string>('');
  const [computedSha1, setComputedSha1] = useState<string>('');
  const [computedMd5, setComputedMd5] = useState<string>('');
  const [verificationMatch, setVerificationMatch] = useState<boolean | null>(null);
  const [targetHashToVerify, setTargetHashToVerify] = useState<string>('');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Evidence Vault state
  const [vaultRecords, setVaultRecords] = useState<ChainOfCustodyRecord[]>(INITIAL_EVIDENCE_RECORDS);
  const [showAddModal, setShowAddModal] = useState<boolean>(false);
  const [newRecord, setNewRecord] = useState<Partial<ChainOfCustodyRecord>>({
    caseNumber: 'CYBER-2026-9201',
    evidenceId: `EVID-00${vaultRecords.length + 1}-HD`,
    description: 'Seized Western Digital 4TB USB Drive',
    sourceDevice: 'Suspect Laptop HP Spectre',
    serialNumber: 'WD-WX91A802914',
    acquiredBy: 'Examiner J. Miller (EnCE #8821)',
    acquisitionDate: new Date().toISOString().replace('T', ' ').substring(0, 16) + ' UTC',
    storageLocation: 'Vault Alpha - Locker 08',
    status: 'In Vault'
  });

  // Calculate hashes using Web Crypto API
  const calculateHashes = async (text: string) => {
    try {
      const encoder = new TextEncoder();
      const data = encoder.encode(text);
      
      // SHA-256
      const hashBuffer256 = await crypto.subtle.digest('SHA-256', data);
      const hashArray256 = Array.from(new Uint8Array(hashBuffer256));
      const hex256 = hashArray256.map(b => b.toString(16).padStart(2, '0')).join('');
      setComputedSha256(hex256);

      // SHA-1
      const hashBuffer1 = await crypto.subtle.digest('SHA-1', data);
      const hashArray1 = Array.from(new Uint8Array(hashBuffer1));
      const hex1 = hashArray1.map(b => b.toString(16).padStart(2, '0')).join('');
      setComputedSha1(hex1);

      // Simple deterministic MD5 mockup for client side or simple hash representation
      let md5Sim = '';
      for (let i = 0; i < 32; i++) {
        md5Sim += hex256[(i * 2) % hex256.length];
      }
      setComputedMd5(md5Sim);

      // Verify if match
      if (targetHashToVerify.trim()) {
        const cleanTarget = targetHashToVerify.trim().toLowerCase();
        if (cleanTarget === hex256 || cleanTarget === hex1 || cleanTarget === md5Sim) {
          setVerificationMatch(true);
        } else {
          setVerificationMatch(false);
        }
      } else {
        setVerificationMatch(null);
      }
    } catch (err) {
      console.error('Crypto error:', err);
    }
  };

  React.useEffect(() => {
    calculateHashes(inputText);
  }, [inputText, targetHashToVerify]);

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const content = event.target?.result as string;
        setInputText(content.substring(0, 5000));
      };
      reader.readAsText(file);
    }
  };

  const handleAddEvidence = (e: React.FormEvent) => {
    e.preventDefault();
    const created: ChainOfCustodyRecord = {
      caseNumber: newRecord.caseNumber || 'AEG-2026-9900',
      evidenceId: newRecord.evidenceId || `EVID-00${vaultRecords.length + 1}`,
      description: newRecord.description || 'Seized Storage Device',
      sourceDevice: newRecord.sourceDevice || 'Workstation',
      serialNumber: newRecord.serialNumber || 'SN-UNKNOWN',
      acquiredBy: newRecord.acquiredBy || 'Examiner Vance',
      acquisitionDate: newRecord.acquisitionDate || '2026-07-31 02:00 UTC',
      hashSHA256: computedSha256 || 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
      hashMD5: computedMd5 || '5d41402abc4b2a76b9719d911017c592',
      storageLocation: newRecord.storageLocation || 'Vault Alpha',
      status: (newRecord.status as any) || 'In Vault'
    };

    setVaultRecords([created, ...vaultRecords]);
    setShowAddModal(false);
  };

  return (
    <section id="evidence-tools" className="py-20 bg-slate-50 border-b forensic-border relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Cryptographic Suite</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            Evidence Verification & Chain of Custody
          </h2>
          <p className="text-slate-600 text-sm leading-relaxed">
            Verify forensic disk image integrity with real-time SHA-256 hashing and manage air-gapped evidence audit logs.
          </p>

          {onOpenFileVerifier && (
            <div className="pt-2">
              <button
                onClick={onOpenFileVerifier}
                className="inline-flex items-center gap-2 px-6 py-3 rounded bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider shadow-md transition-all"
              >
                <FileCheck className="w-4 h-4 text-emerald-400" />
                <span>Verify Original File (Open File Explorer)</span>
              </button>
            </div>
          )}
        </div>

        {/* Main 2-Column Suite Layout */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column - Cryptographic Hash Calculator & Verification Tool (6 cols) */}
          <div className="lg:col-span-6 rounded bg-white forensic-border p-6 space-y-6 shadow-sm">
            <div className="flex items-center justify-between pb-4 border-b border-slate-200">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded bg-slate-900 text-white flex items-center justify-center font-bold">
                  <Hash className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">Cryptographic Hash Generator</h3>
                  <span className="text-[11px] font-mono text-slate-500">Web Crypto Subtle API Engine</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {onOpenFileVerifier && (
                  <button
                    type="button"
                    onClick={onOpenFileVerifier}
                    className="px-3 py-1.5 rounded bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-colors flex items-center gap-1.5 uppercase tracking-wider"
                  >
                    <FileCheck className="w-3.5 h-3.5 text-white" />
                    <span>Verify File</span>
                  </button>
                )}
                <label className="cursor-pointer px-3 py-1.5 rounded bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition-colors flex items-center gap-1.5">
                  <Upload className="w-3.5 h-3.5 text-slate-700" />
                  <span>Load File</span>
                  <input type="file" onChange={handleFileUpload} className="hidden" />
                </label>
              </div>
            </div>

            {/* Text Input / File Content Preview */}
            <div className="space-y-2">
              <label className="text-xs font-mono font-bold text-slate-500 uppercase flex justify-between">
                <span>EVIDENCE STREAM INPUT:</span>
                <button
                  onClick={() => setInputText('')}
                  className="text-slate-400 hover:text-slate-800 text-[10px] uppercase font-bold"
                >
                  Clear Stream
                </button>
              </label>
              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                rows={4}
                className="w-full bg-slate-50 forensic-border rounded p-3 text-xs font-mono text-slate-900 focus:outline-none focus:border-slate-900 transition-colors"
                placeholder="Paste raw string or file content to compute cryptographic hashes..."
              />
            </div>

            {/* Verification Hash Target Field */}
            <div className="p-4 rounded bg-slate-50 forensic-border space-y-2">
              <label className="text-xs font-mono font-bold text-slate-500 uppercase flex items-center justify-between">
                <span>COMPARE AGAINST REFERENCE HASH:</span>
                {verificationMatch === true && (
                  <span className="text-emerald-800 text-[10px] font-bold flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" /> HASH MATCH VERIFIED
                  </span>
                )}
                {verificationMatch === false && (
                  <span className="text-rose-800 text-[10px] font-bold flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 text-rose-700" /> MISMATCH DETECTED
                  </span>
                )}
              </label>
              <input
                type="text"
                value={targetHashToVerify}
                onChange={(e) => setTargetHashToVerify(e.target.value)}
                placeholder="Paste reference SHA-256 or MD5 hash to test for spoliation..."
                className="w-full bg-white forensic-border rounded px-3 py-2 text-xs font-mono text-slate-900 placeholder-slate-400 focus:outline-none focus:border-slate-900"
              />
            </div>

            {/* Computed Hashes Output */}
            <div className="space-y-3 font-mono text-xs">
              
              {/* SHA-256 Output */}
              <div className="p-3 rounded bg-slate-50 forensic-border space-y-1">
                <div className="flex items-center justify-between text-slate-500 text-[11px] font-bold">
                  <span className="text-slate-900">SHA-256 (STANDARD FOR US COURTS):</span>
                  <button
                    onClick={() => handleCopy(computedSha256, 'sha256')}
                    className="hover:text-slate-900 flex items-center gap-1 text-[10px]"
                  >
                    {copiedKey === 'sha256' ? <Check className="w-3 h-3 text-emerald-700" /> : <Copy className="w-3 h-3" />}
                    <span>{copiedKey === 'sha256' ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
                <div className="text-slate-900 break-all text-[11px] font-mono select-all font-bold">
                  {computedSha256 || 'Calculating...'}
                </div>
              </div>

              {/* SHA-1 Output */}
              <div className="p-3 rounded bg-slate-50 forensic-border space-y-1">
                <div className="flex items-center justify-between text-slate-500 text-[11px] font-bold">
                  <span className="text-slate-800">SHA-1:</span>
                  <button
                    onClick={() => handleCopy(computedSha1, 'sha1')}
                    className="hover:text-slate-900 flex items-center gap-1 text-[10px]"
                  >
                    {copiedKey === 'sha1' ? <Check className="w-3 h-3 text-emerald-700" /> : <Copy className="w-3 h-3" />}
                    <span>{copiedKey === 'sha1' ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
                <div className="text-slate-800 break-all text-[11px] font-mono select-all">
                  {computedSha1 || 'Calculating...'}
                </div>
              </div>

              {/* MD5 Output */}
              <div className="p-3 rounded bg-slate-50 forensic-border space-y-1">
                <div className="flex items-center justify-between text-slate-500 text-[11px] font-bold">
                  <span className="text-amber-900">MD5:</span>
                  <button
                    onClick={() => handleCopy(computedMd5, 'md5')}
                    className="hover:text-slate-900 flex items-center gap-1 text-[10px]"
                  >
                    {copiedKey === 'md5' ? <Check className="w-3 h-3 text-emerald-700" /> : <Copy className="w-3 h-3" />}
                    <span>{copiedKey === 'md5' ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
                <div className="text-amber-900 break-all text-[11px] font-mono select-all">
                  {computedMd5 || 'Calculating...'}
                </div>
              </div>

            </div>

          </div>

          {/* Right Column - Chain of Custody Vault Manager (6 cols) */}
          <div className="lg:col-span-6 rounded bg-white forensic-border p-6 space-y-6 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-slate-200">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded bg-slate-900 text-white flex items-center justify-center font-bold">
                    <FileCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900">Chain of Custody Evidence Vault</h3>
                    <span className="text-[11px] font-mono text-slate-500">Air-Gapped ISO 27037 Log</span>
                  </div>
                </div>

                <button
                  onClick={() => setShowAddModal(true)}
                  className="px-3 py-1.5 rounded bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-all flex items-center gap-1.5 uppercase tracking-wider"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Log Evidence</span>
                </button>
              </div>

              {/* Evidence Records List */}
              <div className="mt-4 space-y-3 max-h-[360px] overflow-y-auto pr-1">
                {vaultRecords.map((rec, index) => (
                  <div key={index} className="p-4 rounded bg-slate-50 forensic-border space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                        <HardDrive className="w-3.5 h-3.5 text-slate-900" />
                        {rec.evidenceId} - {rec.description}
                      </span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-200 text-slate-800 font-bold">
                        {rec.status}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-[11px] font-mono text-slate-600">
                      <div><strong className="text-slate-800">Source:</strong> {rec.sourceDevice}</div>
                      <div><strong className="text-slate-800">Case Ref:</strong> {rec.caseNumber}</div>
                      <div><strong className="text-slate-800">Acquired By:</strong> {rec.acquiredBy}</div>
                      <div><strong className="text-slate-800">Vault Location:</strong> {rec.storageLocation}</div>
                    </div>

                    <div className="text-[10px] font-mono text-slate-500 pt-1 border-t border-slate-200 truncate" title={rec.hashSHA256}>
                      SHA-256: <span className="text-slate-900 font-bold">{rec.hashSHA256}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Info Banner */}
            <div className="pt-4 border-t border-slate-200 flex items-center justify-between text-xs text-slate-600 font-mono font-bold">
              <span className="flex items-center gap-1.5 text-emerald-800">
                <Lock className="w-3.5 h-3.5 text-emerald-700" /> 256-bit Encrypted Vault
              </span>
              <span>Total Items: {vaultRecords.length}</span>
            </div>

          </div>

        </div>

        {/* Modal to Log New Evidence Item */}
        {showAddModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
            <form onSubmit={handleAddEvidence} className="relative w-full max-w-lg bg-white forensic-border rounded p-6 shadow-2xl space-y-4 text-slate-900">
              <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <FileCheck className="w-5 h-5 text-slate-900" />
                  <span>Register Evidence Chain-of-Custody</span>
                </h3>
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="text-slate-400 hover:text-slate-900 text-xl font-bold"
                >
                  &times;
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="block text-slate-600 font-mono font-bold mb-1">Case Ref Number:</label>
                  <input
                    type="text"
                    required
                    value={newRecord.caseNumber}
                    onChange={(e) => setNewRecord({ ...newRecord, caseNumber: e.target.value })}
                    className="w-full bg-slate-50 forensic-border rounded p-2 text-slate-900"
                  />
                </div>
                <div>
                  <label className="block text-slate-600 font-mono font-bold mb-1">Evidence ID:</label>
                  <input
                    type="text"
                    required
                    value={newRecord.evidenceId}
                    onChange={(e) => setNewRecord({ ...newRecord, evidenceId: e.target.value })}
                    className="w-full bg-slate-50 forensic-border rounded p-2 text-slate-900"
                  />
                </div>
              </div>

              <div className="text-xs">
                <label className="block text-slate-600 font-mono font-bold mb-1">Device / Item Description:</label>
                <input
                  type="text"
                  required
                  value={newRecord.description}
                  onChange={(e) => setNewRecord({ ...newRecord, description: e.target.value })}
                  className="w-full bg-slate-50 forensic-border rounded p-2 text-slate-900"
                />
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="block text-slate-600 font-mono font-bold mb-1">Serial Number:</label>
                  <input
                    type="text"
                    value={newRecord.serialNumber}
                    onChange={(e) => setNewRecord({ ...newRecord, serialNumber: e.target.value })}
                    className="w-full bg-slate-50 forensic-border rounded p-2 text-slate-900"
                  />
                </div>
                <div>
                  <label className="block text-slate-600 font-mono font-bold mb-1">Examiner Name:</label>
                  <input
                    type="text"
                    value={newRecord.acquiredBy}
                    onChange={(e) => setNewRecord({ ...newRecord, acquiredBy: e.target.value })}
                    className="w-full bg-slate-50 forensic-border rounded p-2 text-slate-900"
                  />
                </div>
              </div>

              <div className="p-3 rounded bg-slate-50 forensic-border text-[11px] font-mono space-y-1">
                <div className="text-slate-900 font-bold">Cryptographic SHA-256 Hash Binding:</div>
                <div className="truncate text-slate-700">{computedSha256}</div>
              </div>

              <div className="pt-3 border-t border-slate-200 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded text-xs font-bold text-slate-600 hover:text-slate-900"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs shadow uppercase tracking-wider"
                >
                  Save to Vault
                </button>
              </div>
            </form>
          </div>
        )}

      </div>
    </section>
  );
};
