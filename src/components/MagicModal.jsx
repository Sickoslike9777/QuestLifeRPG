import React, { useState } from 'react';
import { X, Sword, Shield, Skull } from 'lucide-react';

const MagicModal = ({ isOpen, onClose, onConfirm, type }) => {
  const [title, setTitle] = useState('');
  const [difficulty, setDifficulty] = useState('easy');

  if (!isOpen) return null;

  const handleSubmit = () => {
    if (!title.trim()) return;
    onConfirm(title, difficulty);
    setTitle(''); setDifficulty('easy');
  };

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <div className="modal-header">
            <h2>{type === 'habit' ? 'Новая Привычка' : 'Новый Квест'}</h2>
            <button onClick={onClose} className="close-btn"><X size={24} /></button>
        </div>
        <input type="text" className="magic-input" placeholder="Название..." value={title} onChange={(e) => setTitle(e.target.value)} autoFocus />
        <div className="difficulty-label">Уровень угрозы:</div>
        <div className="difficulty-selector">
            <button className={`diff-btn easy ${difficulty === 'easy' ? 'selected' : ''}`} onClick={() => setDifficulty('easy')}><Shield size={18} /> Легко</button>
            <button className={`diff-btn medium ${difficulty === 'medium' ? 'selected' : ''}`} onClick={() => setDifficulty('medium')}><Sword size={18} /> Средне</button>
            <button className={`diff-btn hard ${difficulty === 'hard' ? 'selected' : ''}`} onClick={() => setDifficulty('hard')}><Skull size={18} /> Сложно</button>
        </div>
        <button onClick={handleSubmit} className="btn-green modal-submit">Создать</button>
      </div>
    </div>
  );
};
export default MagicModal;