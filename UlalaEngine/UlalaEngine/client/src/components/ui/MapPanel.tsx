import { X, MapPin, Target, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

interface MapPanelProps {
  onClose: () => void;
}

export function MapPanel({ onClose }: MapPanelProps) {
  const mapAreas = [
    { name: "Grasslands", current: true, level: "1-5", completed: true },
    { name: "Dark Forest", current: false, level: "6-10", completed: false },
    { name: "Mountain Pass", current: false, level: "11-15", completed: false },
    { name: "Desert Ruins", current: false, level: "16-20", completed: false },
    { name: "Ice Caverns", current: false, level: "21-25", completed: false },
    { name: "Dragon's Lair", current: false, level: "25+", completed: false },
  ];

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 pointer-events-auto">
      <div className="bg-gray-900 border-2 border-gray-600 rounded-lg p-6 w-96 max-h-[80vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-white">World Map</h2>
          <Button variant="ghost" size="sm" onClick={onClose} className="text-white hover:text-red-400">
            <X size={20} />
          </Button>
        </div>

        <div className="space-y-3">
          {mapAreas.map((area, index) => (
            <div 
              key={index}
              className={`p-3 rounded-lg border-2 flex items-center justify-between ${
                area.current 
                  ? 'bg-blue-900/50 border-blue-500' 
                  : area.completed
                  ? 'bg-green-900/30 border-green-600'
                  : 'bg-gray-800 border-gray-600'
              }`}
            >
              <div className="flex items-center gap-3">
                {area.current ? (
                  <Target className="text-blue-400" size={20} />
                ) : area.completed ? (
                  <Star className="text-green-400" size={20} />
                ) : (
                  <MapPin className="text-gray-400" size={20} />
                )}
                <div>
                  <div className={`font-semibold ${
                    area.current ? 'text-blue-300' : area.completed ? 'text-green-300' : 'text-gray-300'
                  }`}>
                    {area.name}
                  </div>
                  <div className="text-sm text-gray-400">Level {area.level}</div>
                </div>
              </div>
              {area.current && (
                <div className="text-xs bg-blue-600 px-2 py-1 rounded text-white">
                  Current
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-4 text-center text-gray-400 text-sm">
          Complete areas to unlock new regions
        </div>
      </div>
    </div>
  );
}