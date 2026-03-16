import React, { useState } from 'react';
import DashboardShell from '@/components/layout/DashboardShell';
import { useAuth } from '@/context/AuthContext';

const RehabProfile: React.FC = () => {
  const { user, updateUser } = useAuth();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    name: user?.name || '',
    contactNumber: user?.contactNumber || '',
    services: (user?.servicesProvided || []).join(', '),
  });

  const handleSave = () => {
    updateUser({
      name: form.name,
      contactNumber: form.contactNumber,
      servicesProvided: form.services.split(',').map(s => s.trim()).filter(Boolean),
    });
    setEditing(false);
  };

  const initials = (user?.name || 'ER').split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();

  return (
    <DashboardShell>
      <h1 className="text-2xl font-bold text-foreground">Rehab Center Profile</h1>
      <div className="max-w-2xl">
        <div className="card-medical">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 rounded-full bg-accent/10 text-accent flex items-center justify-center text-xl font-bold">
              {initials}
            </div>
            <div>
              <h2 className="text-lg font-bold text-foreground">{user?.name}</h2>
              <p className="text-sm text-muted-foreground">Rehabilitation Center</p>
            </div>
          </div>

          {editing ? (
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-foreground mb-1.5 block">Center Name</label>
                <input value={form.name} onChange={(e) => setForm(p => ({ ...p, name: e.target.value }))} className="input-medical" />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-1.5 block">Contact Number</label>
                <input value={form.contactNumber} onChange={(e) => setForm(p => ({ ...p, contactNumber: e.target.value }))} className="input-medical" type="tel" />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-1.5 block">Services (comma-separated)</label>
                <input value={form.services} onChange={(e) => setForm(p => ({ ...p, services: e.target.value }))} className="input-medical" placeholder="Physical Therapy, Occupational Therapy" />
              </div>
              <div className="flex gap-3 pt-2">
                <button onClick={handleSave} className="btn-primary flex-1">Save Changes</button>
                <button onClick={() => setEditing(false)} className="btn-outline flex-1">Cancel</button>
              </div>
            </div>
          ) : (
            <>
              <dl className="space-y-1">
                {[
                  ['Center Name', user?.name],
                  ['Email', user?.email],
                  ['Center ID', user?.rehabCenterId],
                  ['Contact Number', user?.contactNumber],
                  ['Services Offered', (user?.servicesProvided || []).join(', ')],
                ].map(([label, value]) => value ? (
                  <div key={label} className="flex flex-col sm:flex-row sm:items-center justify-between py-3 border-b border-border last:border-0">
                    <dt className="text-sm text-muted-foreground">{label}</dt>
                    <dd className="text-sm font-medium text-foreground mt-1 sm:mt-0">{value}</dd>
                  </div>
                ) : null)}
              </dl>
              <button onClick={() => setEditing(true)} className="btn-primary mt-6">Edit Profile</button>
            </>
          )}
        </div>
      </div>
    </DashboardShell>
  );
};

export default RehabProfile;
