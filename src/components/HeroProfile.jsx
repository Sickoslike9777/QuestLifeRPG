import React, { useState } from 'react';
import useGameStore from '../store/gameStore';
import { Sword, Shield, PenLine, Check, LogOut, Backpack } from 'lucide-react';

const HeroProfile = ({ handleLogout }) => {
  const { hero, unequipItem, setHeroName, useItem, equipItem } = useGameStore();
  const [isEditing, setIsEditing] = useState(false);
  const [tempName, setTempName] = useState(hero.heroName);

  const saveName = () => { if (tempName.trim()) { setHeroName(tempName); setIsEditing(false); } };

  return (
    <div className="hero-profile-wrapper">
      <div className="hero-shrine">
        
        {/* АВАТАР ЦЕНТР */}
        <div className="hero-pedestal">
            <div className="hero-glow-ring"></div>
            <img src={hero.avatarUrl} className="hero-image-main" />
            <div className="hero-level-badge">{hero.level}</div>
        </div>

        {/* ИМЯ */}
        <div className="hero-title-box">
            {isEditing ? (
                <div style={{display:'flex', justifyContent:'center', gap:5}}>
                    <input value={tempName} onChange={e=>setTempName(e.target.value)} style={{background:'#000', color:'#fff', border:'1px solid #444', borderRadius:5, width:120, textAlign:'center'}} autoFocus />
                    <button onClick={saveName} style={{background:'var(--primary)', border:'none', borderRadius:5, padding:'2px 5px'}}><Check size={14} color="#fff"/></button>
                </div>
            ) : (
                <div style={{display:'flex', justifyContent:'center', alignItems:'center', gap:8}}>
                    <h3 className="hero-name" style={{margin:0}}>{hero.heroName}</h3>
                    <PenLine size={14} color="#666" onClick={() => setIsEditing(true)}/>
                    <LogOut size={14} className="logout-btn-profile" onClick={handleLogout}/>
                </div>
            )}
            <div className="hp-bar-mini"><div className="hp-fill" style={{width: `${(hero.hp/hero.maxHp)*100}%`}}></div></div>
        </div>

        {/* СТАТЫ КРУЖКИ */}
        <div className="stats-row">
            <div className="stat-orb"><div className="orb-val">{hero.stats.str}</div><div className="orb-label">Сила</div></div>
            <div className="stat-orb"><div className="orb-val">{hero.stats.int}</div><div className="orb-label">Магия</div></div>
            <div className="stat-orb"><div className="orb-val" style={{color:'var(--gold)'}}>{hero.gold}</div><div className="orb-label">Зол.</div></div>
        </div>

        {/* ЭКИПИРОВКА */}
        <div className="equipment-row">
            <div className="magic-slot" onClick={() => hero.equipment.weapon && unequipItem('weapon')}>
                {hero.equipment.weapon ? <img src={hero.equipment.weapon.imageUrl}/> : <Sword size={20} color="#555"/>}
            </div>
            <div className="magic-slot" onClick={() => hero.equipment.armor && unequipItem('armor')}>
                {hero.equipment.armor ? <img src={hero.equipment.armor.imageUrl}/> : <Shield size={20} color="#555"/>}
            </div>
        </div>

        {/* ИНВЕНТАРЬ */}
        <div className="inventory-section">
            <div className="section-divider"><Backpack size={12} style={{marginRight:5}}/> Рюкзак</div>
            <div className="inventory-grid">
              {hero.inventory.length === 0 && <span style={{fontSize:'0.8rem', color:'#666', gridColumn:'1/-1', textAlign:'center'}}>Пусто...</span>}
              {hero.inventory.map((item, index) => (
                <div key={index} className="inventory-item-mini" onClick={() => item.type === 'potion' || item.type === 'food' ? useItem(index) : equipItem(index)}>
                  <img src={item.imageUrl} />
                </div>
              ))}
            </div>
        </div>

      </div>
    </div>
  );
};
export default HeroProfile;