import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";

export type GameMode = "exploration" | "combat" | "menu";

interface GameState {
  mode: GameMode;
  heroLevel: number;
  heroExperience: number;
  gold: number;
  
  // Hero stats
  heroStats: {
    health: number;
    maxHealth: number;
    attack: number;
    defense: number;
    speed: number;
  };
  
  // Combat state
  enemies: Array<{
    id: string;
    health: number;
    maxHealth: number;
    position: [number, number, number];
    isDead: boolean;
  }>;
  
  // UI state
  activePanel: string | null;
  
  // Actions
  setMode: (mode: GameMode) => void;
  setActivePanel: (panel: string | null) => void;
  addExperience: (amount: number) => void;
  addGold: (amount: number) => void;
  levelUp: () => void;
  startCombat: (enemies: Array<{ id: string; health: number; maxHealth: number; position: [number, number, number] }>) => void;
  endCombat: () => void;
  damageEnemy: (enemyId: string, damage: number) => void;
}

export const useGameState = create<GameState>()(
  subscribeWithSelector((set, get) => ({
    mode: "exploration",
    heroLevel: 1,
    heroExperience: 0,
    gold: 0,
    
    heroStats: {
      health: 100,
      maxHealth: 100,
      attack: 10,
      defense: 5,
      speed: 5,
    },
    
    enemies: [],
    
    activePanel: null,
    
    setMode: (mode) => {
      console.log(`Game mode changed to: ${mode}`);
      set({ mode });
    },
    
    setActivePanel: (panel) => {
      console.log(`Active panel changed to: ${panel}`);
      set({ activePanel: panel });
    },
    
    addExperience: (amount) => {
      set((state) => {
        const newExp = state.heroExperience + amount;
        const expNeeded = state.heroLevel * 100; // Simple exp formula
        
        if (newExp >= expNeeded) {
          // Level up
          return {
            heroExperience: newExp - expNeeded,
            heroLevel: state.heroLevel + 1,
            heroStats: {
              ...state.heroStats,
              maxHealth: state.heroStats.maxHealth + 20,
              health: state.heroStats.maxHealth + 20,
              attack: state.heroStats.attack + 2,
              defense: state.heroStats.defense + 1,
            }
          };
        }
        
        return { heroExperience: newExp };
      });
    },
    
    addGold: (amount) => {
      set((state) => ({
        gold: state.gold + amount
      }));
    },
    
    levelUp: () => {
      set((state) => ({
        heroLevel: state.heroLevel + 1,
        heroStats: {
          ...state.heroStats,
          maxHealth: state.heroStats.maxHealth + 20,
          health: state.heroStats.maxHealth + 20,
          attack: state.heroStats.attack + 2,
          defense: state.heroStats.defense + 1,
        }
      }));
    },
    
    startCombat: (enemies) => {
      console.log("Combat started with enemies:", enemies);
      set({
        mode: "combat",
        enemies: enemies.map(enemy => ({ ...enemy, isDead: false }))
      });
    },
    
    endCombat: () => {
      console.log("Combat ended");
      set({
        mode: "exploration",
        enemies: []
      });
    },
    
    damageEnemy: (enemyId, damage) => {
      set((state) => ({
        enemies: state.enemies.map(enemy => {
          if (enemy.id === enemyId && !enemy.isDead) {
            const newHealth = Math.max(0, enemy.health - damage);
            return {
              ...enemy,
              health: newHealth,
              isDead: newHealth <= 0
            };
          }
          return enemy;
        })
      }));
    }
  }))
);
