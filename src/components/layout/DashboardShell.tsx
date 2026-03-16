import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/AppContext';
import {
  LayoutDashboard, Users, Calendar, User, FileText, Activity,
  Heart, BookOpen, Menu, X, Bell, LogOut, ChevronRight, Moon, Sun,
  ShieldCheck
} from 'lucide-react';

interface NavItem {
  label: string;
  path: string;
  icon: React.ElementType;
}

const doctorNav: NavItem[] = [
  { label: 'Dashboard', path: '/doctor', icon: LayoutDashboard },
  { label: 'Patients', path: '/doctor/patients', icon: Users },
  { label: 'Appointments', path: '/doctor/appointments', icon: Calendar },
  { label: 'Profile', path: '/doctor/profile', icon: User },
];

const patientNav: NavItem[] = [
  { label: 'Dashboard', path: '/patient', icon: LayoutDashboard },
  { label: 'Recovery', path: '/patient/recovery', icon: Activity },
  { label: 'Medical Records', path: '/patient/records', icon: FileText },
  { label: 'Appointments', path: '/patient/appointments', icon: Calendar },
  { label: 'Rehabilitation', path: '/patient/rehabilitation', icon: Heart },
  { label: 'Community', path: '/patient/community', icon: BookOpen },
  { label: 'Profile', path: '/patient/profile', icon: User },
];

const rehabNav: NavItem[] = [
  { label: 'Dashboard', path: '/rehab', icon: LayoutDashboard },
  { label: 'Patients', path: '/rehab/patients', icon: Users },
  { label: 'Programs', path: '/rehab/programs', icon: Activity },
  { label: 'Profile', path: '/rehab/profile', icon: User },
];

const adminNav: NavItem[] = [
  { label: 'Admin Panel', path: '/admin', icon: ShieldCheck },
];

const DashboardShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navItems = user?.role === 'doctor' ? doctorNav
    : user?.role === 'patient' ? patientNav
    : user?.role === 'admin' ? adminNav
    : rehabNav;

  const handleLogout = () => { logout(); navigate('/'); };

  const initials = user?.name?.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase() || 'U';

  return (
    <div className="flex min-h-screen bg-background">
      {sidebarOpen && (
        <div className="fixed inset-0 bg-foreground/20 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-card flex flex-col transform transition-transform duration-200 lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}
        style={{ boxShadow: 'var(--shadow-subtle)' }}>
        <div className="p-6 flex items-center justify-between">
          <Link to="/" className="text-xl font-bold text-primary tracking-tight">SurgiWise</Link>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-muted-foreground"><X size={20} /></button>
        </div>
        <nav className="flex-1 px-4 space-y-1">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link key={item.path} to={item.path} onClick={() => setSidebarOpen(false)}
                className={isActive ? 'nav-link-active' : 'nav-link'}>
                <item.icon size={18} />
                <span>{item.label}</span>
                {isActive && <ChevronRight size={14} className="ml-auto" />}
              </Link>
            );
          })}
        </nav>
        <div className="p-4 border-t border-border">
          <div className="flex items-center gap-3 px-3 py-2">
            <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold">
              {initials}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">{user?.name}</p>
              <p className="text-xs text-muted-foreground capitalize">{user?.role}</p>
            </div>
          </div>
        </div>
      </aside>

      <main className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-card/80 backdrop-blur-md flex items-center justify-between px-4 lg:px-8 sticky top-0 z-30"
          style={{ boxShadow: 'var(--shadow-subtle)' }}>
          <button onClick={() => setSidebarOpen(true)} className="lg:hidden text-foreground"><Menu size={22} /></button>
          <div className="text-sm font-medium text-muted-foreground hidden lg:block">
            {navItems.find(n => n.path === location.pathname)?.label || 'Dashboard'}
          </div>
          <div className="flex items-center gap-2">
            <button onClick={toggleTheme}
              className="p-2 rounded-lg text-muted-foreground hover:bg-muted transition-colors"
              title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}>
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button className="relative p-2 rounded-lg text-muted-foreground hover:bg-muted transition-colors">
              <Bell size={18} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary rounded-full" />
            </button>
            <button onClick={handleLogout} className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              <LogOut size={16} />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </header>
        <div className="flex-1 overflow-y-auto p-4 lg:p-8">
          <div className="max-w-7xl mx-auto space-y-6 animate-fade-in">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
};

export default DashboardShell;
