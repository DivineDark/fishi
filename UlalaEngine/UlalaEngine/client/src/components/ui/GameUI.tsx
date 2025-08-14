import { BottomNavBar } from "./BottomNavBar";
import { SideNavBar } from "./SideNavBar";
import { CombatIndicator } from "./CombatIndicator";

export function GameUI() {
  return (
    <div className="absolute inset-0 pointer-events-none">
      {/* Bottom Navigation Bar */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-auto z-30">
        <BottomNavBar />
      </div>
      
      {/* Side Navigation Bar - positioned to not overlap bottom bar */}
      <div className="absolute left-0 top-0 pointer-events-auto z-20" style={{ bottom: '140px' }}>
        <SideNavBar />
      </div>
      
      {/* Combat Indicator */}
      <CombatIndicator />
    </div>
  );
}
