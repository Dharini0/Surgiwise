import React, { useState } from 'react';
import DashboardShell from '@/components/layout/DashboardShell';
import Modal from '@/components/shared/Modal';
import { useAppData } from '@/context/AppContext';
import { useAuth } from '@/context/AuthContext';
import { Plus } from 'lucide-react';

const PatientRecovery: React.FC = () => {
  const { user } = useAuth();
  const { recoveryUpdates, addRecoveryUpdate } = useAppData();
  const patientId = user?.id || 'p1';
  const myUpdates = recoveryUpdates.filter(u => u.patientId === patientId);

  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [form, setForm] = useState({ stage: '', notes: '', symptoms: '' });

  const handleSubmit = () => {
    if (!form.stage || !form.notes) return;
    addRecoveryUpdate({
      id: `ru-${Date.now()}`,
      patientId,
      date: new Date().toISOString().split('T')[0],
      stage: form.stage,
      notes: form.notes,
      symptoms: form.symptoms ? form.symptoms.split(',').map(s => s.trim()).filter(Boolean) : [],
    });
    setForm({ stage: '', notes: '', symptoms: '' });
    setShowUpdateModal(false);
  };

  return (
    <DashboardShell>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-foreground">My Recovery Tracker</h1>
        <button onClick={() => setShowUpdateModal(true)} className="btn-primary gap-2"><Plus size={16} /> Submit Update</button>
      </div>

      <div className="card-medical">
        <h3 className="font-bold text-foreground mb-6">Recovery Timeline</h3>
        {myUpdates.length === 0 && (
          <p className="text-sm text-muted-foreground">No recovery updates yet. Submit your first update.</p>
        )}
        {myUpdates.map((u, i) => (
          <div key={u.id} className="flex gap-4">
            <div className="flex flex-col items-center">
              <div className={`w-4 h-4 rounded-full border-2 ${i === 0 ? 'border-primary bg-primary/20' : 'border-accent bg-accent'}`} />
              {i < myUpdates.length - 1 && <div className="w-0.5 flex-1 bg-border" />}
            </div>
            <div className="pb-8 flex-1">
              <div className="flex items-start justify-between">
                <div>
                  <p className={`text-sm font-bold ${i === 0 ? 'text-primary' : 'text-foreground'}`}>{u.stage}</p>
                  <p className="text-xs text-muted-foreground tabular-nums">{u.date}</p>
                </div>
                {i === 0 && <span className="badge-status-primary">Latest</span>}
              </div>
              <p className="text-sm text-muted-foreground mt-2">{u.notes}</p>
              {u.symptoms.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-1">
                  {u.symptoms.map((s, si) => <span key={si} className="badge-status-warning">{s}</span>)}
                </div>
              )}
              {u.doctorNotes && (
                <div className="mt-2 bg-primary/5 rounded-inner p-3">
                  <p className="text-xs font-medium text-primary">Doctor's Note</p>
                  <p className="text-sm text-foreground mt-0.5">{u.doctorNotes}</p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <Modal isOpen={showUpdateModal} onClose={() => setShowUpdateModal(false)} title="Submit Recovery Update">
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">Recovery Stage</label>
            <input value={form.stage} onChange={(e) => setForm(p => ({ ...p, stage: e.target.value }))}
              className="input-medical" placeholder="e.g. Physical Therapy, Early Recovery" />
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">How are you feeling?</label>
            <textarea value={form.notes} onChange={(e) => setForm(p => ({ ...p, notes: e.target.value }))}
              className="input-medical min-h-[100px] resize-none" placeholder="Describe your current condition..." />
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">Symptoms (comma-separated)</label>
            <input value={form.symptoms} onChange={(e) => setForm(p => ({ ...p, symptoms: e.target.value }))}
              className="input-medical" placeholder="e.g. Mild pain, Swelling" />
          </div>
          <button onClick={handleSubmit} className="btn-primary w-full">Submit Update</button>
        </div>
      </Modal>
    </DashboardShell>
  );
};

export default PatientRecovery;
