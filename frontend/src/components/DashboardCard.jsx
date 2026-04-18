import React from 'react';

const DashboardCard = ({ title, value, icon: Icon, color }) => {
  return (
    <div className="card glass animate-fade-in flex items-center gap-4">
      <div 
        className="flex items-center justify-center" 
        style={{ 
          width: '60px', height: '60px', 
          borderRadius: 'var(--radius-full)', 
          backgroundColor: `${color}20`, 
          color: color 
        }}
      >
        <Icon size={32} />
      </div>
      <div>
        <h3 style={{ color: 'var(--text-secondary)', fontSize: '1rem', marginBottom: '0' }}>{title}</h3>
        <div className="stat-value" style={{ color: 'var(--text-primary)' }}>{value}</div>
      </div>
    </div>
  );
};

export default DashboardCard;
