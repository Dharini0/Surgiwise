import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/AppContext';import { Role } from '@/types';
import { ArrowLeft, Stethoscope, UserCircle, Building2, ShieldCheck, Loader2 } from 'lucide-react';

const roles: { value: Role; label: string; icon: React.ElementType }[] = [
  { value: 'doctor', label: 'Doctor', icon: Stethoscope },
  { value: 'patient', label: 'Patient', icon: UserCircle },
  { value: 'rehab', label: 'Rehab Center', icon: Building2 },
  { value: 'admin', label: 'Admin', icon: ShieldCheck },
];

const Login: React.FC = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState<Role>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!selectedRole) { setError('Please select your role.'); return; }
    if (!email.trim()) { setError('Please enter your email.'); return; }
    if (!password) { setError('Please enter your password.'); return; }

    setLoading(true);
    const result = await login(email.trim(), password, selectedRole);
    setLoading(false);

    if (result.ok) {
      const path = selectedRole === 'doctor' ? '/doctor'
        : selectedRole === 'patient' ? '/patient'
        : selectedRole === 'admin' ? '/admin'
        : '/rehab';
      navigate(path);
    } else {
      setError(result.error || 'Login failed.');
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="text-2xl font-bold text-primary tracking-tight">SurgiWise</Link>
          <p className="text-muted-foreground mt-1">Sign in to your account</p>
        </div>

        <div className="card-medical">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">I am a...</label>
              <div className="grid grid-cols-2 gap-2">
                {roles.map((r) => (
                  <button key={r.value} type="button"
                    onClick={() => { setSelectedRole(r.value); setError(''); }}
                    className={`flex flex-col items-center justify-center gap-1.5 p-3 rounded-inner border text-center transition-all ${
                      selectedRole === r.value
                        ? 'border-primary bg-primary/5 text-primary'
                        : 'border-border text-muted-foreground hover:border-primary/30'
                    }`}>
                    <r.icon size={18} />
                    <span className="text-xs font-medium">{r.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">Email</label>
              <input type="email" value={email} onChange={(e) => { setEmail(e.target.value); setError(''); }}
                className="input-medical" placeholder="you@example.com" autoComplete="email" />
            </div>

            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">Password</label>
              <input type="password" value={password} onChange={(e) => { setPassword(e.target.value); setError(''); }}
                className="input-medical" placeholder="Enter your password" autoComplete="current-password" />
            </div>

            {error && (
              <div className="bg-destructive/10 border border-destructive/20 rounded-inner px-3 py-2">
                <p className="text-sm text-destructive">{error}</p>
              </div>
            )}

            <button type="submit" disabled={loading} className="btn-primary w-full py-3 gap-2 disabled:opacity-60">
              {loading ? <><Loader2 size={16} className="animate-spin" /> Signing in...</> : 'Sign In'}
            </button>
          </form>
        </div>

        <p className="text-center text-sm text-muted-foreground mt-6">
          Don't have an account?{' '}
          <Link to="/register" className="text-primary font-medium hover:underline">Register here</Link>
        </p>
        <p className="text-center text-sm text-muted-foreground mt-2">
          Admin?{' '}
          <Link to="/admin/register" className="text-primary font-medium hover:underline">Register as Admin</Link>
        </p>
        <div className="text-center mt-3">
          <Link to="/" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft size={14} /> Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
