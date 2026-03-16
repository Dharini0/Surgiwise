import React from 'react';
import DashboardShell from '@/components/layout/DashboardShell';
import StatCard from '@/components/shared/StatCard';
import { useAppData } from '@/context/AppContext';
import { useAuth } from '@/context/AuthContext';
import { Activity, Calendar, Heart, FileText, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

const PatientDashboard: React.FC = () => {
  const { user } = useAuth();
  const { appointments, documents, recoveryUpdates, communityPosts, rehabPrograms } = useAppData();

  const patientId = user?.id || 'p1';
  const myAppts = appointments.filter(a => a.patientId === patientId && a.status !== 'Completed' && a.status !== 'Cancelled');
  const myDocs = documents.filter(d => d.patientId === patientId);
  const myUpdates = recoveryUpdates.filter(u => u.patientId === patientId);
  const myPosts = communityPosts.filter(p => p.authorId === patientId);
  const rehab = rehabPrograms.find(r => r.patientId === patientId);

  return (
    <DashboardShell>
      <div>
        <h1 className="text-2xl font-bold text-foreground">Welcome Back, {user?.name?.split(' ')[0] || 'Patient'}</h1>
        <p className="text-muted-foreground text-sm mt-1">Here's your recovery overview</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Upcoming Appointments" value={myAppts.length} icon={Calendar} variant="primary" />
        <StatCard label="Recovery Updates" value={myUpdates.length} icon={Activity} variant="accent" />
        <StatCard label="Medical Records" value={myDocs.length} icon={FileText} />
        <StatCard label="Community Posts" value={myPosts.length} icon={Users} trend={`${rehab?.progress || 0}% rehab progress`} />
      </div>

      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-foreground">Recent Recovery Updates</h2>
          <Link to="/patient/recovery" className="text-sm text-primary font-medium hover:underline">View All</Link>
        </div>
        <div className="space-y-3">
          {myUpdates.slice(0, 2).map(u => (
            <div key={u.id} className="card-medical">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-bold text-foreground text-sm">{u.stage}</p>
                  <p className="text-xs text-muted-foreground tabular-nums">{u.date}</p>
                </div>
                <span className="badge-status-active">Active</span>
              </div>
              <p className="text-sm text-muted-foreground mt-2">{u.notes}</p>
              {u.doctorNotes && <p className="text-sm text-primary mt-1">Dr: {u.doctorNotes}</p>}
            </div>
          ))}
          {myUpdates.length === 0 && (
            <p className="text-sm text-muted-foreground">No recovery updates yet.</p>
          )}
        </div>
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        <Link to="/patient/recovery" className="card-medical-hover text-center">
          <Activity size={24} className="mx-auto text-primary mb-2" />
          <p className="font-medium text-foreground text-sm">Submit Recovery Update</p>
        </Link>
        <Link to="/patient/appointments" className="card-medical-hover text-center">
          <Calendar size={24} className="mx-auto text-primary mb-2" />
          <p className="font-medium text-foreground text-sm">Book Appointment</p>
        </Link>
        <Link to="/patient/community" className="card-medical-hover text-center">
          <Heart size={24} className="mx-auto text-primary mb-2" />
          <p className="font-medium text-foreground text-sm">Peer Community</p>
        </Link>
      </div>
    </DashboardShell>
  );
};

export default PatientDashboard;
