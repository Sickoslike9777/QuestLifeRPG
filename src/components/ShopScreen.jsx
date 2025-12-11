import React, { useState } from 'react';
import useGameStore from '../store/gameStore';
import { GAME_ITEMS } from '../data/items.jsx';
import { ShoppingBag } from 'lucide-react';

const ShopScreen = () => {
  const { hero, buyItem } = useGameStore();
  const [filter, setFilter] = useState('all');

  const filteredItems = GAME_ITEMS.filter(item => {
      if (filter === 'all') return true;
      if (filter === 'weapon') return item.type === 'weapon';
      if (filter === 'misc') return item.type === 'potion' || item.type === 'food';
      return true;
  });

  return (
    <div className="fadeIn">
      <div style={{display:'flex', alignItems:'center', gap:10, marginBottom:15}}>
          <ShoppingBag color="#00a8ff" size={24}/>
          <h2 style={{margin:0, fontSize:'1.2rem', color:'var(--gold)'}}>Торговая лавка</h2>
          <div style={{marginLeft:'auto', background:'rgba(255,215,0,0.1)', color:'#ffd700', padding:'2px 8px', borderRadius:10, fontWeight:'bold'}}>{hero.gold} G</div>
      </div>

      <div className="shop-tabs">
          <button className={`shop-tab ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>Все</button>
          <button className={`shop-tab ${filter === 'weapon' ? 'active' : ''}`} onClick={() => setFilter('weapon')}>Оружие</button>
          <button className={`shop-tab ${filter === 'misc' ? 'active' : ''}`} onClick={() => setFilter('misc')}>Припасы</button>
      </div>

      <div className="shop-grid">
        {filteredItems.map((item) => {
            const canAfford = hero.gold >= item.price;
            return (
              <div key={item.id} className="shop-card">
                <div className="shop-img-glow">
                    <img src={item.imageUrl} alt={item.name} />
                </div>
                <h4 style={{fontSize:'0.9rem', marginBottom:2}}>{item.name}</h4>
                <p style={{fontSize:'0.75rem', color:'#aaa', marginBottom:10, lineHeight:1.2}}>{item.desc}</p>
                
                <button 
                    onClick={() => buyItem(item)} 
                    className={`shop-btn-buy ${canAfford ? 'affordable' : 'expensive'}`}
                    disabled={!canAfford}
                >
                    {item.price} 🟡
                </button>
              </div>
            );
        })}
      </div>
    </div>
  );
};
export default ShopScreen;