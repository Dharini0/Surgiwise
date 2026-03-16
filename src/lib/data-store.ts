/**
 * Persistent data store using localStorage.
 * All app data (appointments, posts, records, etc.) survives page refresh.
 * Seeded with mock data on first load only.
 */

import {
  Appointment, CommunityPost, MedicalDocument, RecoveryUpdate
} from '@/types';
import {
  mockAppointments, mockCommunityPosts, mockDocuments, mockRecoveryUpdates
} from '@/data/mockData';

const KEYS = {
  appointments: 'sw_appointments',
  posts: 'sw_community_posts',
  documents: 'sw_documents',
  recovery: 'sw_recovery_updates',
  seeded: 'sw_seeded',
};

function load<T>(key: string, fallback: T[]): T[] {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function save<T>(key: string, data: T[]): void {
  try { localStorage.setItem(key, JSON.stringify(data)); } catch {}
}

/** Seed mock data once on first ever load */
function seedIfNeeded(): void {
  if (localStorage.getItem(KEYS.seeded)) return;
  save(KEYS.appointments, mockAppointments);
  save(KEYS.posts, mockCommunityPosts);
  save(KEYS.documents, mockDocuments);
  save(KEYS.recovery, mockRecoveryUpdates);
  localStorage.setItem(KEYS.seeded, '1');
}

seedIfNeeded();

// ─── Appointments ─────────────────────────────────────────────────────────────

export function getAppointments(): Appointment[] {
  return load<Appointment>(KEYS.appointments, mockAppointments);
}

export function saveAppointments(data: Appointment[]): void {
  save(KEYS.appointments, data);
}

// ─── Community Posts ──────────────────────────────────────────────────────────

export function getPosts(): CommunityPost[] {
  return load<CommunityPost>(KEYS.posts, mockCommunityPosts);
}

export function savePosts(data: CommunityPost[]): void {
  save(KEYS.posts, data);
}

// ─── Documents ────────────────────────────────────────────────────────────────

export function getDocuments(): MedicalDocument[] {
  return load<MedicalDocument>(KEYS.documents, mockDocuments);
}

export function saveDocuments(data: MedicalDocument[]): void {
  save(KEYS.documents, data);
}

// ─── Recovery Updates ─────────────────────────────────────────────────────────

export function getRecoveryUpdates(): RecoveryUpdate[] {
  return load<RecoveryUpdate>(KEYS.recovery, mockRecoveryUpdates);
}

export function saveRecoveryUpdates(data: RecoveryUpdate[]): void {
  save(KEYS.recovery, data);
}

// ─── Doctor Availability ──────────────────────────────────────────────────────

const AVAIL_KEY = 'sw_doctor_availability';

export interface DoctorAvailability {
  doctorId: string;
  doctorName: string;
  specialty: string;
  slots: { day: string; time: string }[];
}

const defaultAvailability: DoctorAvailability[] = [
  {
    doctorId: 'd1',
    doctorName: 'Dr. Sarah Chen',
    specialty: 'Orthopedic Surgery',
    slots: [
      { day: 'Monday', time: '09:00 AM' },
      { day: 'Monday', time: '10:30 AM' },
      { day: 'Tuesday', time: '09:00 AM' },
      { day: 'Tuesday', time: '02:00 PM' },
      { day: 'Wednesday', time: '11:00 AM' },
      { day: 'Thursday', time: '09:00 AM' },
      { day: 'Thursday', time: '03:00 PM' },
      { day: 'Friday', time: '10:00 AM' },
    ],
  },
];

export function getDoctorAvailability(): DoctorAvailability[] {
  return load<DoctorAvailability>(AVAIL_KEY, defaultAvailability);
}

export function saveDoctorAvailability(data: DoctorAvailability[]): void {
  save(AVAIL_KEY, data);
}
