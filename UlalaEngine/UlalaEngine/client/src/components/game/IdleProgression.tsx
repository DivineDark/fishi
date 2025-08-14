import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import { useGameState } from "@/lib/stores/useGameState";

export function IdleProgression() {
  const progressTimer = useRef(0);
  const { mode, addExperience, addGold } = useGameState();
  
  useFrame((state, delta) => {
    // Only generate idle progression during exploration, pause during combat
    if (mode !== "exploration") return;
    
    progressTimer.current += delta;
    
    // Generate experience and gold every 2 seconds
    if (progressTimer.current >= 2) {
      const expGained = Math.floor(Math.random() * 10) + 5; // 5-15 exp
      const goldGained = Math.floor(Math.random() * 5) + 1; // 1-6 gold
      
      addExperience(expGained);
      addGold(goldGained);
      
      console.log(`Idle progress: +${expGained} EXP, +${goldGained} Gold`);
      progressTimer.current = 0;
    }
  });
  
  return null; // This component doesn't render anything visual
}