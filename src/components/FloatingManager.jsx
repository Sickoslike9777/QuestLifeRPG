import React from 'react';
import useGameStore from '../store/gameStore';

const FloatingManager = () => {
  const { floatingTexts } = useGameStore();

  return (
    <div className="floating-container">
      {floatingTexts.map((item) => (
        <div 
            key={item.id} 
            className="floating-text" 
            style={{ color: item.color }}
        >
          {item.text}
        </div>
      ))}
    </div>
  );
};

export default FloatingManager;