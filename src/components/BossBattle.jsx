import React from 'react';
import useGameStore from '../store/gameStore';

const BossBattle = () => {
  const { boss } = useGameStore();
  const hpPercent = Math.max(0, (boss.currentHp / boss.maxHp) * 100);

  return (
    <div className="boss-panel">
      <div className="boss-header-title">УРОВЕНЬ {boss.level}: {boss.name}</div>
      
      <div className="boss-layout">
          <div className="boss-frame">
              <video 
                key={boss.videoUrl} 
                src={boss.videoUrl} 
                className="boss-video"
                autoPlay loop muted playsInline 
              />
          </div>
          
          <div className="boss-info-right">
             <div style={{display:'flex', justifyContent:'space-between', fontSize:'0.8rem', color:'#ff4757', fontWeight:'bold', marginBottom:5}}>
                 <span>BOSS HP</span> <span>{boss.currentHp}/{boss.maxHp}</span>
             </div>
             <div className="boss-hp-bar">
                 <div className="boss-hp-fill" style={{width: `${hpPercent}%`}}></div>
             </div>
             <div className="boss-rewards" style={{marginTop:5}}>
                 Награда: <span>{boss.goldReward} 🟡</span> | <span style={{color:'#00a8ff'}}>{boss.xpReward} XP</span>
             </div>
          </div>
      </div>
    </div>
  );
};
export default BossBattle;