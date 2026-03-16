import React, { useState } from 'react';
import DashboardShell from '@/components/layout/DashboardShell';
import StatCard from '@/components/shared/StatCard';
import { useAppData } from '@/context/AppContext';
import { Users, Calendar, Activity, ShieldCheck, Trash2, CheckCircle } from 'lucide-react';

type Tab = 'overview' | 'doctors' | 'patients' | 'rehab' | 'appointments' | 'community';

const mockDoctors = [
  { id: 'd1', name: 'Dr. Sarah Chen', specialty: 'Orthopedic Surgery', status: 'Approved', email: 'doctor@surgiwise.com' },
  { id: 'd2', name: 'Dr. James Park', specialty: 'Cardiology', status: 'Pending', email: 'jpark@hospital.com' },
  { id: 'd3', name: 'Dr. Lisa Wong', specialty: 'Neurology', status: 'Approved', email: 'lwong@hospital.com' },
];

const mockRehabCenters = [
  { id: 'r1', name: 'Eastside Rehab Center', services: 'Physical Therapy, Occupational Therapy', status: 'Active' },
  { id: 'r2', name: 'Westview Recovery', services: 'Aquatic Therapy, Sports Rehab', status: 'Active' },
];

const AdminDashboard: React.FC = () => {
  const { appointments, communityPosts, patients, removePost } = useAppData();
  const [activeTab, setActiveTab] = useState<Tab>('overview');
  const [doctorList, setDoctorList] = useState(mockDoctors);

  const approveDoctor = (id: string) =>
    setDoctorList(prev => prev.map(d => d.id === id ? { ...d, status: 'Approved' } : d));

  const tabs: { key: Tab; label: string }[] = [
    { key: 'overview', label: 'Overview' },
    { key: 'doctors', label: 'Doctors' },
    { key: 'patients', label: 'Patients' },
    { key: 'rehab', label: 'Rehab Centers' },
    { key: 'appointments', label: 'Appointments' },
    { key: 'community', label: 'Community' },
  ];

  return (
    <DashboardShell>
      <div className="flex items-center gap-3">
        <ShieldCheck size={24} className="text-primary" />
        <div>
          <h1 className="text-2xl font-bold text-foreground">Admin Control Panel</h1>
          <p className="text-muted-foreground text-sm">Platform management and oversight</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 flex-wrap border-b border-border pb-0">
        {tabs.map(t => (
          <button key={t.key} onClick={() => setActiveTab(t.key)}
            className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors ${
              activeTab === t.key ? 'bg-primary/10 text-primary border-b-2 border-primary' : 'text-muted-foreground hover:text-foreground'
            }`}>
            {t.label}
          </button>
        ))}
      </div>

      {/* Overview */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard label="Total Doctors" value={doctorList.length} icon={Users} variant="primary" />
            <StatCard label="Total Patients" value={patients.length} icon={Users} variant="accent" />
            <StatCard label="Rehab Centers" value={mockRehabCenters.length} icon={Activity} />
            <StatCard label="Total Appointments" value={appointments.length} icon={Calendar} />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="card-medical">
              <h3 className="font-bold text-foreground mb-3">Appointment Status</h3>
              {(['Scheduled', 'Confirmed', 'Completed', 'Cancelled'] as const).map(status => {
                const count = appointments.filter(a => a.status === status).length;
                return (
                  <div key={status} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                    <span className="text-sm text-muted-foreground">{status}</span>
                    <span className="text-sm font-medium text-foreground">{count}</span>
                  </div>
                );
              })}
            </div>
            <div className="card-medical">
              <h3 className="font-bold text-foreground mb-3">Community Activity</h3>
              <div className="space-y-2">
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-sm text-muted-foreground">Total Posts</span>
                  <span className="text-sm font-medium text-foreground">{communityPosts.length}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-sm text-muted-foreground">Total Comments</span>
                  <span className="text-sm font-medium text-foreground">{communityPosts.reduce((s, p) => s + p.comments.length, 0)}</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-sm text-muted-foreground">Total Likes</span>
                  <span className="text-sm font-medium text-foreground">{communityPosts.reduce((s, p) => s + p.likes, 0)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Doctors */}
      {activeTab === 'doctors' && (
        <div className="bg-card rounded-card overflow-hidden" style={{ boxShadow: 'var(--shadow-subtle)' }}>
          <div className="overflow-x-auto">
            <table className="table-medical">
              <thead><tr><th>Name</th><th>Specialty</th><th>Email</th><th>Status</th><th></th></tr></thead>
              <tbody>
                {doctorList.map(d => (
                  <tr key={d.id}>
                    <td className="font-medium text-foreground">{d.name}</td>
                    <td className="text-muted-foreground">{d.specialty}</td>
                    <td className="text-muted-foreground">{d.email}</td>
                    <td><span className={d.status === 'Approved' ? 'badge-status-active' : 'badge-status-warning'}>{d.status}</span></td>
                    <td className="text-right">
                      {d.status === 'Pending' && (
                        <button onClick={() => approveDoctor(d.id)} className="flex items-center gap-1 text-accent text-sm font-medium hover:underline ml-auto">
                          <CheckCircle size={14} /> Approve
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Patients */}
      {activeTab === 'patients' && (
        <div className="bg-card rounded-card overflow-hidden" style={{ boxShadow: 'var(--shadow-subtle)' }}>
          <div className="overflow-x-auto">
            <table className="table-medical">
              <thead><tr><th>Name</th><th>Patient ID</th><th>Surgery</th><th>Status</th><th>Doctor</th></tr></thead>
              <tbody>
                {patients.map(p => (
                  <tr key={p.id}>
                    <td className="font-medium text-foreground">{p.name}</td>
                    <td className="text-muted-foreground">{p.patientId}</td>
                    <td className="text-muted-foreground">{p.surgery}</td>
                    <td><span className={p.status === 'Needs Attention' ? 'badge-status-warning' : p.status === 'Completed' ? 'badge-status-primary' : 'badge-status-active'}>{p.status}</span></td>
                    <td className="text-muted-foreground">{p.treatingDoctor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Rehab Centers */}
      {activeTab === 'rehab' && (
        <div className="bg-card rounded-card overflow-hidden" style={{ boxShadow: 'var(--shadow-subtle)' }}>
          <div className="overflow-x-auto">
            <table className="table-medical">
              <thead><tr><th>Center Name</th><th>Services</th><th>Status</th></tr></thead>
              <tbody>
                {mockRehabCenters.map(r => (
                  <tr key={r.id}>
                    <td className="font-medium text-foreground">{r.name}</td>
                    <td className="text-muted-foreground">{r.services}</td>
                    <td><span className="badge-status-active">{r.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Appointments */}
      {activeTab === 'appointments' && (
        <div className="bg-card rounded-card overflow-hidden" style={{ boxShadow: 'var(--shadow-subtle)' }}>
          <div className="overflow-x-auto">
            <table className="table-medical">
              <thead><tr><th>Patient</th><th>Doctor</th><th>Type</th><th>Date</th><th>Time</th><th>Status</th></tr></thead>
              <tbody>
                {appointments.map(a => (
                  <tr key={a.id}>
                    <td className="font-medium text-foreground">{a.patientName}</td>
                    <td className="text-muted-foreground">{a.doctorName}</td>
                    <td className="text-muted-foreground">{a.type}</td>
                    <td className="text-muted-foreground tabular-nums">{a.date}</td>
                    <td className="text-muted-foreground tabular-nums">{a.time}</td>
                    <td><span className={
                      a.status === 'Confirmed' ? 'badge-status-active' :
                      a.status === 'Cancelled' ? 'badge-status-warning' :
                      a.status === 'Completed' ? 'badge-status-primary' : 'badge-status-primary'
                    }>{a.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Community Moderation */}
      {activeTab === 'community' && (
        <div className="space-y-4">
          {communityPosts.map(post => (
            <div key={post.id} className="card-medical">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <p className="text-sm font-medium text-foreground">{post.authorName}</p>
                    <span className="badge-status-primary">{post.surgeryType}</span>
                    <span className="text-xs text-muted-foreground">{post.timestamp}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{post.content}</p>
                  <div className="flex gap-4 mt-2 text-xs text-muted-foreground">
                    <span>{post.likes} likes</span>
                    <span>{post.comments.length} comments</span>
                  </div>
                </div>
        <button onClick={() => removePost(post.id)}
                  className="flex items-center gap-1 text-destructive text-sm font-medium hover:underline flex-shrink-0">
                  <Trash2 size={14} /> Remove
                </button>
              </div>
            </div>
          ))}
          {communityPosts.length === 0 && (
            <p className="text-sm text-muted-foreground text-center py-8">No posts to moderate.</p>
          )}
        </div>
      )}
    </DashboardShell>
  );
};

export default AdminDashboard;
