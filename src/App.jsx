import React, { useState, useEffect } from 'react';
import useGameStore from './store/gameStore';
import { supabase } from './supabaseClient';

// Компоненты
import TaskCard from './components/TaskCard';
import HabitCard from './components/HabitCard';
import ShopScreen from './components/ShopScreen';
import HeroProfile from './components/HeroProfile';
import BossBattle from './components/BossBattle';
import GenderSelection from './components/GenderSelection';
import MagicModal from './components/MagicModal';
import SkillsScreen from './components/SkillsScreen';
import WelcomeScreen from './components/WelcomeScreen';
import AuthScreen from './components/AuthScreen';
import GameNotification from './components/GameNotification';
import FloatingManager from './components/FloatingManager';

import { List, ShoppingBag, BookOpen, User, PlusCircle, CalendarCheck, Sword } from 'lucide-react';

function App() {
  const { hero, tasks, habits, addTask, addHabit, checkDailyReset, loadFromCloud } = useGameStore();
  const [activeTab, setActiveTab] = useState('quests'); 
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState('quest');
  const [session, setSession] = useState(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (session?.user) loadFromCloud(session.user);
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      if (session?.user) loadFromCloud(session.user);
    });
    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => { checkDailyReset(); }, []);

  if (!hero.introSeen) return <WelcomeScreen />;
  if (!session) return <AuthScreen onLoginSuccess={(user) => loadFromCloud(user)} />;
  if (!hero.genderSelected) return <GenderSelection />;

  const openAddModal = (type) => { setModalType(type); setIsModalOpen(true); };
  const handleConfirmAdd = (title, diff) => { if (modalType === 'habit') addHabit(title, diff); else addTask(title, diff); setIsModalOpen(false); };
  const handleLogout = async () => { await supabase.auth.signOut(); window.location.reload(); };

  const renderContent = () => {
      switch (activeTab) {
          case 'profile': return <HeroProfile handleLogout={handleLogout} />;
          case 'shop': return <ShopScreen />;
          case 'skills': return <SkillsScreen />;
          case 'quests':
          default:
              return (
                  <>
                    <BossBattle />
                    
                    <div style={{marginTop: 20}}>
                        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:10}}>
                            <h3 className="section-title"><CalendarCheck size={16}/> Привычки</h3>
                            <button onClick={() => openAddModal('habit')} className="habit-add" style={{width:'auto', padding:'5px 12px', borderRadius:20, fontSize:'0.75rem', marginBottom:0}}>+ Добавить</button>
                        </div>
                        <div>{habits.map(h => <HabitCard key={h.id} habit={h} />)}</div>
                    </div>

                    <div style={{marginTop: 20}}>
                        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:10}}>
                            <h3 className="section-title"><Sword size={16}/> Квесты</h3>
                            <button onClick={() => openAddModal('quest')} className="quest-add" style={{width:'auto', padding:'5px 12px', borderRadius:20, fontSize:'0.75rem', marginBottom:0}}>+ Квест</button>
                        </div>
                        <div>{tasks.map(t => <TaskCard key={t.id} task={t} />)}</div>
                    </div>
                  </>
              );
      }
  };

  return (
    <div className="main-layout">
      <GameNotification />
      <FloatingManager />
      <MagicModal isOpen={isModalOpen} type={modalType} onClose={() => setIsModalOpen(false)} onConfirm={handleConfirmAdd} />
      
      <div className="app-container">
          <div className="fadeIn">{renderContent()}</div>
      </div>

      <nav className="mobile-bottom-nav">
          <button className={`mobile-nav-item ${activeTab === 'profile' ? 'active-circle' : ''} ${activeTab==='profile'?'active':''}`} onClick={() => setActiveTab('profile')}>
              <User /><span>Герой</span>
          </button>
          
          <button className={`mobile-nav-item ${activeTab === 'shop' ? 'active-circle' : ''} ${activeTab==='shop'?'active':''}`} onClick={() => setActiveTab('shop')}>
              <ShoppingBag /><span>Лавка</span>
          </button>

          <button className={`mobile-nav-item ${activeTab === 'quests' ? 'active-circle' : ''} ${activeTab==='quests'?'active':''}`} onClick={() => setActiveTab('quests')}>
              <List /><span>Задачи</span>
          </button>

          <button className={`mobile-nav-item ${activeTab === 'skills' ? 'active-circle' : ''} ${activeTab==='skills'?'active':''}`} onClick={() => setActiveTab('skills')}>
              <BookOpen /><span>Навыки</span>
          </button>
      </nav>
    </div>
  );
}
export default App;