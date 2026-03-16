import React, { useState } from 'react';
import DashboardShell from '@/components/layout/DashboardShell';
import Modal from '@/components/shared/Modal';
import { useAppData } from '@/context/AppContext';
import { useAuth } from '@/context/AuthContext';
import { FileText, Download, Eye } from 'lucide-react';
import { MedicalDocument } from '@/types';

const typeColor = (type: string) => {
  switch (type) {
    case 'Discharge Summary': return 'badge-status-primary';
    case 'Prescription': return 'badge-status-active';
    case 'Lab Report': return 'badge-status-warning';
    default: return 'badge-status-primary';
  }
};

const PatientRecords: React.FC = () => {
  const { user } = useAuth();
  const { documents } = useAppData();
  const patientId = user?.id || 'p1';
  const docs = documents.filter(d => d.patientId === patientId);

  const [viewDoc, setViewDoc] = useState<MedicalDocument | null>(null);

  const handleDownload = (doc: MedicalDocument) => {
    // Simulate download with a text blob
    const content = `Document: ${doc.name}\nType: ${doc.type}\nDate: ${doc.date}\nDoctor: ${doc.doctorName}\n\n[Document content would appear here in a real system]`;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${doc.name}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <DashboardShell>
      <h1 className="text-2xl font-bold text-foreground">My Medical Records</h1>

      {docs.length === 0 ? (
        <div className="card-medical text-center py-12">
          <FileText size={32} className="mx-auto text-muted-foreground mb-3" />
          <p className="text-muted-foreground">No medical records available.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {docs.map(doc => (
            <div key={doc.id} className="card-medical flex items-center gap-4">
              <div className="w-10 h-10 rounded-inner bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                <FileText size={18} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-foreground text-sm truncate">{doc.name}</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className={typeColor(doc.type)}>{doc.type}</span>
                  <span className="text-xs text-muted-foreground tabular-nums">{doc.date}</span>
                  <span className="text-xs text-muted-foreground">by {doc.doctorName}</span>
                </div>
              </div>
              <div className="flex gap-2 flex-shrink-0">
                <button onClick={() => setViewDoc(doc)}
                  className="p-2 rounded-inner text-muted-foreground hover:text-primary hover:bg-primary/5 transition-colors" title="View">
                  <Eye size={16} />
                </button>
                <button onClick={() => handleDownload(doc)}
                  className="p-2 rounded-inner text-muted-foreground hover:text-primary hover:bg-primary/5 transition-colors" title="Download">
                  <Download size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal isOpen={!!viewDoc} onClose={() => setViewDoc(null)} title={viewDoc?.name || 'Document'}>
        {viewDoc && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div><span className="text-muted-foreground">Type</span><p className="font-medium text-foreground mt-1">{viewDoc.type}</p></div>
              <div><span className="text-muted-foreground">Date</span><p className="font-medium text-foreground mt-1">{viewDoc.date}</p></div>
              <div><span className="text-muted-foreground">Doctor</span><p className="font-medium text-foreground mt-1">{viewDoc.doctorName}</p></div>
            </div>
            <div className="bg-muted rounded-inner p-4 text-sm text-muted-foreground">
              <p>Document content for <span className="font-medium text-foreground">{viewDoc.name}</span> would be displayed here in a fully integrated system with backend storage.</p>
            </div>
            <button onClick={() => handleDownload(viewDoc)} className="btn-primary w-full gap-2">
              <Download size={16} /> Download Document
            </button>
          </div>
        )}
      </Modal>
    </DashboardShell>
  );
};

export default PatientRecords;
