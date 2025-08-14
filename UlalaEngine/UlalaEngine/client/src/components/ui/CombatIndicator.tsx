import { useGameState } from "@/lib/stores/useGameState";
import { Swords } from "lucide-react";

export function CombatIndicator() {
  const { mode, enemies } = useGameState();

  if (mode !== "combat") return null;

  const aliveEnemies = enemies.filter(enemy => !enemy.isDead).length;

  return (
    <div className="fixed top-20 left-1/2 transform -translate-x-1/2 z-40 pointer-events-none">
      <div className="bg-red-900/90 border-2 border-red-500 rounded-lg p-4 text-white">
        <div className="flex items-center gap-3">
          <Swords className="text-red-400 animate-pulse" size={24} />
          <div>
            <div className="font-bold text-lg">COMBAT!</div>
            <div className="text-sm text-red-300">
              Enemies remaining: {aliveEnemies}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}