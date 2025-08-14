import { Settings, TrendingUp, Package, Zap, Coins } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useGameState } from "@/lib/stores/useGameState";
import { StatsPanel } from "./StatsPanel";
import { InventoryPanel } from "./InventoryPanel";
import { SkillsPanel } from "./SkillsPanel";

export function BottomNavBar() {
  const { heroLevel, heroExperience, gold, heroStats, setActivePanel, activePanel } = useGameState();

  const handleStatsClick = () => {
    console.log("Stats panel clicked");
    setActivePanel(activePanel === "stats" ? null : "stats");
  };



  const handleInventoryClick = () => {
    console.log("Inventory panel clicked");
    setActivePanel(activePanel === "inventory" ? null : "inventory");
  };

  const handleSkillsClick = () => {
    console.log("Skills panel clicked");
    setActivePanel(activePanel === "skills" ? null : "skills");
  };

  return (
    <div className="bg-black/90 backdrop-blur-sm border-t border-gray-600">
      {/* Progress Stats Bar */}
      <div className="px-4 py-2 border-b border-gray-700">
        <div className="flex justify-between items-center text-white text-sm">
          <div className="flex items-center gap-4">
            <span className="font-bold">Level {heroLevel}</span>
            <div className="flex items-center gap-1">
              <Coins size={16} className="text-yellow-400" />
              <span>{gold}</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs">HP:</span>
            <div className="w-16 h-2 bg-gray-600 rounded">
              <div 
                className="h-full bg-green-400 rounded" 
                style={{ width: `${(heroStats.health / heroStats.maxHealth) * 100}%` }}
              />
            </div>
            <span className="text-xs">{heroStats.health}/{heroStats.maxHealth}</span>
          </div>
        </div>
      </div>
      
      {/* Navigation Buttons */}
      <div className="flex justify-center items-center gap-2 p-3">
        <Button
          variant="ghost"
          size="lg"
          onClick={handleStatsClick}
          className={`flex flex-col items-center gap-1 text-white hover:text-blue-400 hover:bg-white/10 w-16 h-16 ${
            activePanel === "stats" ? "bg-white/20" : ""
          }`}
        >
          <TrendingUp size={24} />
          <span className="text-xs">Stats</span>
        </Button>
        
        <Button
          variant="ghost"
          size="lg"
          onClick={handleInventoryClick}
          className={`flex flex-col items-center gap-1 text-white hover:text-yellow-400 hover:bg-white/10 w-16 h-16 ${
            activePanel === "inventory" ? "bg-white/20" : ""
          }`}
        >
          <Package size={24} />
          <span className="text-xs">Inventory</span>
        </Button>
        
        <Button
          variant="ghost"
          size="lg"
          onClick={handleSkillsClick}
          className={`flex flex-col items-center gap-1 text-white hover:text-purple-400 hover:bg-white/10 w-16 h-16 ${
            activePanel === "skills" ? "bg-white/20" : ""
          }`}
        >
          <Zap size={24} />
          <span className="text-xs">Skills</span>
        </Button>
      </div>

      {/* Render Panels */}
      {activePanel === "stats" && <StatsPanel onClose={() => setActivePanel(null)} />}
      {activePanel === "inventory" && <InventoryPanel onClose={() => setActivePanel(null)} />}
      {activePanel === "skills" && <SkillsPanel onClose={() => setActivePanel(null)} />}
    </div>
  );
}
