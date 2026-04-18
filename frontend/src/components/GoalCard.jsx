import React from 'react';
import { Target, CheckCircle, Trash2 } from 'lucide-react';

const GoalCard = ({ goal, onDelete, onEdit }) => {
  const percentage = Math.min(Math.round((goal.currentValue / goal.targetValue) * 100), 100);
  
  return (
    <div className="card animate-fade-in" style={{ position: 'relative' }}>
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-3">
          <div className="icon-wrapper" style={{ backgroundColor: 'rgba(139, 92, 246, 0.2)', color: '#8B5CF6' }}>
            <Target size={24} />
          </div>
          <div>
            <h3 style={{ margin: 0 }}>{goal.goalType}</h3>
            <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Deadline: {goal.deadline}</p>
          </div>
        </div>
        <button className="btn btn-icon" onClick={() => onDelete(goal.id)} style={{ color: 'var(--danger)' }}>
          <Trash2 size={18} />
        </button>
      </div>

      <div style={{ marginBottom: '1rem' }}>
        <div className="flex justify-between text-sm mb-2">
          <span>Progress</span>
          <span style={{ fontWeight: '600' }}>{goal.currentValue} / {goal.targetValue} {goal.unit}</span>
        </div>
        <div style={{ width: '100%', height: '8px', backgroundColor: 'var(--surface-light)', borderRadius: '4px', overflow: 'hidden' }}>
          <div style={{ 
            width: `${percentage}%`, 
            height: '100%', 
            backgroundColor: percentage === 100 ? '#10B981' : '#8B5CF6',
            transition: 'width 1s ease-in-out'
          }}></div>
        </div>
      </div>

      {percentage === 100 ? (
        <div className="flex items-center gap-2" style={{ color: '#10B981', fontSize: '0.9rem', fontWeight: '500' }}>
          <CheckCircle size={16} /> Goal Completed!
        </div>
      ) : (
        <button className="btn btn-outline" style={{ width: '100%', padding: '0.5rem' }} onClick={() => onEdit(goal)}>
          Update Progress
        </button>
      )}
    </div>
  );
};

export default GoalCard;
