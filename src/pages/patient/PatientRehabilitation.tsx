import React from 'react';
import DashboardShell from '@/components/layout/DashboardShell';
import { mockRehabPrograms } from '@/data/mockData';
import { Heart } from 'lucide-react';

const PatientRehabilitation: React.FC = () => {
  const rehab = mockRehabPrograms.find(r => r.patientId === 'p1');

  return (
    <DashboardShell>
      <h1 className="text-2xl font-bold text-foreground">Rehabilitation Programs</h1>

      {rehab ? (
        <div className="max-w-2xl space-y-6">
          <div className="card-medical">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-inner bg-accent/10 text-accent flex items-center justify-center">
                <Heart size={20} />
              </div>
              <div>
                <h3 className="font-bold text-foreground">{rehab.therapy}</h3>
                <p className="text-sm text-muted-foreground">{rehab.centerName}</p>
              </div>
              <span className="badge-status-active ml-auto">{rehab.status}</span>
            </div>

            <dl className="space-y-3 text-sm mb-6">
              {[
                ['Therapist', rehab.therapist],
                ['Sessions', rehab.sessions],
                ['Surgery Type', rehab.surgeryType],
              ].map(([l, v]) => (
                <div key={l} className="flex justify-between">
                  <dt className="text-muted-foreground">{l}</dt>
                  <dd className="font-medium text-foreground">{v}</dd>
                </div>
              ))}
            </dl>

            <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm font-medium text-foreground">Progress</p>
                <p className="text-sm font-bold text-accent">{rehab.progress}%</p>
              </div>
              <div className="w-full bg-muted rounded-full h-3">
                <div className="bg-accent rounded-full h-3 transition-all" style={{ width: `${rehab.progress}%` }} />
              </div>
            </div>

            <div>
              <p className="text-sm font-medium text-foreground mb-3">Exercise Plan</p>
              <div className="space-y-2">
                {rehab.exercisePlan.map((ex, i) => (
                  <div key={i} className="flex items-center gap-3 bg-muted/50 rounded-inner p-3">
                    <div className="w-6 h-6 rounded-full bg-accent/10 text-accent flex items-center justify-center text-xs font-bold">{i + 1}</div>
                    <p className="text-sm text-foreground">{ex}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="card-medical text-center py-12">
          <Heart size={32} className="mx-auto text-muted-foreground mb-3" />
          <p className="text-muted-foreground">No rehabilitation programs assigned.</p>
        </div>
      )}
    </DashboardShell>
  );
};

export default PatientRehabilitation;
