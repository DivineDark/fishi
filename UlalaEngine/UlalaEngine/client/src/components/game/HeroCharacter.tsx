import { useFrame } from "@react-three/fiber";
import { useRef, useState } from "react";
import * as THREE from "three";
import { useGameState } from "@/lib/stores/useGameState";

export function HeroCharacter() {
  const { mode } = useGameState();
  const groupRef = useRef<THREE.Group>(null);
  const leftArmRef = useRef<THREE.Mesh>(null);
  const rightArmRef = useRef<THREE.Mesh>(null);
  const leftLegRef = useRef<THREE.Mesh>(null);
  const rightLegRef = useRef<THREE.Mesh>(null);
  
  const [position, setPosition] = useState<THREE.Vector3>(new THREE.Vector3(0, 1, 0));
  const animationTime = useRef(0);
  
  useFrame((state, delta) => {
    if (!groupRef.current) return;
    
    // Only move during exploration mode, stop during combat
    if (mode === "exploration") {
      // Automatic forward movement for idle gameplay
      const autoMoveSpeed = 2; // units per second
      position.z -= autoMoveSpeed * delta;
    }
    
    // Running animation
    animationTime.current += delta * 8; // Speed of animation
    
    // Bobbing motion while running
    const bobHeight = Math.sin(animationTime.current * 2) * 0.05;
    
    // Arm swing animation (opposite to legs)
    const armSwing = Math.sin(animationTime.current) * 0.5;
    if (leftArmRef.current && rightArmRef.current) {
      leftArmRef.current.rotation.x = armSwing;
      rightArmRef.current.rotation.x = -armSwing;
    }
    
    // Leg swing animation
    const legSwing = Math.sin(animationTime.current) * 0.6;
    if (leftLegRef.current && rightLegRef.current) {
      leftLegRef.current.rotation.x = -legSwing;
      rightLegRef.current.rotation.x = legSwing;
    }
    
    // Apply position with bobbing
    groupRef.current.position.set(position.x, position.y + bobHeight, position.z);
    setPosition(position.clone());
  });

  return (
    <group ref={groupRef} name="HeroRoot" position={[0, 0, 0]}>
      {/* Head */}
      <mesh position={[0, 0.8, 0]} castShadow>
        <sphereGeometry args={[0.15]} />
        <meshLambertMaterial color="#FFB366" />
      </mesh>
      
      {/* Body */}
      <mesh position={[0, 0.2, 0]} castShadow>
        <cylinderGeometry args={[0.08, 0.12, 0.8]} />
        <meshLambertMaterial color="#4A90E2" />
      </mesh>
      
      {/* Left Arm */}
      <mesh 
        ref={leftArmRef}
        position={[-0.2, 0.4, 0]} 
        castShadow
      >
        <cylinderGeometry args={[0.03, 0.03, 0.6]} />
        <meshLambertMaterial color="#FFB366" />
      </mesh>
      
      {/* Right Arm */}
      <mesh 
        ref={rightArmRef}
        position={[0.2, 0.4, 0]} 
        castShadow
      >
        <cylinderGeometry args={[0.03, 0.03, 0.6]} />
        <meshLambertMaterial color="#FFB366" />
      </mesh>
      
      {/* Left Leg */}
      <mesh 
        ref={leftLegRef}
        position={[-0.08, -0.5, 0]} 
        castShadow
      >
        <cylinderGeometry args={[0.04, 0.04, 0.7]} />
        <meshLambertMaterial color="#2C3E50" />
      </mesh>
      
      {/* Right Leg */}
      <mesh 
        ref={rightLegRef}
        position={[0.08, -0.5, 0]} 
        castShadow
      >
        <cylinderGeometry args={[0.04, 0.04, 0.7]} />
        <meshLambertMaterial color="#2C3E50" />
      </mesh>
    </group>
  );
}
