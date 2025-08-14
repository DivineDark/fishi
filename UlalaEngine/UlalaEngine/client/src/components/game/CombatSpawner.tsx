import { useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { useGameState } from "@/lib/stores/useGameState";
import { EnemyCharacter } from "./EnemyCharacter";

export function CombatSpawner() {
  const { mode, enemies, startCombat, endCombat, damageEnemy, heroStats, addExperience, addGold } = useGameState();
  const lastSpawnTime = useRef(0);
  const combatTimer = useRef(0);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    
    // Spawn enemies every 10-15 seconds when in exploration mode
    if (mode === "exploration" && time - lastSpawnTime.current > 12) {
      spawnEnemies();
      lastSpawnTime.current = time;
    }
    
    // Handle combat progression
    if (mode === "combat") {
      combatTimer.current += 0.016; // rough frame time
      
      // Auto-attack every 1.5 seconds
      if (combatTimer.current > 1.5) {
        attackEnemies();
        combatTimer.current = 0;
      }
      
      // Check if all enemies are dead
      const allDead = enemies.every(enemy => enemy.isDead);
      if (allDead && enemies.length > 0) {
        setTimeout(() => {
          const expGain = enemies.length * 25;
          const goldGain = enemies.length * 8;
          addExperience(expGain);
          addGold(goldGain);
          console.log(`Combat won! +${expGain} EXP, +${goldGain} Gold`);
          endCombat();
        }, 1000); // Small delay to show victory
      }
    }
  });

  const spawnEnemies = () => {
    const enemyCount = 6;
    const newEnemies = [];
    
    for (let i = 0; i < enemyCount; i++) {
      const angle = (i / enemyCount) * Math.PI * 2;
      const radius = 8;
      const x = Math.cos(angle) * radius;
      const z = Math.sin(angle) * radius;
      
      newEnemies.push({
        id: `enemy_${Date.now()}_${i}`,
        health: 60,
        maxHealth: 60,
        position: [x, 0, z] as [number, number, number]
      });
    }
    
    startCombat(newEnemies);
  };

  const attackEnemies = () => {
    // Find first alive enemy
    const aliveEnemy = enemies.find(enemy => !enemy.isDead);
    if (aliveEnemy) {
      const damage = Math.floor(heroStats.attack + Math.random() * 10);
      damageEnemy(aliveEnemy.id, damage);
      console.log(`Hero attacks ${aliveEnemy.id} for ${damage} damage!`);
    }
  };

  return (
    <>
      {/* Render enemies during combat */}
      {mode === "combat" && enemies.map((enemy) => (
        <EnemyCharacter
          key={enemy.id}
          position={enemy.position}
          enemyId={enemy.id}
          health={enemy.health}
          maxHealth={enemy.maxHealth}
          isDead={enemy.isDead}
        />
      ))}
    </>
  );
}