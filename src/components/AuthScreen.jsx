import React, { useState } from 'react';
import { supabase } from '../supabaseClient';
import useGameStore from '../store/gameStore';

const AuthScreen = ({ onLoginSuccess }) => {
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);
  
  const { showNotification } = useGameStore();

  const handleAuth = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (isSignUp) {
        // --- РЕГИСТРАЦИЯ ---
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: { data: { username: email.split('@')[0] } }
        });
        
        if (error) throw error;
        
        // НОВОЕ СООБЩЕНИЕ
        showNotification('Успешно! Проверьте почту для подтверждения.', 'success'); 
        
        // Очищаем поля, но остаемся на экране, чтобы человек понял, что произошло
        setIsSignUp(false);
      } else {
        // --- ВХОД ---
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        
        if (error) throw error;
        
        showNotification('С возвращением, Герой!', 'success');
        if (data.user) onLoginSuccess(data.user);
      }
    } catch (error) {
      showNotification(error.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="welcome-screen">
      <div className="modal-box" style={{maxWidth: '350px'}}>
        <h2 style={{textAlign: 'center', marginBottom: '20px', color: '#bd00ff', textTransform: 'uppercase'}}>
            {isSignUp ? 'Создать Героя' : 'Вход в Игру'}
        </h2>
        
        <form onSubmit={handleAuth} style={{display: 'flex', flexDirection: 'column', gap: '15px'}}>
            <input 
                type="email" 
                className="magic-input" 
                placeholder="Email" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
                required 
            />
            <input 
                type="password" 
                className="magic-input" 
                placeholder="Пароль" 
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
                required 
            />
            
            <button type="submit" className="btn-start-game" disabled={loading} style={{fontSize: '1rem', padding: '12px'}}>
                {loading ? 'Загрузка...' : (isSignUp ? 'Зарегистрироваться' : 'Войти')}
            </button>
        </form>

        <p style={{textAlign: 'center', marginTop: '15px', color: '#aaa', fontSize: '0.9rem', cursor: 'pointer'}} 
           onClick={() => setIsSignUp(!isSignUp)}>
            {isSignUp ? 'Уже есть аккаунт? Войти' : 'Нет аккаунта? Создать'}
        </p>
      </div>
    </div>
  );
};

export default AuthScreen;