import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/AppContext';
import { Role } from '@/types';
import { ArrowLeft, Stethoscope, UserCircle, Building2, Moon, Sun, Loader2, Eye, EyeOff } from 'lucide-react';

const roles = [
  { value: 'doctor' as Role, label: 'Doctor', icon: Stethoscope },
  { value: 'patient' as Role, label: 'Patient', icon: UserCircle },
  { value: 'rehab' as Role, label: 'Rehab Center', icon: Building2 },
];

const Register: React.FC = () => {
  const { register } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState<Role>(null);
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const update = (key: string, value: string) => {
    setFormData(prev => ({ ...prev, [key]: value }));
    setError('');
  };

  const validate = (): string | null => {
    const email = formData.email?.trim();
    const password = formData.password;
    const name = formData.name || formData.doctorName || formData.centerName;

    if (!email) return 'Email is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return 'Please enter a valid email address.';
    if (!password) return 'Password is required.';
    if (password.length < 6) return 'Password must be at least 6 characters.';
    if (!name?.trim()) return 'Name is required.';
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRole) { setError('Please select your role.'); return; }

    const validationError = validate();
    if (validationError) { setError(validationError); return; }

    setLoading(true);
    const name = (formData.name || formData.doctorName || formData.centerName || '').trim();

    const result = await register({
      role: selectedRole,
      name,
      email: formData.email.trim(),
      password: formData.password,
      // Doctor fields
      institution: formData.institution,
      medicalRegId: formData.medicalRegId,
      specialty: formData.specialty,
      department: formData.specialty,
      qualifications: formData.qualifications,
      // Patient fields
      patientId: formData.patientId || `PT-${Date.now()}`,
      dateOfBirth: formData.dateOfBirth,
      contactNumber: formData.contactNumber,
      // Rehab fields
      rehabCenterId: formData.rehabCenterId || `RC-${Date.now()}`,
      servicesProvided: formData.services
        ? formData.services.split(',').map(s => s.trim()).filter(Boolean)
        : undefined,
    });
    setLoading(false);

    if (result.ok) {
      const path = selectedRole === 'doctor' ? '/doctor'
        : selectedRole === 'patient' ? '/patient'
        : '/rehab';
      navigate(path);
    } else {
      setError(result.error || 'Registration failed.');
    }
  };

  const renderFields = () => {
    if (selectedRole === 'doctor') return (
      <>
        <Field label="Full Name" field="doctorName" formData={formData} update={update} required />
        <Field label="Email" field="email" type="email" formData={formData} update={update} required />
        <Field label="Hospital / Institution" field="institution" formData={formData} update={update} />
        <Field label="Medical Registration ID" field="medicalRegId" formData={formData} update={update} />
        <Field label="Specialty / Department" field="specialty" formData={formData} update={update} />
        <Field label="Qualifications" field="qualifications" formData={formData} update={update} placeholder="e.g. MBBS, MS (Ortho)" />
        <PasswordField value={formData.password || ''} onChange={(v) => update('password', v)}
          show={showPassword} toggle={() => setShowPassword(p => !p)} />
      </>
    );
    if (selectedRole === 'patient') return (
      <>
        <Field label="Full Name" field="name" formData={formData} update={update} required />
        <Field label="Email" field="email" type="email" formData={formData} update={update} required />
        <Field label="Date of Birth" field="dateOfBirth" type="date" formData={formData} update={update} />
        <Field label="Contact Number" field="contactNumber" type="tel" formData={formData} update={update} />
        <Field label="Address" field="address" formData={formData} update={update} />
        <PasswordField value={formData.password || ''} onChange={(v) => update('password', v)}
          show={showPassword} toggle={() => setShowPassword(p => !p)} />
      </>
    );
    if (selectedRole === 'rehab') return (
      <>
        <Field label="Center Name" field="centerName" formData={formData} update={update} required />
        <Field label="Email" field="email" type="email" formData={formData} update={update} required />
        <Field label="Contact Number" field="contactNumber" type="tel" formData={formData} update={update} />
        <Field label="Services Provided" field="services" formData={formData} update={update}
          placeholder="e.g. Physical Therapy, Occupational Therapy" />
        <PasswordField value={formData.password || ''} onChange={(v) => update('password', v)}
          show={showPassword} toggle={() => setShowPassword(p => !p)} />
      </>
    );
    return null;
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-6">
          <div className="flex items-center justify-center gap-2 mb-1">
            <Link to="/" className="text-2xl font-bold text-primary tracking-tight">SurgiWise</Link>
            <button onClick={toggleTheme} className="p-2 rounded-lg text-muted-foreground hover:bg-muted transition-colors">
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>
          <p className="text-muted-foreground">Create your account</p>
        </div>

        <div className="card-medical">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">I am a...</label>
              <div className="grid grid-cols-3 gap-2">
                {roles.map((r) => (
                  <button key={r.value} type="button"
                    onClick={() => { setSelectedRole(r.value); setFormData({}); setError(''); }}
                    className={`flex flex-col items-center gap-1.5 p-3 rounded-inner border text-center transition-all ${
                      selectedRole === r.value
                        ? 'border-primary bg-primary/5 text-primary'
                        : 'border-border text-muted-foreground hover:border-primary/30'
                    }`}>
                    <r.icon size={20} />
                    <span className="text-xs font-medium">{r.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {renderFields()}

            {error && (
              <div className="bg-destructive/10 border border-destructive/20 rounded-inner px-3 py-2">
                <p className="text-sm text-destructive">{error}</p>
              </div>
            )}

            {selectedRole && (
              <button type="submit" disabled={loading} className="btn-primary w-full py-3 gap-2 disabled:opacity-60">
                {loading ? <><Loader2 size={16} className="animate-spin" /> Creating account...</> : 'Create Account'}
              </button>
            )}
          </form>
        </div>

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

// ─── Sub-components ───────────────────────────────────────────────────────────

const Field: React.FC<{
  label: string; field: string; type?: string; placeholder?: string; required?: boolean;
  formData: Record<string, string>; update: (k: string, v: string) => void;
}> = ({ label, field, type = 'text', placeholder, required, formData, update }) => (
  <div>
    <label className="text-sm font-medium text-foreground mb-1.5 block">
      {label}{required && <span className="text-destructive ml-0.5">*</span>}
    </label>
    <input type={type} value={formData[field] || ''} onChange={(e) => update(field, e.target.value)}
      className="input-medical" placeholder={placeholder || label} autoComplete="off" />
  </div>
);

const PasswordField: React.FC<{
  value: string; onChange: (v: string) => void; show: boolean; toggle: () => void;
}> = ({ value, onChange, show, toggle }) => (
  <div>
    <label className="text-sm font-medium text-foreground mb-1.5 block">
      Password<span className="text-destructive ml-0.5">*</span>
      <span className="text-muted-foreground font-normal ml-1">(min. 6 characters)</span>
    </label>
    <div className="relative">
      <input type={show ? 'text' : 'password'} value={value} onChange={(e) => onChange(e.target.value)}
        className="input-medical pr-10" placeholder="Create a password" autoComplete="new-password" />
      <button type="button" onClick={toggle}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors">
        {show ? <EyeOff size={16} /> : <Eye size={16} />}
      </button>
    </div>
  </div>
);

export default Register;
