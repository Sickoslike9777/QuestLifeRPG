import React from 'react';
import useGameStore from '../store/gameStore';
import { Coins, Zap, Skull } from 'lucide-react';

const SkillsScreen = () => {
  const { hero, upgradeSkill } = useGameStore();

  const skillList = [
    { id: 'greed', name: 'Алчность', icon: Coins, color: 'var(--gold)', desc: '+10% золота за задания.', level: hero.skills.greed },
    { id: 'wisdom', name: 'Мудрость', icon: Zap, color: 'var(--primary)', desc: '+10% опыта. Быстрая прокачка!', level: hero.skills.wisdom },
    { id: 'rage', name: 'Ярость', icon: Skull, color: 'var(--red)', desc: '+10% шанс двойного урона боссу.', level: hero.skills.rage }
  ];

  return (
    <div className="fadeIn">
      <div style={{textAlign:'center', marginBottom:20, paddingBottom:10, borderBottom:'1px solid rgba(255,255,255,0.1)'}}>
        <span style={{color:'var(--gold)', fontSize:'1.1rem'}}>Очки талантов:</span>
        <span style={{color:'#fff', fontWeight:'bold', fontSize:'1.4rem', marginLeft:8}}>{hero.skillPoints}</span>
      </div>

      <div style={{display:'flex', flexDirection:'column', gap:15}}>
        {skillList.map((skill) => {
          const Icon = skill.icon;
          const isMaxed = skill.level >= 5;
          const canUpgrade = hero.skillPoints > 0 && !isMaxed;
          const progress = (skill.level / 5) * 100;

          return (
            <div key={skill.id} className="skill-card" style={{position:'relative', overflow:'hidden'}}>
              
              {/* Заголовок и Иконка */}
              <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:10}}>
                <div style={{display:'flex', alignItems:'center', gap:12}}>
                    <div style={{background: 'rgba(255,255,255,0.05)', padding:10, borderRadius:12, border:`1px solid ${skill.color}`, boxShadow:`0 0 10px ${skill.color}40`}}>
                        <Icon size={24} color={skill.color} />
                    </div>
                    <div>
                        <h4 style={{margin:0, fontSize:'1.1rem', color:skill.color, textTransform:'uppercase', fontWeight:800}}>{skill.name}</h4>
                        <span style={{fontSize:'0.8rem', color:'#aaa'}}>{skill.desc}</span>
                    </div>
                </div>
                <div style={{textAlign:'right'}}>
                    <span style={{fontSize:'0.9rem', fontWeight:'bold', color:'#fff'}}>LVL {skill.level}</span>
                    <span style={{fontSize:'0.7rem', color:'#666', display:'block'}}>/ 5</span>
                </div>
              </div>
              
              {/* Прогресс бар */}
              <div style={{height:8, background:'#222', borderRadius:4, margin:'12px 0', overflow:'hidden', border:'1px solid rgba(255,255,255,0.1)'}}>
                  <div style={{width: `${progress}%`, height:'100%', background: skill.color, boxShadow:`0 0 10px ${skill.color}`}}></div>
              </div>

              {/* КНОПКА УЛУЧШЕНИЯ (КРАСИВАЯ) */}
              <button 
                className="skill-btn"
                disabled={!canUpgrade}
                onClick={() => upgradeSkill(skill.id)}
                style={{
                    width: '100%',
                    padding: '12px',
                    border: 'none',
                    borderRadius: '12px',
                    fontWeight: 800,
                    fontSize: '0.9rem',
                    textTransform: 'uppercase',
                    cursor: canUpgrade ? 'pointer' : 'default',
                    // Динамические стили
                    background: isMaxed ? '#333' : canUpgrade ? 'var(--gold)' : 'rgba(255,255,255,0.1)',
                    color: canUpgrade && !isMaxed ? '#000' : '#666',
                    boxShadow: canUpgrade && !isMaxed ? '0 4px 15px rgba(255, 215, 0, 0.3)' : 'none',
                    transition: '0.2s'
                }}
              >
                {isMaxed ? 'МАКСИМУМ' : `УЛУЧШИТЬ (+1 ОЧКО)`}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
export default SkillsScreen;