import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { Appointment, CommunityPost, MedicalDocument, RecoveryUpdate, Patient, RehabProgram } from '@/types';
import { mockPatients, mockRehabPrograms } from '@/data/mockData';
import {
  getAppointments, saveAppointments,
  getPosts, savePosts,
  getDocuments, saveDocuments,
  getRecoveryUpdates, saveRecoveryUpdates,
  getDoctorAvailability, saveDoctorAvailability, DoctorAvailability,
} from '@/lib/data-store';

// ─── Theme ────────────────────────────────────────────────────────────────────
interface ThemeContextType { isDark: boolean; toggleTheme: () => void; }

// ─── Data ─────────────────────────────────────────────────────────────────────
interface AppDataContextType {
  appointments: Appointment[];
  addAppointment: (a: Appointment) => void;
  updateAppointment: (id: string, changes: Partial<Appointment>) => void;
  cancelAppointment: (id: string) => void;

  communityPosts: CommunityPost[];
  addPost: (post: CommunityPost) => void;
  likePost: (postId: string) => void;
  addComment: (postId: string, comment: { id: string; authorName: string; content: string; timestamp: string }) => void;
  removePost: (postId: string) => void;

  documents: MedicalDocument[];
  addDocument: (doc: MedicalDocument) => void;

  recoveryUpdates: RecoveryUpdate[];
  addRecoveryUpdate: (u: RecoveryUpdate) => void;

  patients: Patient[];
  rehabPrograms: RehabProgram[];

  doctorAvailability: DoctorAvailability[];
  updateDoctorAvailability: (doctorId: string, slots: { day: string; time: string }[]) => void;
}

const ThemeContext = createContext<ThemeContextType>({ isDark: false, toggleTheme: () => {} });
const AppDataContext = createContext<AppDataContextType>({} as AppDataContextType);

export const useTheme = () => useContext(ThemeContext);
export const useAppData = () => useContext(AppDataContext);

// ─── Helper: useState with localStorage persistence ───────────────────────────
function usePersisted<T>(loader: () => T[], saver: (d: T[]) => void): [T[], React.Dispatch<React.SetStateAction<T[]>>] {
  const [state, setState] = useState<T[]>(loader);
  const setPersisted: React.Dispatch<React.SetStateAction<T[]>> = useCallback((action) => {
    setState(prev => {
      const next = typeof action === 'function' ? (action as (p: T[]) => T[])(prev) : action;
      saver(next);
      return next;
    });
  }, [saver]);
  return [state, setPersisted];
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Theme
  const [isDark, setIsDark] = useState(() => {
    try { return localStorage.getItem('surgiwise-theme') === 'dark'; } catch { return false; }
  });
  const toggleTheme = useCallback(() => {
    setIsDark(prev => {
      const next = !prev;
      try { localStorage.setItem('surgiwise-theme', next ? 'dark' : 'light'); } catch {}
      return next;
    });
  }, []);
  useEffect(() => { document.documentElement.classList.toggle('dark', isDark); }, [isDark]);

  // Persisted data
  const [appointments, setAppointments] = usePersisted(getAppointments, saveAppointments);
  const [communityPosts, setCommunityPosts] = usePersisted(getPosts, savePosts);
  const [documents, setDocuments] = usePersisted(getDocuments, saveDocuments);
  const [recoveryUpdates, setRecoveryUpdates] = usePersisted(getRecoveryUpdates, saveRecoveryUpdates);

  // Static reference data (not user-editable in bulk)
  const [patients] = useState<Patient[]>(mockPatients);
  const [rehabPrograms] = useState<RehabProgram[]>(mockRehabPrograms);

  // Doctor availability
  const [doctorAvailability, setDoctorAvailability] = usePersisted(getDoctorAvailability, saveDoctorAvailability);

  const updateDoctorAvailability = useCallback((doctorId: string, slots: { day: string; time: string }[]) => {
    setDoctorAvailability(prev =>
      prev.map(d => d.doctorId === doctorId ? { ...d, slots } : d)
    );
  }, [setDoctorAvailability]);

  // Appointments
  const addAppointment = useCallback((a: Appointment) =>
    setAppointments(prev => [a, ...prev]), [setAppointments]);

  const updateAppointment = useCallback((id: string, changes: Partial<Appointment>) =>
    setAppointments(prev => prev.map(a => a.id === id ? { ...a, ...changes } : a)), [setAppointments]);

  const cancelAppointment = useCallback((id: string) =>
    setAppointments(prev => prev.map(a => a.id === id ? { ...a, status: 'Cancelled' } : a)), [setAppointments]);

  // Community
  const addPost = useCallback((post: CommunityPost) =>
    setCommunityPosts(prev => [post, ...prev]), [setCommunityPosts]);

  const likePost = useCallback((postId: string) =>
    setCommunityPosts(prev => prev.map(p => p.id === postId ? { ...p, likes: p.likes + 1 } : p)), [setCommunityPosts]);

  const addComment = useCallback((postId: string, comment: { id: string; authorName: string; content: string; timestamp: string }) =>
    setCommunityPosts(prev => prev.map(p => p.id === postId ? { ...p, comments: [...p.comments, comment] } : p)), [setCommunityPosts]);

  const removePost = useCallback((postId: string) =>
    setCommunityPosts(prev => prev.filter(p => p.id !== postId)), [setCommunityPosts]);

  // Documents
  const addDocument = useCallback((doc: MedicalDocument) =>
    setDocuments(prev => [doc, ...prev]), [setDocuments]);

  // Recovery
  const addRecoveryUpdate = useCallback((u: RecoveryUpdate) =>
    setRecoveryUpdates(prev => [u, ...prev]), [setRecoveryUpdates]);

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme }}>
      <AppDataContext.Provider value={{
        appointments, addAppointment, updateAppointment, cancelAppointment,
        communityPosts, addPost, likePost, addComment, removePost,
        documents, addDocument,
        recoveryUpdates, addRecoveryUpdate,
        patients, rehabPrograms,
        doctorAvailability, updateDoctorAvailability,
      }}>
        {children}
      </AppDataContext.Provider>
    </ThemeContext.Provider>
  );
};
