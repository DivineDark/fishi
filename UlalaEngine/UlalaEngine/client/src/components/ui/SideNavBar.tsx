import { Map, Users, Crown, Sword } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useGameState } from "@/lib/stores/useGameState";
import { MapPanel } from "./MapPanel";

export function SideNavBar() {
  const { setActivePanel, activePanel } = useGameState();

  const handleMapClick = () => {
    console.log("Map clicked");
    setActivePanel(activePanel === "map" ? null : "map");
  };

  const handleGuildClick = () => {
    console.log("Guild clicked");
    setActivePanel(activePanel === "guild" ? null : "guild");
  };

  const handleLeaderboardClick = () => {
    console.log("Leaderboard clicked");
    setActivePanel(activePanel === "leaderboard" ? null : "leaderboard");
  };

  const handleQuestsClick = () => {
    console.log("Quests clicked");
    setActivePanel(activePanel === "quests" ? null : "quests");
  };

  return (
    <div className="bg-black/80 backdrop-blur-sm border-r border-gray-600 h-full">
      <div className="flex flex-col items-center gap-2 p-3">
        <Button
          variant="ghost"
          size="lg"
          onClick={handleMapClick}
          className={`flex flex-col items-center gap-1 text-white hover:text-blue-400 hover:bg-white/10 w-16 h-16 ${
            activePanel === "map" ? "bg-white/20" : ""
          }`}
        >
          <Map size={24} />
          <span className="text-xs">Map</span>
        </Button>
        
        <Button
          variant="ghost"
          size="lg"
          onClick={handleGuildClick}
          className={`flex flex-col items-center gap-1 text-white hover:text-green-400 hover:bg-white/10 w-16 h-16 ${
            activePanel === "guild" ? "bg-white/20" : ""
          }`}
        >
          <Users size={24} />
          <span className="text-xs">Guild</span>
        </Button>
        
        <Button
          variant="ghost"
          size="lg"
          onClick={handleLeaderboardClick}
          className={`flex flex-col items-center gap-1 text-white hover:text-yellow-400 hover:bg-white/10 w-16 h-16 ${
            activePanel === "leaderboard" ? "bg-white/20" : ""
          }`}
        >
          <Crown size={24} />
          <span className="text-xs">Rankings</span>
        </Button>
        
        <Button
          variant="ghost"
          size="lg"
          onClick={handleQuestsClick}
          className={`flex flex-col items-center gap-1 text-white hover:text-purple-400 hover:bg-white/10 w-16 h-16 ${
            activePanel === "quests" ? "bg-white/20" : ""
          }`}
        >
          <Sword size={24} />
          <span className="text-xs">Quests</span>
        </Button>
      </div>

      {/* Render Map Panel */}
      {activePanel === "map" && <MapPanel onClose={() => setActivePanel(null)} />}
    </div>
  );
}
