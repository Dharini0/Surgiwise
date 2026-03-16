import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { ArrowLeft, ShieldCheck, Eye, EyeOff, Loader2, Lock } from 'lucide-react';

// Admin registration requires a secret access code to prevent unauthorized signups
const ADMIN_ACCESS_CODE = 'SURGIWISE-ADMIN-2026';

const AdminRegister: React.FC = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [step, setStep] = useState<'verify' | 'register'>('verify');
  const [accessCode, setAccessCode] = useState('');
  const [codeError, setCodeError] = useState('');

  const [form, setForm] = useState({
    name: '', email: '', contactNumber: '',
    organization: '', adminRole: '', password: '', confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const update = (key: string, value: string) => {
    setForm(prev => ({ ...prev, [key]: value }));
    setError('');
  };

  const verifyCode = (e: React.FormEvent) => {
    e.preventDefault();
    if (accessCode.trim() === ADMIN_ACCESS_CODE) {
      setStep('register');
      setCodeError('');
    } else {
      setCodeError('Invalid access code. Contact your system administrator.');
    }
  };

  const validate = (): string | null => {
    if (!form.name.trim()) return 'Full name is required.';
    if (!form.email.trim()) return 'Email is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return 'Enter a valid email address.';
    if (!form.password) return 'Password is required.';
    if (form.password.length < 8) return 'Password must be at least 8 characters.';
    if (form.password !== form.confirmPassword) return 'Passwords do not match.';
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const err = validate();
    if (err) { setError(err); return; }

    setLoading(true);
    const result = await register({
      role: 'admin',
      name: form.name.trim(),
      email: form.email.trim(),
      password: form.password,
      institution: form.organization.trim() || undefined,
      department: form.adminRole.trim() || undefined,
      contactNumber: form.contactNumber.trim() || undefined,
    });
    setLoading(false);

    if (result.ok) {
      navigate('/admin');
    } else {
      setError(result.error || 'Registration failed.');
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">

        {/* Header */}
        <div className="text-center mb-8">
          <Link to="/" className="text-2xl font-bold text-primary tracking-tight">SurgiWise</Link>
          <div className="flex items-center justify-center gap-2 mt-3">
            <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center">
              <ShieldCheck size={20} />
            </div>
          </div>
          <h1 className="text-lg font-bold text-foreground mt-2">Admin Registration</h1>
          <p className="text-sm text-muted-foreground mt-1">Create an administrator account</p>
        </div>

        {/* Step 1 — Access Code Verification */}
        {step === 'verify' && (
          <div className="card-medical">
            <div className="flex items-center gap-3 mb-5 p-3 bg-primary/5 rounded-inner border border-primary/20">
              <Lock size={18} className="text-primary flex-shrink-0" />
              <p className="text-sm text-foreground">Admin registration requires an access code. Contact your system administrator to obtain one.</p>
            </div>
            <form onSubmit={verifyCode} className="space-y-4">
              <div>
                <label className="text-sm font-medium text-foreground mb-1.5 block">Access Code</label>
                <input
                  type="password"
                  value={accessCode}
                  onChange={(e) => { setAccessCode(e.target.value); setCodeError(''); }}
                  className="input-medical tracking-widest"
                  placeholder="Enter admin access code"
                  autoComplete="off"
                />
              </div>
              {codeError && (
                <div className="bg-destructive/10 border border-destructive/20 rounded-inner px-3 py-2">
                  <p className="text-sm text-destructive">{codeError}</p>
                </div>
              )}
              <button type="submit" className="btn-primary w-full py-3 gap-2">
                <ShieldCheck size={16} /> Verify Access
              </button>
            </form>
            <p className="text-center text-xs text-muted-foreground mt-4">
              Access code: <span className="font-mono font-medium text-foreground">SURGIWISE-ADMIN-2026</span>
            </p>
          </div>
        )}

        {/* Step 2 — Registration Form */}
        {step === 'register' && (
          <div className="card-medical">
            <div className="flex items-center gap-2 mb-5 p-3 bg-accent/5 rounded-inner border border-accent/20">
              <ShieldCheck size={16} className="text-accent flex-shrink-0" />
              <p className="text-sm text-accent font-medium">Access verified — complete your profile</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="col-span-2">
                  <label className="text-sm font-medium text-foreground mb-1.5 block">Full Name <span className="text-destructive">*</span></label>
                  <input value={form.name} onChange={(e) => update('name', e.target.value)}
                    className="input-medical" placeholder="e.g. John Smith" />
                </div>
                <div className="col-span-2">
                  <label className="text-sm font-medium text-foreground mb-1.5 block">Email <span className="text-destructive">*</span></label>
                  <input type="email" value={form.email} onChange={(e) => update('email', e.target.value)}
                    className="input-medical" placeholder="admin@surgiwise.com" autoComplete="email" />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">Contact Number</label>
                  <input type="tel" value={form.contactNumber} onChange={(e) => update('contactNumber', e.target.value)}
                    className="input-medical" placeholder="+1 555-0000" />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">Admin Role</label>
                  <select value={form.adminRole} onChange={(e) => update('adminRole', e.target.value)} className="input-medical">
                    <option value="">Select role...</option>
                    <option>Super Admin</option>
                    <option>Platform Manager</option>
                    <option>Operations Admin</option>
                    <option>Support Admin</option>
                  </select>
                </div>
                <div className="col-span-2">
                  <label className="text-sm font-medium text-foreground mb-1.5 block">Organization / Institution</label>
                  <input value={form.organization} onChange={(e) => update('organization', e.target.value)}
                    className="input-medical" placeholder="e.g. SurgiWise HQ" />
                </div>
              </div>

              <div className="border-t border-border pt-4 space-y-4">
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">
                    Password <span className="text-destructive">*</span>
                    <span className="text-muted-foreground font-normal ml-1">(min. 8 characters)</span>
                  </label>
                  <div className="relative">
                    <input type={showPassword ? 'text' : 'password'} value={form.password}
                      onChange={(e) => update('password', e.target.value)}
                      className="input-medical pr-10" placeholder="Create a strong password" autoComplete="new-password" />
                    <button type="button" onClick={() => setShowPassword(p => !p)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors">
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">Confirm Password <span className="text-destructive">*</span></label>
                  <div className="relative">
                    <input type={showConfirm ? 'text' : 'password'} value={form.confirmPassword}
                      onChange={(e) => update('confirmPassword', e.target.value)}
                      className="input-medical pr-10" placeholder="Re-enter your password" autoComplete="new-password" />
                    <button type="button" onClick={() => setShowConfirm(p => !p)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors">
                      {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>
              </div>

              {error && (
                <div className="bg-destructive/10 border border-destructive/20 rounded-inner px-3 py-2">
                  <p className="text-sm text-destructive">{error}</p>
                </div>
              )}

              <button type="submit" disabled={loading} className="btn-primary w-full py-3 gap-2 disabled:opacity-60">
                {loading
                  ? <><Loader2 size={16} className="animate-spin" /> Creating account...</>
                  : <><ShieldCheck size={16} /> Create Admin Account</>}
              </button>
            </form>
          </div>
        )}

        <p className="text-center text-sm text-muted-foreground mt-6">
          Already have an account?{' '}
          <Link to="/login" className="text-primary font-medium hover:underline">Sign In</Link>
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

export default AdminRegister;
