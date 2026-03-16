import React from 'react';
import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  label: string;
  value: string | number;
  icon: LucideIcon;
  trend?: string;
  variant?: 'default' | 'primary' | 'accent';
}

const StatCard: React.FC<StatCardProps> = ({ label, value, icon: Icon, trend, variant = 'default' }) => {
  const iconBg = variant === 'primary' ? 'bg-primary/10 text-primary' : variant === 'accent' ? 'bg-accent/10 text-accent' : 'bg-muted text-muted-foreground';

  return (
    <div className="card-medical-hover cursor-default">
      <div className="flex items-start justify-between">
        <div>
          <p className="stat-card-label">{label}</p>
          <p className="stat-card-value mt-1">{value}</p>
          {trend && <p className="text-xs text-accent font-medium mt-1">{trend}</p>}
        </div>
        <div className={`w-10 h-10 rounded-inner flex items-center justify-center ${iconBg}`}>
          <Icon size={20} />
        </div>
      </div>
    </div>
  );
};

export default StatCard;
