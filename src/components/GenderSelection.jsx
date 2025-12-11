import React from 'react';
import useGameStore from '../store/gameStore';

const GenderSelection = () => {
  const { selectGender } = useGameStore();

  return (
    <div className="gender-selection-screen">
      <h1 className="gender-title">Выберите Героя</h1>
      
      <div className="gender-options">
        {/* Карточка Мальчика */}
        <div className="gender-card" onClick={() => selectGender('boy')}>
          <div className="gender-image-container boy-glow">
            <img src="/img/HeroBoy.png" alt="Boy" />
          </div>
          <h2>Рыцарь</h2>
        </div>

        {/* Карточка Девочки */}
        <div className="gender-card" onClick={() => selectGender('girl')}>
          <div className="gender-image-container girl-glow">
            <img src="/img/HeroGirl.png" alt="Girl" />
          </div>
          <h2>Воительница</h2>
        </div>
      </div>
    </div>
  );
};

export default GenderSelection;