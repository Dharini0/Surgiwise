import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import DashboardShell from '@/components/layout/DashboardShell';
import Modal from '@/components/shared/Modal';
import { useAppData } from '@/context/AppContext';
import { ArrowLeft, Upload, Edit3 } from 'lucide-react';

const RehabProgramDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { rehabPrograms } = useAppData();
  const program = rehabPrograms.find(p => p.id === id);
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [showNotesModal, setShowNotesModal] = useState(false);

  if (!program) return (
    <DashboardShell>
      <p className="text-muted-foreground">Program not found.</p>
      <Link to="/rehab/patients" className="text-primary text-sm hover:underline">Back</Link>
    </DashboardShell>
  );

  return (
    <DashboardShell>
      <Link to="/rehab/patients" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
        <ArrowLeft size={16} /> Back to Patients
      </Link>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">{program.patientName}</h1>
          <p className="text-muted-foreground text-sm mt-1">{program.surgeryType} · {program.therapy}</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setShowUpdateModal(true)} className="btn-primary gap-2"><Edit3 size={16} /> Update Progress</button>
          <button onClick={() => setShowNotesModal(true)} className="btn-outline gap-2"><Upload size={16} /> Upload Notes</button>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="card-medical">
          <h3 className="font-bold text-foreground mb-4">Therapy Details</h3>
          <dl className="space-y-3 text-sm">
            {[
              ['Patient', program.patientName], ['Surgery', program.surgeryType],
              ['Therapy', program.therapy], ['Therapist', program.therapist],
              ['Sessions', program.sessions], ['Center', program.centerName],
            ].map(([l, v]) => (
              <div key={l} className="flex justify-between">
                <dt className="text-muted-foreground">{l}</dt>
                <dd className="font-medium text-foreground">{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="card-medical">
          <h3 className="font-bold text-foreground mb-4">Progress</h3>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">Completion</span>
            <span className="text-lg font-bold text-accent">{program.progress}%</span>
          </div>
          <div className="w-full bg-muted rounded-full h-3 mb-6">
            <div className="bg-accent rounded-full h-3 transition-all" style={{ width: `${program.progress}%` }} />
          </div>

          <h4 className="text-sm font-medium text-foreground mb-3">Exercise Plan</h4>
          <div className="space-y-2">
            {program.exercisePlan.map((ex, i) => (
              <div key={i} className="flex items-center gap-3 bg-muted/50 rounded-inner p-3">
                <div className="w-6 h-6 rounded-full bg-accent/10 text-accent flex items-center justify-center text-xs font-bold">{i + 1}</div>
                <p className="text-sm text-foreground">{ex}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Modal isOpen={showUpdateModal} onClose={() => setShowUpdateModal(false)} title="Update Therapy Progress">
        <div className="space-y-4">
          <div><label className="text-sm font-medium text-foreground mb-1.5 block">Progress (%)</label>
            <input type="number" min="0" max="100" defaultValue={program.progress} className="input-medical" /></div>
          <div><label className="text-sm font-medium text-foreground mb-1.5 block">Session Notes</label>
            <textarea className="input-medical min-h-[80px] resize-none" placeholder="Notes from this session..." /></div>
          <button onClick={() => setShowUpdateModal(false)} className="btn-primary w-full">Update Progress</button>
        </div>
      </Modal>

      <Modal isOpen={showNotesModal} onClose={() => setShowNotesModal(false)} title="Upload Therapy Notes">
        <div className="space-y-4">
          <div className="border-2 border-dashed border-border rounded-inner p-8 text-center">
            <Upload size={24} className="mx-auto text-muted-foreground mb-2" />
            <p className="text-sm text-muted-foreground">Click or drag to upload therapy notes</p>
          </div>
          <div><label className="text-sm font-medium text-foreground mb-1.5 block">Description</label>
            <input className="input-medical" placeholder="Brief description..." /></div>
          <button onClick={() => setShowNotesModal(false)} className="btn-primary w-full">Upload</button>
        </div>
      </Modal>
    </DashboardShell>
  );
};

export default RehabProgramDetail;
