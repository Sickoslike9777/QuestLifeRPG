import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { BOSSES } from '../data/bosses';
import { supabase } from '../supabaseClient';

const sounds = {
    coin: new Audio('https://assets.mixkit.co/active_storage/sfx/2013/2013-preview.mp3'),
    hit: new Audio('https://assets.mixkit.co/active_storage/sfx/2153/2153-preview.mp3'),
    levelUp: new Audio('https://assets.mixkit.co/active_storage/sfx/2018/2018-preview.mp3'),
    success: new Audio('https://assets.mixkit.co/active_storage/sfx/1435/1435-preview.mp3'),
    equip: new Audio('https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3')
};

const playSfx = (key) => {
    try {
        const audio = sounds[key];
        if (audio) {
            audio.currentTime = 0;
            audio.volume = 0.4;
            audio.play().catch(() => {});
        }
    } catch (e) {}
};

const getTodayString = () => new Date().toISOString().split('T')[0];

const calculateStats = (baseStats, equipment) => {
    let str = baseStats.str;
    let int = baseStats.int;
    if (equipment.weapon) { str += (equipment.weapon.bonusStr || 0); int += (equipment.weapon.bonusInt || 0); }
    if (equipment.armor) { str += (equipment.armor.bonusStr || 0); int += (equipment.armor.bonusInt || 0); }
    return { str, int };
};

const useGameStore = create(
  persist(
    (set, get) => ({
      floatingTexts: [],
      triggerFloat: (text, color = '#fff') => {
          const id = Date.now() + Math.random();
          set(state => ({ floatingTexts: [...state.floatingTexts, { id, text, color }] }));
          setTimeout(() => set(state => ({ floatingTexts: state.floatingTexts.filter(t => t.id !== id) })), 1000);
      },

      notification: { visible: false, message: '', type: 'info' },
      showNotification: (message, type = 'info') => {
          set({ notification: { visible: true, message, type } });
          setTimeout(() => set({ notification: { visible: false, message: '', type: 'info' } }), 3000);
      },

      hero: {
        introSeen: false, genderSelected: false, avatarUrl: '', userId: null,
        heroName: 'Герой', // НОВОЕ ПОЛЕ
        level: 1, currentXp: 0, neededXp: 100, gold: 0, hp: 100, maxHp: 100,
        baseStats: { str: 1, int: 1 }, stats: { str: 1, int: 1 },
        equipment: { weapon: null, armor: null }, inventory: [],
        skillPoints: 0, skills: { greed: 0, wisdom: 0, rage: 0 },
        lastVisitDate: getTodayString()
      },
      tasks: [], habits: [],
      boss: { level: 1, ...BOSSES[0], currentHp: BOSSES[0].baseHp, maxHp: BOSSES[0].baseHp },

      // --- ЗАГРУЗКА ИЗ ОБЛАКА ---
      loadFromCloud: async (user) => {
          if (!user) return;
          try {
              const { data, error } = await supabase.from('profiles').select('*').eq('id', user.id).single();
              if (error) throw error;
              if (data) {
                  set(state => ({
                      hero: {
                          ...state.hero, userId: user.id, introSeen: true, genderSelected: true,
                          heroName: data.hero_name || 'Герой', // Загружаем имя
                          avatarUrl: data.avatar_url, level: data.level, currentXp: data.xp, gold: data.gold, hp: data.hp, maxHp: data.max_hp,
                          baseStats: { str: data.str, int: data.int }, skillPoints: data.skill_points,
                          skills: { greed: data.skill_greed || 0, wisdom: data.skill_wisdom || 0, rage: data.skill_rage || 0 },
                          stats: calculateStats({ str: data.str, int: data.int }, state.hero.equipment)
                      }
                  }));
                  get().showNotification('Прогресс синхронизирован', 'success');
              }
          } catch (e) { console.error('Load error', e); }
      },

      // --- СОХРАНЕНИЕ В ОБЛАКО ---
      saveToCloud: async () => {
          const state = get();
          if (!state.hero.userId) return;
          const updates = {
              hero_name: state.hero.heroName, // Сохраняем имя
              level: state.hero.level, xp: state.hero.currentXp, gold: state.hero.gold,
              hp: state.hero.hp, max_hp: state.hero.maxHp, str: state.hero.baseStats.str, int: state.hero.baseStats.int,
              skill_points: state.hero.skillPoints, skill_greed: state.hero.skills.greed, skill_wisdom: state.hero.skills.wisdom, skill_rage: state.hero.skills.rage,
              last_visit_date: getTodayString(), avatar_url: state.hero.avatarUrl
          };
          await supabase.from('profiles').update(updates).eq('id', state.hero.userId);
      },

      // --- ИЗМЕНЕНИЕ ИМЕНИ ---
      setHeroName: (name) => {
          set(state => ({ hero: { ...state.hero, heroName: name } }));
          get().saveToCloud();
      },

      checkDailyReset: () => set((state) => {
          const today = getTodayString();
          if (today !== state.hero.lastVisitDate) return { hero: { ...state.hero, lastVisitDate: today } };
          return state;
      }),

      completeIntro: () => { playSfx('success'); set((state) => ({ hero: { ...state.hero, introSeen: true } })); },
      
      selectGender: (gender) => {
          playSfx('success');
          set((state) => ({ hero: { ...state.hero, avatarUrl: gender === 'boy' ? '/img/HeroBoy.png' : '/img/HeroGirl.png', genderSelected: true } }));
          get().saveToCloud();
      },

      upgradeSkill: (skillName) => {
          playSfx('coin');
          set((state) => {
            if (state.hero.skillPoints > 0 && state.hero.skills[skillName] < 5) {
                return { hero: { ...state.hero, skillPoints: state.hero.skillPoints - 1, skills: { ...state.hero.skills, [skillName]: state.hero.skills[skillName] + 1 } } };
            } return state;
          });
          get().saveToCloud();
      },

      attackBoss: () => set((state) => {
          let damage = 10 + (state.hero.stats.str * 2);
          const isCrit = Math.random() < state.hero.skills.rage * 0.1;
          if (isCrit) damage *= 2; 
          let newBossHp = state.boss.currentHp - damage;
          
          if (newBossHp <= 0) {
              playSfx('levelUp');
              const rewardGold = state.boss.goldReward; const rewardXp = state.boss.xpReward;
              get().showNotification(`ПОБЕДА!`, 'success');
              get().triggerFloat(`+${rewardGold} Золота`, '#ffd700');
              get().triggerFloat(`+${rewardXp} XP`, '#00d2d3');
              
              const heroAfterReward = { ...state.hero, gold: state.hero.gold + rewardGold, currentXp: state.hero.currentXp + rewardXp };
              let nextBossIndex = (state.boss.level) % BOSSES.length; 
              const nextBossTemplate = BOSSES[nextBossIndex]; 
              const scaleMult = 1 + (state.boss.level * 0.2);
              setTimeout(() => get().saveToCloud(), 500); 
              return { hero: heroAfterReward, boss: { level: state.boss.level + 1, name: nextBossTemplate.name, videoUrl: nextBossTemplate.videoUrl, xpReward: Math.floor(nextBossTemplate.xpReward * scaleMult), goldReward: Math.floor(nextBossTemplate.goldReward * scaleMult), maxHp: Math.floor(nextBossTemplate.baseHp * scaleMult), currentHp: Math.floor(nextBossTemplate.baseHp * scaleMult) } };
          }
          playSfx('hit'); 
          get().triggerFloat(`${damage}`, isCrit ? '#ff0055' : '#fff'); 
          return { boss: { ...state.boss, currentHp: newBossHp } };
      }),

      addTask: (title, diff) => set(s => ({ tasks: [...s.tasks, { id: Date.now(), title, difficulty: diff }] })),
      addHabit: (title, diff) => set(s => ({ habits: [...s.habits, { id: Date.now(), title, difficulty: diff, lastDoneDate: null }] })),
      
      completeTask: (id) => { 
          const state = get(); const task = state.tasks.find((t) => t.id === id); if (!task) return; 
          playSfx('coin'); get().applyRewards(task.difficulty); get().attackBoss(); 
          set((state) => ({ tasks: state.tasks.filter((t) => t.id !== id) })); 
      },
      
      toggleHabit: (id) => { 
          const state = get(); const habit = state.habits.find(h => h.id === id); const today = getTodayString(); 
          if (habit.lastDoneDate === today) return; 
          playSfx('coin'); get().applyRewards(habit.difficulty); get().attackBoss(); 
          set((state) => ({ habits: state.habits.map(h => h.id === id ? { ...h, lastDoneDate: today } : h) })); 
      },

      removeTask: (id) => { get().applyDamage(20); set(s => ({ tasks: s.tasks.filter(t => t.id !== id) })); },

      applyRewards: (difficulty) => set((state) => {
        let baseXp = 10; let baseGold = 5; if (difficulty === 'hard') { baseXp = 50; baseGold = 25; } if (difficulty === 'medium') { baseXp = 25; baseGold = 15; }
        const intMult = (1 + (state.hero.stats.int * 0.1)) * (1 + (state.hero.skills.wisdom * 0.1));
        const strMult = (1 + (state.hero.stats.str * 0.1)) * (1 + (state.hero.skills.greed * 0.1));
        let newXp = state.hero.currentXp + Math.floor(baseXp * intMult);
        let newGold = state.hero.gold + Math.floor(baseGold * strMult);
        
        get().triggerFloat(`+${Math.floor(baseXp * intMult)} XP`, '#00d2d3');
        get().triggerFloat(`+${Math.floor(baseGold * strMult)} Gold`, '#ffd700');

        let newLevel = state.hero.level; let newNeededXp = state.hero.neededXp; let newBaseStats = { ...state.hero.baseStats }; let newSkillPoints = state.hero.skillPoints;
        if (newXp >= newNeededXp) { 
            playSfx('levelUp'); newLevel++; newXp -= newNeededXp; newNeededXp = Math.floor(newNeededXp * 1.5); newBaseStats.str += 1; newBaseStats.int += 1; newSkillPoints += 1; 
            get().showNotification(`НОВЫЙ УРОВЕНЬ: ${newLevel}!`, 'success'); 
        }
        setTimeout(() => get().saveToCloud(), 1000);
        return { hero: { ...state.hero, level: newLevel, skillPoints: newSkillPoints, currentXp: newXp, neededXp: newNeededXp, baseStats: newBaseStats, stats: calculateStats(newBaseStats, state.hero.equipment), gold: newGold } };
      }),

      applyDamage: (amount) => set(state => { 
          playSfx('hit'); get().triggerFloat(`-${amount} HP`, '#ff4757');
          let newHp = Math.max(0, state.hero.hp - amount); 
          if (newHp === 0) { get().showNotification("ВЫ ПОГИБЛИ!", 'error'); newHp = 100; } 
          get().saveToCloud(); return { hero: { ...state.hero, hp: newHp } }; 
      }),

      buyItem: (item) => {
          const state = get();
          const alreadyHas = state.hero.inventory.find(i => i.id === item.id); 
          if (alreadyHas && item.type !== 'potion' && item.type !== 'food') { get().showNotification("Уже есть!", 'error'); return; } 
          if (state.hero.gold < item.price) { get().showNotification("Не хватает золота!", 'error'); return; } 
          playSfx('coin'); 
          set(s => ({ hero: { ...s.hero, gold: s.hero.gold - item.price, inventory: [...s.hero.inventory, item] } }));
          get().saveToCloud(); 
      },

      useItem: (index) => set((state) => { playSfx('equip'); const item = state.hero.inventory[index]; let heal = item.type === 'potion' ? 50 : (item.type === 'food' ? 15 : 0); if (heal > 0) { const newHp = Math.min(state.hero.hp + heal, state.hero.maxHp); const newInv = [...state.hero.inventory]; newInv.splice(index, 1); get().saveToCloud(); get().triggerFloat(`+${heal} HP`, '#ff4757'); return { hero: { ...state.hero, hp: newHp, inventory: newInv } }; } return state; }),
      equipItem: (index) => set((state) => { playSfx('equip'); const item = state.hero.inventory[index]; const slot = item.type; if (!['weapon', 'armor'].includes(slot)) return state; const newEquipment = { ...state.hero.equipment }; const newInventory = [...state.hero.inventory]; if (newEquipment[slot]) newInventory.push(newEquipment[slot]); newEquipment[slot] = item; newInventory.splice(index, 1); get().saveToCloud(); return { hero: { ...state.hero, inventory: newInventory, equipment: newEquipment, stats: calculateStats(state.hero.baseStats, newEquipment) } }; }),
      unequipItem: (slot) => set((state) => { if (!state.hero.equipment[slot]) return state; const item = state.hero.equipment[slot]; const newEquipment = { ...state.hero.equipment }; newEquipment[slot] = null; get().saveToCloud(); return { hero: { ...state.hero, equipment: newEquipment, inventory: [...state.hero.inventory, item], stats: calculateStats(state.hero.baseStats, newEquipment) } }; }),
    }),
    { name: 'quest-life-client-storage' }
  )
);
export default useGameStore;