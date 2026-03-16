import React from 'react';
import DashboardShell from '@/components/layout/DashboardShell';
import { mockPatients } from '@/data/mockData';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';

const DoctorPatients: React.FC = () => {
  const [search, setSearch] = React.useState('');
  const filtered = mockPatients.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase()) || p.surgery.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <DashboardShell>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Patient Recovery Management</h1>
          <p className="text-muted-foreground text-sm mt-1">{mockPatients.length} patients total</p>
        </div>
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input type="text" placeholder="Search patients..." value={search} onChange={(e) => setSearch(e.target.value)}
            className="input-medical pl-9 w-full sm:w-64" />
        </div>
      </div>

      <div className="bg-card rounded-card overflow-hidden" style={{ boxShadow: 'var(--shadow-subtle)' }}>
        <div className="overflow-x-auto">
          <table className="table-medical">
            <thead>
              <tr>
                <th>Patient Name</th>
                <th>Surgery Type</th>
                <th>Surgery Date</th>
                <th>Recovery Status</th>
                <th>Last Update</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => (
                <tr key={p.id}>
                  <td className="font-medium text-foreground">{p.name}</td>
                  <td className="text-muted-foreground">{p.surgery}</td>
                  <td className="text-muted-foreground tabular-nums">{p.surgeryDate}</td>
                  <td>
                    <span className={p.status === 'Needs Attention' ? 'badge-status-warning' : p.status === 'Completed' ? 'badge-status-primary' : 'badge-status-active'}>
                      {p.status}
                    </span>
                  </td>
                  <td className="text-muted-foreground tabular-nums">{p.lastUpdate}</td>
                  <td className="text-right">
                    <Link to={`/doctor/patients/${p.id}`} className="text-primary text-sm font-medium hover:underline">View Details</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardShell>
  );
};

export default DoctorPatients;
