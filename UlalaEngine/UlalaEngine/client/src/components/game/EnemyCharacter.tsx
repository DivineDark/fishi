import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface EnemyCharacterProps {
  position: [number, number, number];
  enemyId: string;
  health: number;
  maxHealth: number;
  isDead: boolean;
}

export function EnemyCharacter({ position, enemyId, health, maxHealth, isDead }: EnemyCharacterProps) {
  const groupRef = useRef<THREE.Group>(null);
  const leftArmRef = useRef<THREE.Mesh>(null);
  const rightArmRef = useRef<THREE.Mesh>(null);
  const leftLegRef = useRef<THREE.Mesh>(null);
  const rightLegRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!groupRef.current || isDead) return;

    const time = state.clock.getElapsedTime();
    
    // Simple idle animation
    if (leftArmRef.current && rightArmRef.current && leftLegRef.current && rightLegRef.current) {
      leftArmRef.current.rotation.x = Math.sin(time * 2) * 0.2;
      rightArmRef.current.rotation.x = Math.sin(time * 2 + Math.PI) * 0.2;
      leftLegRef.current.rotation.x = Math.sin(time * 2 + Math.PI) * 0.1;
      rightLegRef.current.rotation.x = Math.sin(time * 2) * 0.1;
    }
    
    // If dead, fall over
    if (isDead) {
      groupRef.current.rotation.z = Math.PI / 2;
    }
  });

  return (
    <group ref={groupRef} position={position}>
      {/* Health bar */}
      {!isDead && (
        <group position={[0, 3.5, 0]}>
          <mesh position={[0, 0, 0.1]}>
            <planeGeometry args={[2, 0.3]} />
            <meshBasicMaterial color="darkred" />
          </mesh>
          <mesh position={[0, 0, 0.11]}>
            <planeGeometry args={[2 * (health / maxHealth), 0.25]} />
            <meshBasicMaterial color="red" />
          </mesh>
        </group>
      )}
      
      {/* Head */}
      <mesh position={[0, 2.5, 0]}>
        <sphereGeometry args={[0.4, 8, 8]} />
        <meshStandardMaterial color={isDead ? "#444444" : "#8B4513"} />
      </mesh>
      
      {/* Body */}
      <mesh position={[0, 1.5, 0]}>
        <boxGeometry args={[0.6, 1.5, 0.3]} />
        <meshStandardMaterial color={isDead ? "#333333" : "#654321"} />
      </mesh>
      
      {/* Left Arm */}
      <mesh ref={leftArmRef} position={[-0.5, 1.8, 0]} rotation={[0, 0, -0.3]}>
        <boxGeometry args={[0.2, 1, 0.2]} />
        <meshStandardMaterial color={isDead ? "#444444" : "#8B4513"} />
      </mesh>
      
      {/* Right Arm */}
      <mesh ref={rightArmRef} position={[0.5, 1.8, 0]} rotation={[0, 0, 0.3]}>
        <boxGeometry args={[0.2, 1, 0.2]} />
        <meshStandardMaterial color={isDead ? "#444444" : "#8B4513"} />
      </mesh>
      
      {/* Left Leg */}
      <mesh ref={leftLegRef} position={[-0.2, 0.4, 0]}>
        <boxGeometry args={[0.25, 1.2, 0.25]} />
        <meshStandardMaterial color={isDead ? "#333333" : "#654321"} />
      </mesh>
      
      {/* Right Leg */}
      <mesh ref={rightLegRef} position={[0.2, 0.4, 0]}>
        <boxGeometry args={[0.25, 1.2, 0.25]} />
        <meshStandardMaterial color={isDead ? "#333333" : "#654321"} />
      </mesh>
    </group>
  );
}