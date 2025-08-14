import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useGameState } from "@/lib/stores/useGameState";

interface StatsPanelProps {
  onClose: () => void;
}

export function StatsPanel({ onClose }: StatsPanelProps) {
  const { heroLevel, heroExperience, gold, heroStats } = useGameState();
  const expForNext = heroLevel * 100;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 pointer-events-auto">
      <div className="bg-gray-900 border-2 border-gray-600 rounded-lg p-6 w-96 max-h-[80vh] overflow-y-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-white">Character Stats</h2>
          <Button variant="ghost" size="sm" onClick={onClose} className="text-white hover:text-red-400">
            <X size={20} />
          </Button>
        </div>

        {/* Character Portrait */}
        <div className="flex items-center mb-6">
          <div className="w-16 h-16 bg-blue-500 rounded-lg flex items-center justify-center mr-4">
            <div className="text-white font-bold text-lg">Hero</div>
          </div>
          <div>
            <h3 className="text-white font-semibold">Level {heroLevel} Adventurer</h3>
            <div className="text-sm text-gray-400">
              EXP: {heroExperience} / {expForNext}
            </div>
            <div className="w-32 h-2 bg-gray-600 rounded mt-1">
              <div 
                className="h-full bg-blue-400 rounded" 
                style={{ width: `${(heroExperience / expForNext) * 100}%` }}
              />
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-gray-800 p-3 rounded">
            <div className="text-red-400 text-sm font-semibold">Health</div>
            <div className="text-white text-lg">{heroStats.health} / {heroStats.maxHealth}</div>
          </div>
          <div className="bg-gray-800 p-3 rounded">
            <div className="text-orange-400 text-sm font-semibold">Attack</div>
            <div className="text-white text-lg">{heroStats.attack}</div>
          </div>
          <div className="bg-gray-800 p-3 rounded">
            <div className="text-blue-400 text-sm font-semibold">Defense</div>
            <div className="text-white text-lg">{heroStats.defense}</div>
          </div>
          <div className="bg-gray-800 p-3 rounded">
            <div className="text-green-400 text-sm font-semibold">Speed</div>
            <div className="text-white text-lg">{heroStats.speed}</div>
          </div>
        </div>

        {/* Gold */}
        <div className="mt-4 bg-yellow-900/30 p-3 rounded border border-yellow-600">
          <div className="text-yellow-400 text-sm font-semibold">Gold</div>
          <div className="text-white text-xl font-bold">{gold}</div>
        </div>
      </div>
    </div>
  );
}