import React, { useState } from 'react';
import DashboardShell from '@/components/layout/DashboardShell';
import { useAuth } from '@/context/AuthContext';
import { Camera } from 'lucide-react';

const PatientProfile: React.FC = () => {
  const { user, updateUser } = useAuth();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    name: user?.name || '',
    age: user?.age || '',
    contactNumber: user?.contactNumber || '',
    address: user?.address || '',
    emergencyContact: user?.emergencyContact || '',
    dateOfBirth: user?.dateOfBirth || '',
  });

  const handleSave = () => {
    updateUser(form);
    setEditing(false);
  };

  const initials = (user?.name || 'JW').split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();

  return (
    <DashboardShell>
      <h1 className="text-2xl font-bold text-foreground">My Profile</h1>
      <div className="max-w-2xl">
        <div className="card-medical">
          <div className="flex items-center gap-4 mb-6">
            <div className="relative">
              <div className="w-16 h-16 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xl font-bold">
                {initials}
              </div>
              {editing && (
                <button className="absolute -bottom-1 -right-1 w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center">
                  <Camera size={12} />
                </button>
              )}
            </div>
            <div>
              <h2 className="text-lg font-bold text-foreground">{user?.name}</h2>
              <p className="text-sm text-muted-foreground">Patient · {user?.patientId}</p>
            </div>
          </div>

          {editing ? (
            <div className="space-y-4">
              {[
                { label: 'Full Name', key: 'name' },
                { label: 'Age', key: 'age' },
                { label: 'Date of Birth', key: 'dateOfBirth', type: 'date' },
                { label: 'Contact Number', key: 'contactNumber', type: 'tel' },
                { label: 'Address', key: 'address' },
                { label: 'Emergency Contact', key: 'emergencyContact', type: 'tel' },
              ].map(({ label, key, type = 'text' }) => (
                <div key={key}>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">{label}</label>
                  <input
                    type={type}
                    value={form[key as keyof typeof form]}
                    onChange={(e) => setForm(prev => ({ ...prev, [key]: e.target.value }))}
                    className="input-medical"
                    placeholder={label}
                  />
                </div>
              ))}
              <div className="flex gap-3 pt-2">
                <button onClick={handleSave} className="btn-primary flex-1">Save Changes</button>
                <button onClick={() => setEditing(false)} className="btn-outline flex-1">Cancel</button>
              </div>
            </div>
          ) : (
            <>
              <dl className="space-y-1">
                {[
                  ['Full Name', user?.name],
                  ['Age', user?.age],
                  ['Date of Birth', user?.dateOfBirth],
                  ['Email', user?.email],
                  ['Patient ID', user?.patientId],
                  ['Contact Number', user?.contactNumber],
                  ['Address', user?.address],
                  ['Emergency Contact', user?.emergencyContact],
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

export default PatientProfile;
