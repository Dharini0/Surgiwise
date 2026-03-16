import React from 'react';
import DashboardShell from '@/components/layout/DashboardShell';
import { useAppData } from '@/context/AppContext';
import { Link } from 'react-router-dom';

const RehabPatients: React.FC = () => {
  const { rehabPrograms, patients } = useAppData();

  return (
    <DashboardShell>
      <h1 className="text-2xl font-bold text-foreground">Patient Rehabilitation Management</h1>

      <div className="bg-card rounded-card overflow-hidden" style={{ boxShadow: 'var(--shadow-subtle)' }}>
        <div className="overflow-x-auto">
          <table className="table-medical">
            <thead>
              <tr><th>Patient</th><th>Surgery Type</th><th>Therapy</th><th>Sessions</th><th>Progress</th><th>Status</th><th></th></tr>
            </thead>
            <tbody>
              {rehabPrograms.map(p => {
                const patient = patients.find(pt => pt.id === p.patientId);
                return (
                  <tr key={p.id}>
                    <td>
                      <div>
                        <p className="font-medium text-foreground">{p.patientName}</p>
                        {patient && <p className="text-xs text-muted-foreground">{patient.patientId}</p>}
                      </div>
                    </td>
                    <td className="text-muted-foreground">{p.surgeryType}</td>
                    <td className="text-muted-foreground">{p.therapy}</td>
                    <td className="text-muted-foreground text-sm">{p.sessions}</td>
                    <td>
                      <div className="flex items-center gap-2">
                        <div className="w-20 bg-muted rounded-full h-1.5">
                          <div className="bg-accent rounded-full h-1.5" style={{ width: `${p.progress}%` }} />
                        </div>
                        <span className="text-xs text-muted-foreground tabular-nums">{p.progress}%</span>
                      </div>
                    </td>
                    <td><span className={p.status === 'Active' ? 'badge-status-active' : p.status === 'Completed' ? 'badge-status-primary' : 'badge-status-warning'}>{p.status}</span></td>
                    <td className="text-right">
                      <Link to={`/rehab/programs/${p.id}`} className="text-primary text-sm font-medium hover:underline">View</Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardShell>
  );
};

export default RehabPatients;
