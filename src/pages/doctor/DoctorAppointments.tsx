import React, { useState } from 'react';
import DashboardShell from '@/components/layout/DashboardShell';
import Modal from '@/components/shared/Modal';
import { useAppData } from '@/context/AppContext';
import { useAuth } from '@/context/AuthContext';
import { Appointment } from '@/types';
import { CheckCircle, Clock, CalendarDays, Plus, Trash2 } from 'lucide-react';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const DoctorAppointments: React.FC = () => {
  const { user } = useAuth();
  const { appointments, updateAppointment, cancelAppointment, doctorAvailability, updateDoctorAvailability } = useAppData();

  const [rescheduleTarget, setRescheduleTarget] = useState<Appointment | null>(null);
  const [newDate, setNewDate] = useState('');
  const [newTime, setNewTime] = useState('');
  const [showAvailModal, setShowAvailModal] = useState(false);
  const [newSlotDay, setNewSlotDay] = useState('Monday');
  const [newSlotTime, setNewSlotTime] = useState('09:00');

  // Find this doctor's availability record
  const myAvail = doctorAvailability.find(d => d.doctorId === user?.id)
    ?? doctorAvailability[0]; // fallback to first for demo doctor

  const pending = appointments.filter(a => a.status === 'Scheduled' || a.status === 'Requested');
  const confirmed = appointments.filter(a => a.status === 'Confirmed');
  const past = appointments.filter(a => a.status === 'Completed' || a.status === 'Cancelled');

  const handleAccept = (id: string) => updateAppointment(id, { status: 'Confirmed' });

  const handleReschedule = () => {
    if (!rescheduleTarget || !newDate || !newTime) return;
    // Format time from HH:MM to HH:MM AM/PM
    const [h, m] = newTime.split(':').map(Number);
    const ampm = h >= 12 ? 'PM' : 'AM';
    const hour = h % 12 || 12;
    const formatted = `${hour.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')} ${ampm}`;
    updateAppointment(rescheduleTarget.id, { date: newDate, time: formatted, status: 'Scheduled' });
    setRescheduleTarget(null);
    setNewDate('');
    setNewTime('');
  };

  const handleAddSlot = () => {
    if (!newSlotTime || !myAvail) return;
    const [h, m] = newSlotTime.split(':').map(Number);
    const ampm = h >= 12 ? 'PM' : 'AM';
    const hour = h % 12 || 12;
    const formatted = `${hour.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')} ${ampm}`;
    const exists = myAvail.slots.some(s => s.day === newSlotDay && s.time === formatted);
    if (exists) return;
    updateDoctorAvailability(myAvail.doctorId, [...myAvail.slots, { day: newSlotDay, time: formatted }]);
    setNewSlotTime('09:00');
  };

  const handleRemoveSlot = (day: string, time: string) => {
    if (!myAvail) return;
    updateDoctorAvailability(myAvail.doctorId, myAvail.slots.filter(s => !(s.day === day && s.time === time)));
  };

  const AppointmentRow = ({ a, showActions }: { a: Appointment; showActions: boolean }) => (
    <tr key={a.id}>
      <td>
        <p className="font-medium text-foreground">{a.patientName}</p>
      </td>
      <td className="text-muted-foreground">{a.type}</td>
      <td className="text-muted-foreground tabular-nums">{a.date}</td>
      <td className="text-muted-foreground tabular-nums">{a.time}</td>
      <td>
        <span className={
          a.status === 'Confirmed' ? 'badge-status-active' :
          a.status === 'Cancelled' ? 'badge-status-warning' :
          a.status === 'Completed' ? 'badge-status-primary' : 'badge-status-primary'
        }>{a.status}</span>
      </td>
      {showActions && (
        <td className="text-right">
          <div className="flex items-center justify-end gap-3">
            {(a.status === 'Scheduled' || a.status === 'Requested') && (
              <button onClick={() => handleAccept(a.id)}
                className="inline-flex items-center gap-1 text-accent text-sm font-medium hover:underline">
                <CheckCircle size={14} /> Accept
              </button>
            )}
            <button onClick={() => { setRescheduleTarget(a); setNewDate(a.date); setNewTime(''); }}
              className="text-primary text-sm font-medium hover:underline">
              Reschedule
            </button>
            <button onClick={() => cancelAppointment(a.id)}
              className="text-destructive text-sm font-medium hover:underline">
              Cancel
            </button>
          </div>
        </td>
      )}
    </tr>
  );

  return (
    <DashboardShell>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-foreground">Appointment Management</h1>
        <button onClick={() => setShowAvailModal(true)}
          className="btn-outline gap-2 text-sm">
          <CalendarDays size={16} /> Manage Availability
        </button>
      </div>

      {/* Pending / Requested */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <Clock size={18} className="text-warning" />
          <h2 className="text-lg font-bold text-foreground">Pending Requests</h2>
          {pending.length > 0 && (
            <span className="badge-status-warning">{pending.length}</span>
          )}
        </div>
        <div className="bg-card rounded-card overflow-hidden" style={{ boxShadow: 'var(--shadow-subtle)' }}>
          <div className="overflow-x-auto">
            <table className="table-medical">
              <thead><tr><th>Patient</th><th>Type</th><th>Date</th><th>Time</th><th>Status</th><th></th></tr></thead>
              <tbody>
                {pending.length === 0 && (
                  <tr><td colSpan={6} className="text-center text-muted-foreground py-8">No pending appointment requests</td></tr>
                )}
                {pending.map(a => <AppointmentRow key={a.id} a={a} showActions />)}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Confirmed */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <CheckCircle size={18} className="text-accent" />
          <h2 className="text-lg font-bold text-foreground">Confirmed Appointments</h2>
        </div>
        <div className="bg-card rounded-card overflow-hidden" style={{ boxShadow: 'var(--shadow-subtle)' }}>
          <div className="overflow-x-auto">
            <table className="table-medical">
              <thead><tr><th>Patient</th><th>Type</th><th>Date</th><th>Time</th><th>Status</th><th></th></tr></thead>
              <tbody>
                {confirmed.length === 0 && (
                  <tr><td colSpan={6} className="text-center text-muted-foreground py-8">No confirmed appointments</td></tr>
                )}
                {confirmed.map(a => <AppointmentRow key={a.id} a={a} showActions />)}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Past */}
      {past.length > 0 && (
        <div>
          <h2 className="text-lg font-bold text-foreground mb-4">Past Appointments</h2>
          <div className="bg-card rounded-card overflow-hidden" style={{ boxShadow: 'var(--shadow-subtle)' }}>
            <div className="overflow-x-auto">
              <table className="table-medical">
                <thead><tr><th>Patient</th><th>Type</th><th>Date</th><th>Time</th><th>Status</th></tr></thead>
                <tbody>
                  {past.map(a => <AppointmentRow key={a.id} a={a} showActions={false} />)}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Reschedule Modal */}
      <Modal isOpen={!!rescheduleTarget} onClose={() => setRescheduleTarget(null)} title="Reschedule Appointment">
        <div className="space-y-4">
          <p className="text-sm text-muted-foreground">
            Rescheduling for <span className="font-medium text-foreground">{rescheduleTarget?.patientName}</span>
          </p>
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">New Date</label>
            <input type="date" value={newDate} onChange={(e) => setNewDate(e.target.value)} className="input-medical" />
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">New Time</label>
            <input type="time" value={newTime} onChange={(e) => setNewTime(e.target.value)} className="input-medical" />
          </div>
          <button onClick={handleReschedule} disabled={!newDate || !newTime}
            className="btn-primary w-full disabled:opacity-50">
            Confirm Reschedule
          </button>
        </div>
      </Modal>

      {/* Availability Modal */}
      <Modal isOpen={showAvailModal} onClose={() => setShowAvailModal(false)} title="Manage Availability">
        <div className="space-y-5">
          <p className="text-sm text-muted-foreground">
            Set your available days and times. Patients will see these slots when booking.
          </p>

          {/* Add new slot */}
          <div className="bg-muted/50 rounded-inner p-4 space-y-3">
            <p className="text-sm font-medium text-foreground">Add a slot</p>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs text-muted-foreground mb-1 block">Day</label>
                <select value={newSlotDay} onChange={(e) => setNewSlotDay(e.target.value)} className="input-medical">
                  {DAYS.map(d => <option key={d}>{d}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs text-muted-foreground mb-1 block">Time</label>
                <input type="time" value={newSlotTime} onChange={(e) => setNewSlotTime(e.target.value)} className="input-medical" />
              </div>
            </div>
            <button onClick={handleAddSlot} className="btn-primary gap-2 text-sm">
              <Plus size={14} /> Add Slot
            </button>
          </div>

          {/* Current slots grouped by day */}
          <div className="space-y-3 max-h-64 overflow-y-auto">
            {DAYS.map(day => {
              const daySlots = myAvail?.slots.filter(s => s.day === day) ?? [];
              if (daySlots.length === 0) return null;
              return (
                <div key={day}>
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">{day}</p>
                  <div className="flex flex-wrap gap-2">
                    {daySlots.map(s => (
                      <div key={s.time} className="flex items-center gap-1.5 bg-primary/10 text-primary rounded-full px-3 py-1 text-xs font-medium">
                        {s.time}
                        <button onClick={() => handleRemoveSlot(s.day, s.time)}
                          className="text-primary/60 hover:text-destructive transition-colors ml-1">
                          <Trash2 size={11} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
            {(myAvail?.slots.length ?? 0) === 0 && (
              <p className="text-sm text-muted-foreground text-center py-4">No availability slots set yet.</p>
            )}
          </div>
        </div>
      </Modal>
    </DashboardShell>
  );
};

export default DoctorAppointments;
