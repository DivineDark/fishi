import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";
import { Camera } from "./Camera";
import { Ground } from "./Ground";
import { HeroCharacter } from "./HeroCharacter";
import { BackgroundElements } from "./BackgroundElements";
import { IdleProgression } from "./IdleProgression";
import { CombatSpawner } from "./CombatSpawner";

export function GameScene() {
  const sceneRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    // Basic scene update logic can go here
    // For now, just ensure the scene is properly rendered
  });

  return (
    <group ref={sceneRef}>
      {/* Lighting */}
      <ambientLight intensity={0.4} />
      <directionalLight
        position={[10, 20, 10]}
        intensity={0.8}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-far={50}
        shadow-camera-left={-20}
        shadow-camera-right={20}
        shadow-camera-top={20}
        shadow-camera-bottom={-20}
      />
      
      {/* Game Objects */}
      <Ground />
      <BackgroundElements />
      <HeroCharacter />
      <Camera />
      <CombatSpawner />
      
      {/* Game Systems */}
      <IdleProgression />
    </group>
  );
}
