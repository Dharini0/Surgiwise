import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Target, Users, Clock, ArrowLeft } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="min-h-screen bg-background">
      <header className="bg-card/80 backdrop-blur-md sticky top-0 z-30" style={{ boxShadow: 'var(--shadow-subtle)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link to="/" className="text-xl font-bold text-primary tracking-tight">SurgiWise</Link>
          <nav className="flex items-center gap-2">
            <Link to="/login" className="btn-outline text-sm">Login</Link>
            <Link to="/register" className="btn-primary text-sm">Get Started</Link>
          </nav>
        </div>
      </header>

      <section className="py-20 px-4">
        <div className="max-w-3xl mx-auto">
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8">
            <ArrowLeft size={16} /> Back to Home
          </Link>
          <h1 className="text-4xl font-extrabold text-foreground mb-6">About SurgiWise</h1>
          <p className="text-lg text-muted-foreground leading-relaxed mb-12">
            SurgiWise is a secure, institution-integrated digital healthcare platform designed to improve 
            post-operative care coordination and recovery monitoring between patients, hospitals, doctors, 
            and rehabilitation centers.
          </p>

          <div className="space-y-8">
            {[
              { icon: Target, title: 'Our Mission', desc: 'To bridge the gap between surgical procedures and complete patient recovery through structured digital workflows and real-time care coordination.' },
              { icon: Shield, title: 'Security First', desc: 'Built with healthcare-grade security standards. All patient data is encrypted and access is strictly role-based to ensure compliance and privacy.' },
              { icon: Users, title: 'Collaborative Care', desc: 'We connect every stakeholder in the recovery journey — from surgeons and nurses to physical therapists and the patients themselves.' },
              { icon: Clock, title: 'Real-Time Monitoring', desc: 'Track recovery milestones, symptoms, and rehabilitation progress in real-time, enabling proactive intervention when needed.' },
            ].map((item) => (
              <div key={item.title} className="card-medical flex gap-5">
                <div className="w-10 h-10 rounded-inner bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                  <item.icon size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-foreground mb-1">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 card-medical bg-primary/5 text-center">
            <h3 className="text-xl font-bold text-foreground mb-3">Ready to get started?</h3>
            <p className="text-muted-foreground mb-6">Join SurgiWise and transform your post-operative care coordination.</p>
            <Link to="/register" className="btn-primary px-8 py-3">Create Account</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
