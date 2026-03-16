import React from 'react';
import DashboardShell from '@/components/layout/DashboardShell';
import StatCard from '@/components/shared/StatCard';
import { useAppData } from '@/context/AppContext';
import { useAuth } from '@/context/AuthContext';
import { Users, Calendar, Activity } from 'lucide-react';
import { Link } from 'react-router-dom';

const RehabDashboard: React.FC = () => {
  const { user } = useAuth();
  const { rehabPrograms } = useAppData();
  const activePrograms = rehabPrograms.filter(r => r.status === 'Active');

  return (
    <DashboardShell>
      <div>
        <h1 className="text-2xl font-bold text-foreground">Dashboard Overview</h1>
        <p className="text-muted-foreground text-sm mt-1">{user?.name || 'Rehabilitation Center'}</p>
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        <StatCard label="Patients Assigned" value={rehabPrograms.length} icon={Users} variant="primary" />
        <StatCard label="Upcoming Sessions" value={8} icon={Calendar} variant="accent" />
        <StatCard label="Active Programs" value={activePrograms.length} icon={Activity} />
      </div>

      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-foreground">Active Rehabilitation Programs</h2>
          <Link to="/rehab/patients" className="text-sm text-primary font-medium hover:underline">View All</Link>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          {activePrograms.map(p => (
            <div key={p.id} className="card-medical-hover">
              <div className="flex items-center justify-between mb-3">
                <p className="font-medium text-foreground">{p.patientName}</p>
                <span className="badge-status-active">{p.status}</span>
              </div>
              <p className="text-sm text-muted-foreground">{p.surgeryType} · {p.therapy}</p>
              <p className="text-xs text-muted-foreground mt-1">Therapist: {p.therapist}</p>
              <div className="mt-3">
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-muted-foreground">Progress</span>
                  <span className="font-medium text-accent">{p.progress}%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div className="bg-accent rounded-full h-2 transition-all" style={{ width: `${p.progress}%` }} />
                </div>
              </div>
              <Link to={`/rehab/programs/${p.id}`} className="text-primary text-sm font-medium hover:underline mt-3 inline-block">
                View Details
              </Link>
            </div>
          ))}
        </div>
      </div>
    </DashboardShell>
  );
};

export default RehabDashboard;
