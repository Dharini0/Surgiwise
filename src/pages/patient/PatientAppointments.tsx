import React, { useState } from 'react';
import DashboardShell from '@/components/layout/DashboardShell';
import Modal from '@/components/shared/Modal';
import { useAppData } from '@/context/AppContext';
import { useAuth } from '@/context/AuthContext';
import { Appointment } from '@/types';
import { Plus } from 'lucide-react';

const PatientAppointments: React.FC = () => {
  const { user } = useAuth();
  const { appointments, addAppointment, updateAppointment, cancelAppointment } = useAppData();
  const patientId = user?.id || 'p1';

  const myAppts = appointments.filter(a => a.patientId === patientId);
  const upcoming = myAppts.filter(a => a.status !== 'Completed' && a.status !== 'Cancelled');
  const past = myAppts.filter(a => a.status === 'Completed' || a.status === 'Cancelled');

  const [showBook, setShowBook] = useState(false);
  const [rescheduleTarget, setRescheduleTarget] = useState<Appointment | null>(null);
  const [form, setForm] = useState({ type: '', date: '', time: '' });
  const [rescheduleForm, setRescheduleForm] = useState({ date: '', time: '' });

  const handleBook = () => {
    if (!form.type || !form.date || !form.time) return;
    addAppointment({
      id: `a-${Date.now()}`,
      patientName: user?.name || 'Patient',
      patientId,
      doctorName: 'Dr. Sarah Chen',
      date: form.date,
      time: form.time,
      status: 'Scheduled',
      type: form.type,
    });
    setForm({ type: '', date: '', time: '' });
    setShowBook(false);
  };

  const handleReschedule = () => {
    if (!rescheduleTarget || !rescheduleForm.date || !rescheduleForm.time) return;
    updateAppointment(rescheduleTarget.id, { date: rescheduleForm.date, time: rescheduleForm.time, status: 'Scheduled' });
    setRescheduleTarget(null);
    setRescheduleForm({ date: '', time: '' });
  };

  return (
    <DashboardShell>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-foreground">My Appointments</h1>
        <button onClick={() => setShowBook(true)} className="btn-primary gap-2"><Plus size={16} /> Book Appointment</button>
      </div>

      <div>
        <h2 className="text-lg font-bold text-foreground mb-4">Upcoming</h2>
        {upcoming.length > 0 ? (
          <div className="space-y-3">
            {upcoming.map(a => (
              <div key={a.id} className="card-medical flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <p className="font-medium text-foreground">{a.type}</p>
                  <p className="text-sm text-muted-foreground">with {a.doctorName}</p>
                  <p className="text-sm text-muted-foreground tabular-nums mt-1">{a.date} · {a.time}</p>
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className={a.status === 'Confirmed' ? 'badge-status-active' : 'badge-status-primary'}>{a.status}</span>
                  <button onClick={() => { setRescheduleTarget(a); setRescheduleForm({ date: a.date, time: '' }); }}
                    className="btn-outline text-sm py-1.5 px-3">Reschedule</button>
                  <button onClick={() => cancelAppointment(a.id)}
                    className="text-destructive text-sm font-medium hover:underline">Cancel</button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="card-medical text-center py-8">
            <p className="text-muted-foreground text-sm">No upcoming appointments.</p>
            <button onClick={() => setShowBook(true)} className="btn-primary mt-3 gap-2"><Plus size={14} /> Book Now</button>
          </div>
        )}
      </div>

      {past.length > 0 && (
        <div>
          <h2 className="text-lg font-bold text-foreground mb-4">Appointment History</h2>
          <div className="space-y-3">
            {past.map(a => (
              <div key={a.id} className="card-medical flex flex-col sm:flex-row sm:items-center justify-between gap-3 opacity-70">
                <div>
                  <p className="font-medium text-foreground">{a.type}</p>
                  <p className="text-sm text-muted-foreground">with {a.doctorName}</p>
                  <p className="text-sm text-muted-foreground tabular-nums mt-1">{a.date} · {a.time}</p>
                </div>
                <span className={a.status === 'Cancelled' ? 'badge-status-warning' : 'badge-status-primary'}>{a.status}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Book Modal */}
      <Modal isOpen={showBook} onClose={() => setShowBook(false)} title="Book Appointment">
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">Appointment Type</label>
            <select value={form.type} onChange={(e) => setForm(p => ({ ...p, type: e.target.value }))} className="input-medical">
              <option value="">Select type...</option>
              <option>Follow-up</option>
              <option>Post-op Check</option>
              <option>Wound Check</option>
              <option>Consultation</option>
            </select>
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">Date</label>
            <input type="date" value={form.date} onChange={(e) => setForm(p => ({ ...p, date: e.target.value }))} className="input-medical" />
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">Time</label>
            <input type="time" value={form.time} onChange={(e) => setForm(p => ({ ...p, time: e.target.value }))} className="input-medical" />
          </div>
          <button onClick={handleBook} className="btn-primary w-full">Confirm Booking</button>
        </div>
      </Modal>

      {/* Reschedule Modal */}
      <Modal isOpen={!!rescheduleTarget} onClose={() => setRescheduleTarget(null)} title="Reschedule Appointment">
        <div className="space-y-4">
          <p className="text-sm text-muted-foreground">Rescheduling: <span className="font-medium text-foreground">{rescheduleTarget?.type}</span></p>
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">New Date</label>
            <input type="date" value={rescheduleForm.date} onChange={(e) => setRescheduleForm(p => ({ ...p, date: e.target.value }))} className="input-medical" />
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">New Time</label>
            <input type="time" value={rescheduleForm.time} onChange={(e) => setRescheduleForm(p => ({ ...p, time: e.target.value }))} className="input-medical" />
          </div>
          <button onClick={handleReschedule} className="btn-primary w-full">Confirm Reschedule</button>
        </div>
      </Modal>
    </DashboardShell>
  );
};

export default PatientAppointments;
