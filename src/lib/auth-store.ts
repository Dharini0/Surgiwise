/**
 * Client-side auth store using localStorage + Web Crypto SHA-256 hashing.
 * Simulates a real auth system: register-before-login, unique emails,
 * hashed passwords, and session persistence across page refreshes.
 */

import { User, Role } from '@/types';

const USERS_KEY = 'surgiwise_users';
const SESSION_KEY = 'surgiwise_session';

export interface StoredUser extends User {
  passwordHash: string;
}

// ─── Hashing ──────────────────────────────────────────────────────────────────

export async function hashPassword(password: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(password + 'surgiwise_salt_2026');
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

// ─── Storage helpers ──────────────────────────────────────────────────────────

function loadUsers(): StoredUser[] {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveUsers(users: StoredUser[]): void {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function loadSession(): User | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function saveSession(user: User): void {
  localStorage.setItem(SESSION_KEY, JSON.stringify(user));
}

export function clearSession(): void {
  localStorage.removeItem(SESSION_KEY);
}

// ─── Auth operations ──────────────────────────────────────────────────────────

export function emailExists(email: string): boolean {
  return loadUsers().some(u => u.email.toLowerCase() === email.toLowerCase());
}

export async function registerUser(userData: Omit<StoredUser, 'passwordHash'> & { password: string }): Promise<{ ok: true; user: User } | { ok: false; error: string }> {
  const users = loadUsers();

  if (!userData.email || !userData.password) {
    return { ok: false, error: 'Email and password are required.' };
  }
  if (userData.password.length < 6) {
    return { ok: false, error: 'Password must be at least 6 characters.' };
  }
  if (users.some(u => u.email.toLowerCase() === userData.email.toLowerCase())) {
    return { ok: false, error: 'An account with this email already exists.' };
  }

  const passwordHash = await hashPassword(userData.password);
  const { password: _pw, ...rest } = userData as typeof userData & { password?: string };
  void _pw;

  const stored: StoredUser = { ...rest, passwordHash };
  saveUsers([...users, stored]);

  // Return user without hash
  const { passwordHash: _h, ...user } = stored;
  void _h;
  return { ok: true, user };
}

export async function loginUser(email: string, password: string, role: Role): Promise<{ ok: true; user: User } | { ok: false; error: string }> {
  if (!email || !password) {
    return { ok: false, error: 'Please fill in all fields.' };
  }

  const users = loadUsers();
  const found = users.find(u => u.email.toLowerCase() === email.toLowerCase());

  if (!found) {
    return { ok: false, error: 'No account found with this email. Please register first.' };
  }
  if (found.role !== role) {
    return { ok: false, error: `This account is registered as a ${found.role}, not a ${role}.` };
  }

  const hash = await hashPassword(password);
  if (hash !== found.passwordHash) {
    return { ok: false, error: 'Incorrect password.' };
  }

  const { passwordHash: _h, ...user } = found;
  void _h;
  return { ok: true, user };
}

export function updateStoredUser(userId: string, changes: Partial<User>): void {
  const users = loadUsers();
  const updated = users.map(u => u.id === userId ? { ...u, ...changes } : u);
  saveUsers(updated);
}
