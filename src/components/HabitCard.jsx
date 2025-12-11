import React from 'react';
import { CheckSquare, Square } from 'lucide-react';
import useGameStore from '../store/gameStore';

const HabitCard = ({ habit }) => {
  const { toggleHabit } = useGameStore();
  const today = new Date().toISOString().split('T')[0];
  const isDoneToday = habit.lastDoneDate === today;
  const colors = { easy: '#22c55e', medium: '#eab308', hard: '#ef4444' };
  const color = colors[habit.difficulty] || colors.easy;

  return (
    <div style={{ border: `2px solid ${color}`, background: isDoneToday ? 'rgba(34, 197, 94, 0.2)' : '#2a2a40', padding: '12px', marginBottom: '8px', borderRadius: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <div>
        <h3 style={{ margin: '0 0 2px 0', fontSize: '16px', color: 'white', textDecoration: isDoneToday ? 'line-through' : 'none' }}>{habit.title}</h3>
        <span style={{ fontSize: '10px', color: color, textTransform: 'uppercase', fontWeight: 'bold' }}>Ежедневно | {habit.difficulty}</span>
      </div>
      <button onClick={() => toggleHabit(habit.id)} disabled={isDoneToday} style={{ background: 'transparent', border: 'none', cursor: isDoneToday ? 'default' : 'pointer', color: isDoneToday ? '#22c55e' : '#666' }}>
        {isDoneToday ? <CheckSquare size={28} /> : <Square size={28} />}
      </button>
    </div>
  );
};
export default HabitCard;