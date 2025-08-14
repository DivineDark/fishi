import { X, Zap, Shield, Sword, Heart, Wind, Flame, Snowflake, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

interface SkillsPanelProps {
  onClose: () => void;
}

export function SkillsPanel({ onClose }: SkillsPanelProps) {
  const skills = [
    { name: "Attack Boost", icon: Sword, level: 3, maxLevel: 10, color: "text-red-400" },
    { name: "Defense Up", icon: Shield, level: 2, maxLevel: 10, color: "text-blue-400" },
    { name: "Health Regen", icon: Heart, level: 1, maxLevel: 10, color: "text-green-400" },
    { name: "Speed Run", icon: Wind, level: 4, maxLevel: 10, color: "text-cyan-400" },
    { name: "Fire Strike", icon: Flame, level: 0, maxLevel: 10, color: "text-orange-400" },
    { name: "Ice Shield", icon: Snowflake, level: 0, maxLevel: 10, color: "text-blue-300" },
    { name: "Lightning", icon: Zap, level: 1, maxLevel: 10, color: "text-yellow-400" },
    { name: "Magic Power", icon: Sparkles, level: 0, maxLevel: 10, color: "text-purple-400" },
  ];

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 pointer-events-auto">
      <div className="bg-gray-900 border-2 border-gray-600 rounded-lg p-6 w-[500px] max-h-[80vh] overflow-y-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-white">Skills & Abilities</h2>
          <Button variant="ghost" size="sm" onClick={onClose} className="text-white hover:text-red-400">
            <X size={20} />
          </Button>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-2 gap-3">
          {skills.map((skill, index) => {
            const IconComponent = skill.icon;
            const isUnlocked = skill.level > 0;
            
            return (
              <div 
                key={index}
                className={`bg-gray-800 border-2 rounded-lg p-4 transition-all hover:border-gray-500 ${
                  isUnlocked ? 'border-gray-600' : 'border-gray-700 opacity-60'
                }`}
              >
                <div className="flex items-center gap-2 mb-2">
                  <IconComponent size={20} className={isUnlocked ? skill.color : 'text-gray-500'} />
                  <span className={`font-semibold text-sm ${isUnlocked ? 'text-white' : 'text-gray-400'}`}>
                    {skill.name}
                  </span>
                </div>
                
                {/* Level Progress */}
                <div className="mb-2">
                  <div className="flex justify-between text-xs text-gray-400 mb-1">
                    <span>Level {skill.level}</span>
                    <span>{skill.level}/{skill.maxLevel}</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full transition-all ${
                        isUnlocked ? 'bg-gradient-to-r from-blue-500 to-purple-500' : 'bg-gray-600'
                      }`}
                      style={{ width: `${(skill.level / skill.maxLevel) * 100}%` }}
                    />
                  </div>
                </div>

                {/* Upgrade Button */}
                <Button 
                  size="sm" 
                  className={`w-full text-xs ${
                    isUnlocked 
                      ? 'bg-blue-600 hover:bg-blue-700 text-white' 
                      : 'bg-gray-700 hover:bg-gray-600 text-gray-300'
                  }`}
                  onClick={() => console.log(`Upgrade ${skill.name}`)}
                >
                  {isUnlocked ? 'Upgrade' : 'Unlock'}
                </Button>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="mt-4 text-center text-gray-400 text-sm">
          Gain skill points by leveling up to unlock and upgrade abilities
        </div>
      </div>
    </div>
  );
}