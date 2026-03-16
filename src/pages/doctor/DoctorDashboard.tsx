import React from 'react';
import DashboardShell from '@/components/layout/DashboardShell';
import StatCard from '@/components/shared/StatCard';
import { useAppData } from '@/context/AppContext';
import { useAuth } from '@/context/AuthContext';
import { Users, Calendar, Activity, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

const DoctorDashboard: React.FC = () => {
  const { user } = useAuth();
  const { appointments, patients } = useAppData();

  const activePatients = patients.filter(p => p.status !== 'Completed');
  const requestedAppts = appointments.filter(a => a.status === 'Scheduled' || a.status === 'Requested');
  const upcomingAppts = appointments.filter(a => a.status !== 'Completed' && a.status !== 'Cancelled');

  return (
    <DashboardShell>
      <div>
        <h1 className="text-2xl font-bold text-foreground">Dashboard Overview</h1>
        <p className="text-muted-foreground text-sm mt-1">Welcome back, {user?.name || 'Doctor'}</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Patients Under Recovery" value={activePatients.length} icon={Users} variant="primary" />
        <StatCard label="Requested Appointments" value={requestedAppts.length} icon={Calendar} variant="accent" />
        <StatCard label="Active Rehab Plans" value={3} icon={Activity} />
        <StatCard label="Recent Updates" value={5} icon={Clock} trend="+2 today" />
      </div>

      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-foreground">Recent Patient Updates</h2>
          <Link to="/doctor/patients" className="text-sm text-primary font-medium hover:underline">View All</Link>
        </div>
        <div className="bg-card rounded-card overflow-hidden" style={{ boxShadow: 'var(--shadow-subtle)' }}>
          <div className="overflow-x-auto">
            <table className="table-medical">
              <thead>
                <tr><th>Patient</th><th>Surgery</th><th>Status</th><th>Last Update</th><th></th></tr>
              </thead>
              <tbody>
                {patients.slice(0, 4).map((p) => (
                  <tr key={p.id}>
                    <td className="font-medium text-foreground">{p.name}</td>
                    <td className="text-muted-foreground">{p.surgery}</td>
                    <td>
                      <span className={p.status === 'Needs Attention' ? 'badge-status-warning' : p.status === 'Completed' ? 'badge-status-primary' : 'badge-status-active'}>
                        {p.status}
                      </span>
                    </td>
                    <td className="text-muted-foreground tabular-nums">{p.lastUpdate}</td>
                    <td className="text-right">
                      <Link to={`/doctor/patients/${p.id}`} className="text-primary text-sm font-medium hover:underline">View</Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-foreground">Requested Appointments</h2>
          <Link to="/doctor/appointments" className="text-sm text-primary font-medium hover:underline">View All</Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {upcomingAppts.slice(0, 3).map((a) => (
            <div key={a.id} className="card-medical-hover">
              <p className="font-medium text-foreground">{a.patientName}</p>
              <p className="text-sm text-muted-foreground mt-1">{a.type}</p>
              <div className="flex items-center justify-between mt-3">
                <span className="text-sm text-muted-foreground tabular-nums">{a.date} · {a.time}</span>
                <span className={a.status === 'Confirmed' ? 'badge-status-active' : 'badge-status-primary'}>{a.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardShell>
  );
};

export default DoctorDashboard;
