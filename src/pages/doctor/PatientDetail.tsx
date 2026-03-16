import React, { useState, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import DashboardShell from '@/components/layout/DashboardShell';
import Modal from '@/components/shared/Modal';
import { useAppData } from '@/context/AppContext';
import { useAuth } from '@/context/AuthContext';
import { MedicalDocument } from '@/types';
import { ArrowLeft, FileText, Upload, Edit3, Download, CheckCircle, X } from 'lucide-react';

const DOC_TYPES: MedicalDocument['type'][] = [
  'Discharge Summary', 'Prescription', 'Lab Report', 'Rehab Plan',
];

const typeColor = (type: string) => {
  switch (type) {
    case 'Discharge Summary': return 'badge-status-primary';
    case 'Prescription': return 'badge-status-active';
    case 'Lab Report': return 'badge-status-warning';
    default: return 'badge-status-primary';
  }
};

const PatientDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const { patients, documents, rehabPrograms, recoveryUpdates, addDocument, addRecoveryUpdate } = useAppData();

  const patient = patients.find(p => p.id === id);
  const docs = documents.filter(d => d.patientId === id);
  const rehab = rehabPrograms.find(r => r.patientId === id);
  const updates = recoveryUpdates.filter(u => u.patientId === id);

  // Upload document state
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [docType, setDocType] = useState<MedicalDocument['type']>('Discharge Summary');
  const [docName, setDocName] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Recovery update state
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [updateForm, setUpdateForm] = useState({ stage: '', notes: '', doctorNotes: '', symptoms: '' });
  const [updateSuccess, setUpdateSuccess] = useState(false);

  const handleFileSelect = (file: File) => {
    setSelectedFile(file);
    if (!docName) setDocName(file.name.replace(/\.[^/.]+$/, ''));
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFileSelect(file);
  };

  const handleUpload = () => {
    if (!selectedFile && !docName.trim()) return;
    const name = docName.trim() || selectedFile?.name || 'Untitled Document';
    addDocument({
      id: `doc-${Date.now()}`,
      patientId: id!,
      name,
      type: docType,
      date: new Date().toISOString().split('T')[0],
      doctorName: user?.name || 'Doctor',
    });
    setUploadSuccess(true);
    setTimeout(() => {
      setShowUploadModal(false);
      setUploadSuccess(false);
      setSelectedFile(null);
      setDocName('');
      setDocType('Discharge Summary');
    }, 1200);
  };

  const handleAddUpdate = () => {
    if (!updateForm.stage.trim() || !updateForm.notes.trim()) return;
    addRecoveryUpdate({
      id: `ru-${Date.now()}`,
      patientId: id!,
      date: new Date().toISOString().split('T')[0],
      stage: updateForm.stage.trim(),
      notes: updateForm.notes.trim(),
      symptoms: updateForm.symptoms ? updateForm.symptoms.split(',').map(s => s.trim()).filter(Boolean) : [],
      doctorNotes: updateForm.doctorNotes.trim() || undefined,
    });
    setUpdateSuccess(true);
    setTimeout(() => {
      setShowUpdateModal(false);
      setUpdateSuccess(false);
      setUpdateForm({ stage: '', notes: '', doctorNotes: '', symptoms: '' });
    }, 1200);
  };

  const handleDownload = (doc: MedicalDocument) => {
    const content = `Document: ${doc.name}\nType: ${doc.type}\nDate: ${doc.date}\nDoctor: ${doc.doctorName}\nPatient: ${patient?.name}\n\n[Document content stored in system]`;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${doc.name}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!patient) return (
    <DashboardShell>
      <p className="text-muted-foreground">Patient not found.</p>
      <Link to="/doctor/patients" className="text-primary text-sm hover:underline">Back to Patients</Link>
    </DashboardShell>
  );

  return (
    <DashboardShell>
      <Link to="/doctor/patients" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
        <ArrowLeft size={16} /> Back to Patients
      </Link>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">{patient.name}</h1>
          <p className="text-muted-foreground text-sm mt-1">{patient.patientId} · {patient.surgery}</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setShowUpdateModal(true)} className="btn-primary gap-2">
            <Edit3 size={16} /> Add Update
          </button>
          <button onClick={() => setShowUploadModal(true)} className="btn-outline gap-2">
            <Upload size={16} /> Upload Document
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Patient Info */}
        <div className="card-medical">
          <h3 className="font-bold text-foreground mb-4">Patient Information</h3>
          <dl className="space-y-3 text-sm">
            {[
              ['Name', patient.name], ['Patient ID', patient.patientId], ['Surgery', patient.surgery],
              ['Surgery Date', patient.surgeryDate], ['Doctor', patient.treatingDoctor],
              ['DOB', patient.dateOfBirth], ['Email', patient.email], ['Phone', patient.contactNumber],
            ].map(([label, val]) => (
              <div key={label} className="flex justify-between gap-2">
                <dt className="text-muted-foreground shrink-0">{label}</dt>
                <dd className="font-medium text-foreground text-right">{val}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Recovery Tracking */}
        <div className="card-medical">
          <h3 className="font-bold text-foreground mb-4">Recovery Tracking</h3>
          <div className="mb-4">
            <p className="text-sm text-muted-foreground">Current Stage</p>
            <p className="font-bold text-primary mt-1">{patient.recoveryStage}</p>
          </div>
          <div className="mb-4">
            <p className="text-sm text-muted-foreground mb-2">Progress Notes</p>
            {patient.progressNotes.map((note, i) => (
              <p key={i} className="text-sm text-foreground mb-1">• {note}</p>
            ))}
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-2">Reported Symptoms</p>
            {patient.symptoms.length > 0
              ? patient.symptoms.map((s, i) => <span key={i} className="badge-status-warning mr-2 mb-1 inline-block">{s}</span>)
              : <p className="text-sm text-accent">No symptoms reported</p>}
          </div>
        </div>

        {/* Rehabilitation Plan */}
        <div className="card-medical">
          <h3 className="font-bold text-foreground mb-4">Rehabilitation Plan</h3>
          {rehab ? (
            <div className="space-y-3 text-sm">
              {[['Center', rehab.centerName], ['Therapy', rehab.therapy], ['Sessions', rehab.sessions], ['Therapist', rehab.therapist]].map(([l, v]) => (
                <div key={l} className="flex justify-between"><span className="text-muted-foreground">{l}</span><span className="font-medium text-foreground">{v}</span></div>
              ))}
              <div>
                <p className="text-muted-foreground mb-1">Progress</p>
                <div className="w-full bg-muted rounded-full h-2">
                  <div className="bg-accent rounded-full h-2 transition-all" style={{ width: `${rehab.progress}%` }} />
                </div>
                <p className="text-xs text-muted-foreground mt-1">{rehab.progress}% complete</p>
              </div>
              <div>
                <p className="text-muted-foreground mb-1">Exercise Plan</p>
                {rehab.exercisePlan.map((ex, i) => <p key={i} className="text-foreground">• {ex}</p>)}
              </div>
            </div>
          ) : <p className="text-sm text-muted-foreground">No rehabilitation plan assigned.</p>}
        </div>
      </div>

      {/* Medical Documents */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-foreground">Medical Documents ({docs.length})</h3>
          <button onClick={() => setShowUploadModal(true)} className="text-sm text-primary font-medium hover:underline">+ Upload</button>
        </div>
        {docs.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {docs.map((doc) => (
              <div key={doc.id} className="card-medical-hover flex items-start gap-3">
                <div className="w-9 h-9 rounded-inner bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                  <FileText size={16} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-medium text-foreground text-sm truncate">{doc.name}</p>
                  <div className="flex items-center gap-1.5 mt-1 flex-wrap">
                    <span className={typeColor(doc.type)}>{doc.type}</span>
                    <span className="text-xs text-muted-foreground">{doc.date}</span>
                  </div>
                </div>
                <button onClick={() => handleDownload(doc)}
                  className="p-1.5 rounded text-muted-foreground hover:text-primary hover:bg-primary/5 transition-colors flex-shrink-0" title="Download">
                  <Download size={14} />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="card-medical text-center py-8">
            <FileText size={28} className="mx-auto text-muted-foreground mb-2" />
            <p className="text-sm text-muted-foreground">No documents uploaded yet.</p>
            <button onClick={() => setShowUploadModal(true)} className="btn-primary mt-3 gap-2 text-sm">
              <Upload size={14} /> Upload First Document
            </button>
          </div>
        )}
      </div>

      {/* Recovery Timeline */}
      {updates.length > 0 && (
        <div>
          <h3 className="text-lg font-bold text-foreground mb-4">Recovery Timeline</h3>
          <div className="card-medical">
            {updates.map((u, i) => (
              <div key={u.id} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className={`w-3.5 h-3.5 rounded-full border-2 ${i === 0 ? 'border-primary bg-primary/20' : 'border-accent bg-accent'}`} />
                  {i < updates.length - 1 && <div className="w-0.5 flex-1 bg-border min-h-[24px]" />}
                </div>
                <div className="pb-6">
                  <p className={`text-sm font-bold ${i === 0 ? 'text-primary' : 'text-foreground'}`}>{u.stage}</p>
                  <p className="text-xs text-muted-foreground tabular-nums mb-1">{u.date}</p>
                  <p className="text-sm text-foreground">{u.notes}</p>
                  {u.symptoms.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-1">
                      {u.symptoms.map((s, si) => <span key={si} className="badge-status-warning">{s}</span>)}
                    </div>
                  )}
                  {u.doctorNotes && <p className="text-sm text-primary mt-1">Dr: {u.doctorNotes}</p>}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── Upload Document Modal ─────────────────────────────────────────── */}
      <Modal isOpen={showUploadModal} onClose={() => { setShowUploadModal(false); setSelectedFile(null); setDocName(''); setUploadSuccess(false); }} title="Upload Document">
        {uploadSuccess ? (
          <div className="flex flex-col items-center py-6 gap-3">
            <CheckCircle size={40} className="text-accent" />
            <p className="font-medium text-foreground">Document uploaded successfully</p>
          </div>
        ) : (
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">Document Type</label>
              <select value={docType} onChange={(e) => setDocType(e.target.value as MedicalDocument['type'])} className="input-medical">
                {DOC_TYPES.map(t => <option key={t}>{t}</option>)}
              </select>
            </div>

            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">Document Name</label>
              <input value={docName} onChange={(e) => setDocName(e.target.value)}
                className="input-medical" placeholder="e.g. Post-Op Prescription" />
            </div>

            {/* Drop zone */}
            <div
              onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`border-2 border-dashed rounded-inner p-8 text-center cursor-pointer transition-colors ${
                dragOver ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50 hover:bg-muted/30'
              }`}>
              <input ref={fileInputRef} type="file" className="hidden"
                accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.txt"
                onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFileSelect(f); }} />
              {selectedFile ? (
                <div className="flex items-center justify-center gap-3">
                  <FileText size={20} className="text-primary" />
                  <div className="text-left">
                    <p className="text-sm font-medium text-foreground">{selectedFile.name}</p>
                    <p className="text-xs text-muted-foreground">{(selectedFile.size / 1024).toFixed(1)} KB</p>
                  </div>
                  <button type="button" onClick={(e) => { e.stopPropagation(); setSelectedFile(null); }}
                    className="ml-2 text-muted-foreground hover:text-destructive transition-colors">
                    <X size={16} />
                  </button>
                </div>
              ) : (
                <>
                  <Upload size={24} className="mx-auto text-muted-foreground mb-2" />
                  <p className="text-sm font-medium text-foreground">Click or drag file here</p>
                  <p className="text-xs text-muted-foreground mt-1">PDF, DOC, JPG, PNG up to 10MB</p>
                </>
              )}
            </div>

            <button
              onClick={handleUpload}
              disabled={!selectedFile && !docName.trim()}
              className="btn-primary w-full gap-2 disabled:opacity-50">
              <Upload size={16} /> Upload Document
            </button>
          </div>
        )}
      </Modal>

      {/* ── Add Recovery Update Modal ─────────────────────────────────────── */}
      <Modal isOpen={showUpdateModal} onClose={() => { setShowUpdateModal(false); setUpdateSuccess(false); setUpdateForm({ stage: '', notes: '', doctorNotes: '', symptoms: '' }); }} title="Add Recovery Update">
        {updateSuccess ? (
          <div className="flex flex-col items-center py-6 gap-3">
            <CheckCircle size={40} className="text-accent" />
            <p className="font-medium text-foreground">Recovery update added</p>
          </div>
        ) : (
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">Recovery Stage <span className="text-destructive">*</span></label>
              <input value={updateForm.stage} onChange={(e) => setUpdateForm(p => ({ ...p, stage: e.target.value }))}
                className="input-medical" placeholder="e.g. Physical Therapy, Early Recovery" />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">Progress Notes <span className="text-destructive">*</span></label>
              <textarea value={updateForm.notes} onChange={(e) => setUpdateForm(p => ({ ...p, notes: e.target.value }))}
                className="input-medical min-h-[80px] resize-none" placeholder="Describe patient's current condition and progress..." />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">Doctor's Notes</label>
              <textarea value={updateForm.doctorNotes} onChange={(e) => setUpdateForm(p => ({ ...p, doctorNotes: e.target.value }))}
                className="input-medical min-h-[70px] resize-none" placeholder="Medical observations and instructions..." />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">Symptoms (comma-separated)</label>
              <input value={updateForm.symptoms} onChange={(e) => setUpdateForm(p => ({ ...p, symptoms: e.target.value }))}
                className="input-medical" placeholder="e.g. Mild swelling, Morning stiffness" />
            </div>
            <button
              onClick={handleAddUpdate}
              disabled={!updateForm.stage.trim() || !updateForm.notes.trim()}
              className="btn-primary w-full disabled:opacity-50">
              Submit Update
            </button>
          </div>
        )}
      </Modal>
    </DashboardShell>
  );
};

export default PatientDetail;
