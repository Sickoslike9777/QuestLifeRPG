import React from 'react';
import { CheckCircle, Trash2 } from 'lucide-react';
import useGameStore from '../store/gameStore';

const TaskCard = ({ task }) => {
  const { completeTask, removeTask } = useGameStore();

  const diffClass = {
    easy: 'diff-easy',
    medium: 'diff-medium',
    hard: 'diff-hard'
  };

  return (
    <div className={`magic-card ${diffClass[task.difficulty] || 'diff-easy'}`}>
      <div style={{ flex: 1, paddingRight: 10 }}>
        <h3>{task.title}</h3>
        <span>{task.difficulty === 'hard' ? 'Сложно' : task.difficulty === 'medium' ? 'Средне' : 'Легко'}</span>
      </div>

      <div className="card-actions" style={{ display: 'flex', gap: 5 }}>
        <button onClick={() => removeTask(task.id)} className="trash-btn" title="Удалить">
          <Trash2 size={20} />
        </button>
        <button onClick={() => completeTask(task.id)} className="check-btn" title="Выполнить">
          <CheckCircle size={24} />
        </button>
      </div>
    </div>
  );
};

export default TaskCard;