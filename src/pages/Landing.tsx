import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Activity, Users, Calendar, ArrowRight, Heart, Moon, Sun } from 'lucide-react';
import { useTheme } from '@/context/AppContext';

const features = [
  { icon: Activity, title: 'Recovery Tracking', description: 'Monitor post-operative recovery with real-time updates and structured milestones.' },
  { icon: Users, title: 'Care Coordination', description: 'Connect hospitals, patients, and rehab centers on a single integrated platform.' },
  { icon: Calendar, title: 'Appointment Management', description: 'Schedule and manage follow-up appointments with automated reminders.' },
  { icon: Shield, title: 'Secure Records', description: 'Access medical documents, prescriptions, and reports in one secure location.' },
  { icon: Heart, title: 'Rehabilitation Programs', description: 'Structured therapy plans with progress tracking and exercise protocols.' },
  { icon: Users, title: 'Community Support', description: 'Connect with peers going through similar recovery journeys for support and advice.' },
];

const Landing: React.FC = () => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-card/80 backdrop-blur-md sticky top-0 z-30" style={{ boxShadow: 'var(--shadow-subtle)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="text-xl font-bold text-primary tracking-tight">SurgiWise</div>
          <nav className="flex items-center gap-2">
            <Link to="/about" className="btn-outline text-sm hidden sm:inline-flex">About</Link>
            <button onClick={toggleTheme} className="p-2 rounded-lg text-muted-foreground hover:bg-muted transition-colors" title="Toggle theme">
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <Link to="/login" className="btn-outline text-sm">Login</Link>
            <Link to="/register" className="btn-primary text-sm">Get Started</Link>
          </nav>
        </div>
      </header>

      <section className="py-20 lg:py-32 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            <Shield size={14} /> Secure Post-Operative Care Platform
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-foreground leading-tight mb-6">
            Smarter Recovery,<br />
            <span className="text-primary">Better Outcomes</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            SurgiWise connects hospitals, patients, and rehabilitation centers to coordinate post-operative care,
            track recovery progress, and improve surgical outcomes through structured digital workflows.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link to="/register" className="btn-primary text-base px-8 py-3 gap-2">
              Get Started <ArrowRight size={18} />
            </Link>
            <Link to="/about" className="btn-outline text-base px-8 py-3">Learn More</Link>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-card">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-4">Comprehensive Care Coordination</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">Everything you need to manage post-operative recovery, from surgery to full rehabilitation.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => (
              <div key={feature.title} className="card-medical-hover p-6 bg-background">
                <div className="w-10 h-10 rounded-inner bg-primary/10 text-primary flex items-center justify-center mb-4">
                  <feature.icon size={20} />
                </div>
                <h3 className="font-bold text-foreground mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-4">Built for Every Stakeholder</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">Role-specific dashboards designed for the unique needs of each care participant.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { role: 'Hospitals & Doctors', desc: 'Manage patient recovery, track outcomes, and coordinate with rehab centers.', color: 'primary' },
              { role: 'Patients', desc: 'Track your recovery journey, access medical records, and connect with peers.', color: 'accent' },
              { role: 'Rehabilitation Centers', desc: 'Manage therapy programs, update progress, and monitor patient recovery.', color: 'primary' },
            ].map((item) => (
              <div key={item.role} className="card-medical p-8 text-center">
                <div className={`w-12 h-12 rounded-full mx-auto mb-4 flex items-center justify-center ${item.color === 'accent' ? 'bg-accent/10 text-accent' : 'bg-primary/10 text-primary'}`}>
                  <Users size={22} />
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">{item.role}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-card border-t border-border py-12 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-lg font-bold text-primary">SurgiWise</div>
          <p className="text-sm text-muted-foreground">&copy; 2026 SurgiWise. All rights reserved.</p>
          <nav className="flex gap-6">
            <Link to="/about" className="text-sm text-muted-foreground hover:text-foreground transition-colors">About</Link>
            <Link to="/login" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Login</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
