import { X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface InventoryPanelProps {
  onClose: () => void;
}

export function InventoryPanel({ onClose }: InventoryPanelProps) {
  const gearSlots = [
    { name: "Helm", position: "top", icon: "⛑️" },
    { name: "Chest", position: "center-left", icon: "🛡️" },
    { name: "Gloves", position: "center-right", icon: "🧤" },
    { name: "Weapon", position: "left", icon: "⚔️" },
    { name: "Ring", position: "right", icon: "💍" },
    { name: "Boots", position: "bottom", icon: "👢" },
  ];

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 pointer-events-auto">
      <div className="bg-gray-900 border-2 border-gray-600 rounded-lg p-6 w-96 max-h-[80vh] overflow-y-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-white">Inventory & Equipment</h2>
          <Button variant="ghost" size="sm" onClick={onClose} className="text-white hover:text-red-400">
            <X size={20} />
          </Button>
        </div>

        {/* Equipment Layout */}
        <div className="relative">
          {/* Character Model Center */}
          <div className="flex justify-center mb-6">
            <div className="w-20 h-32 bg-blue-500/20 border-2 border-blue-400 rounded-lg flex items-center justify-center">
              <div className="text-white text-sm">Hero</div>
            </div>
          </div>

          {/* Equipment Slots */}
          <div className="grid grid-cols-3 gap-4 items-center">
            {/* Top Row - Helm */}
            <div></div>
            <div className="bg-gray-800 border-2 border-gray-600 rounded-lg p-4 h-16 flex flex-col items-center justify-center relative">
              <div className="absolute top-1 left-1 text-xs text-gray-400">Helm</div>
              <div className="text-2xl opacity-50">⛑️</div>
            </div>
            <div></div>

            {/* Middle Row - Weapon, Character, Ring */}
            <div className="bg-gray-800 border-2 border-gray-600 rounded-lg p-4 h-16 flex flex-col items-center justify-center relative">
              <div className="absolute top-1 left-1 text-xs text-gray-400">Weapon</div>
              <div className="text-2xl opacity-50">⚔️</div>
            </div>
            <div className="flex flex-col gap-2">
              {/* Chest */}
              <div className="bg-gray-800 border-2 border-gray-600 rounded-lg p-2 h-12 flex flex-col items-center justify-center relative">
                <div className="absolute top-0 left-1 text-xs text-gray-400">Chest</div>
                <div className="text-lg opacity-50">🛡️</div>
              </div>
              {/* Gloves */}
              <div className="bg-gray-800 border-2 border-gray-600 rounded-lg p-2 h-12 flex flex-col items-center justify-center relative">
                <div className="absolute top-0 left-1 text-xs text-gray-400">Gloves</div>
                <div className="text-lg opacity-50">🧤</div>
              </div>
            </div>
            <div className="bg-gray-800 border-2 border-gray-600 rounded-lg p-4 h-16 flex flex-col items-center justify-center relative">
              <div className="absolute top-1 left-1 text-xs text-gray-400">Ring</div>
              <div className="text-2xl opacity-50">💍</div>
            </div>

            {/* Bottom Row - Boots */}
            <div></div>
            <div className="bg-gray-800 border-2 border-gray-600 rounded-lg p-4 h-16 flex flex-col items-center justify-center relative">
              <div className="absolute top-1 left-1 text-xs text-gray-400">Boots</div>
              <div className="text-2xl opacity-50">👢</div>
            </div>
            <div></div>
          </div>

          {/* Instructions */}
          <div className="mt-4 text-center text-gray-400 text-sm">
            Equipment slots are empty. Find gear on your adventure!
          </div>
        </div>
      </div>
    </div>
  );
}