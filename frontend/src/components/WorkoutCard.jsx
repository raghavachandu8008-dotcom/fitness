import React from 'react';
import { Calendar, Flame, Clock, Trash2, Edit } from 'lucide-react';

const WorkoutCard = ({ workout, onDelete, onEdit }) => {
  return (
    <div className="card animate-fade-in" style={{ padding: '1.25rem' }}>
      <div className="flex justify-between items-center mb-4">
        <h3 style={{ margin: 0, color: 'var(--primary)' }}>{workout.workoutType}</h3>
        <div className="flex gap-2">
          <button onClick={() => onEdit(workout)} className="btn btn-outline" style={{ padding: '0.25rem 0.5rem' }}>
            <Edit size={16} />
          </button>
          <button onClick={() => onDelete(workout.id)} className="btn btn-danger" style={{ padding: '0.25rem 0.5rem' }}>
            <Trash2 size={16} />
          </button>
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <div className="flex items-center gap-2" style={{ color: 'var(--text-secondary)' }}>
          <Clock size={16} /> {workout.duration} min
        </div>
        <div className="flex items-center gap-2" style={{ color: 'var(--text-secondary)' }}>
          <Flame size={16} color="var(--danger)" /> {workout.caloriesBurned} kcal
        </div>
        <div className="flex items-center gap-2" style={{ color: 'var(--text-secondary)' }}>
          <Calendar size={16} /> {workout.workoutDate}
        </div>
      </div>
    </div>
  );
};

export default WorkoutCard;
