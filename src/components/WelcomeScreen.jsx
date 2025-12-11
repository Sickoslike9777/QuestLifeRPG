import React from 'react';
import { Rocket, CheckCircle, Sword, Zap } from 'lucide-react';
import useGameStore from '../store/gameStore';

const WelcomeScreen = () => {
  const { completeIntro } = useGameStore();

  return (
    <div className="welcome-screen">
      <div className="welcome-content" style={{animation: 'fadeIn 1s ease-out'}}>
        
        {/* Логотип (Иконка ракеты в круге) */}
        <div style={{marginBottom: 25}}>
            <div style={{
                width: 90, height: 90, margin: '0 auto',
                background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 0 40px rgba(99, 102, 241, 0.6)',
                border: '2px solid rgba(255,255,255,0.2)'
            }}>
                <Rocket size={45} color="white" fill="white" />
            </div>
        </div>

        {/* Заголовок */}
        <h1 style={{
            fontSize: '2.8rem', fontWeight: '900', color: '#fff',
            textTransform: 'uppercase', letterSpacing: '3px', margin: '0 0 10px 0',
            textShadow: '0 0 25px rgba(99, 102, 241, 0.8)', lineHeight: 1
        }}>
            Quest Life
        </h1>

        <p style={{color: '#a0a0b0', fontSize: '1rem', marginBottom: 40, letterSpacing: '0.5px'}}>
            Твоя жизнь — это RPG.<br/>Прокачай своего героя.
        </p>

        {/* Список фич (в красивой рамке) */}
        <div style={{
            display: 'flex', flexDirection: 'column', gap: 15,
            background: 'rgba(255,255,255,0.03)', padding: 25, borderRadius: 24,
            border: '1px solid rgba(255,255,255,0.08)', marginBottom: 40,
            textAlign: 'left'
        }}>
            <div style={{display:'flex', alignItems:'center', gap: 12, color:'#e0e0e0', fontSize: '0.95rem'}}>
                <CheckCircle color="#2ecc71" size={22}/> <span>Выполняй реальные дела</span>
            </div>
            <div style={{display:'flex', alignItems:'center', gap: 12, color:'#e0e0e0', fontSize: '0.95rem'}}>
                <Sword color="#f43f5e" size={22}/> <span>Побеждай боссов</span>
            </div>
            <div style={{display:'flex', alignItems:'center', gap: 12, color:'#e0e0e0', fontSize: '0.95rem'}}>
                <Zap color="#ffd700" size={22}/> <span>Покупай легендарный шмот</span>
            </div>
        </div>

        {/* Кнопка старта */}
        <button
            onClick={completeIntro}
            className="btn-primary"
            style={{
                fontSize: '1.2rem', padding: '18px', width: '100%',
                boxShadow: '0 0 30px rgba(99, 102, 241, 0.4)',
                letterSpacing: '1px',
                animation: 'pulse 2s infinite' // Пульсация
            }}
        >
            НАЧАТЬ ИГРУ
        </button>
      </div>
    </div>
  );
};

export default WelcomeScreen;