import { useFrame } from "@react-three/fiber";
import { useRef, useMemo } from "react";
import * as THREE from "three";

export function BackgroundElements() {
  const groupRef = useRef<THREE.Group>(null);
  
  // Pre-calculate positions for trees and rocks to avoid Math.random() in render
  const elements = useMemo(() => {
    const items = [];
    for (let i = 0; i < 20; i++) {
      items.push({
        id: i,
        type: Math.random() > 0.5 ? 'tree' : 'rock',
        position: [
          (Math.random() - 0.5) * 80, // x position
          0, // y position
          Math.random() * -200 - 50, // z position (behind and ahead)
        ],
        scale: 0.5 + Math.random() * 1,
        color: Math.random() > 0.5 ? '#228B22' : '#8B4513', // Green or brown
      });
    }
    return items;
  }, []);
  
  useFrame((state, delta) => {
    if (!groupRef.current) return;
    
    // Move all background elements forward to create parallax
    groupRef.current.children.forEach((child, index) => {
      child.position.z += 2 * delta; // Same speed as hero movement
      
      // Reset position when element goes too far forward for continuous generation
      if (child.position.z > 30) {
        child.position.z = -150 + (Math.random() * 50);
        child.position.x = (Math.random() - 0.5) * 100;
      }
    });
  });
  
  return (
    <group ref={groupRef}>
      {elements.map((element) => (
        <mesh
          key={element.id}
          position={element.position as [number, number, number]}
          scale={element.scale}
          castShadow
        >
          {element.type === 'tree' ? (
            <>
              {/* Tree trunk */}
              <cylinderGeometry args={[0.3, 0.5, 3]} />
              <meshLambertMaterial color="#8B4513" />
              {/* Tree crown */}
              <mesh position={[0, 2, 0]}>
                <sphereGeometry args={[1.5]} />
                <meshLambertMaterial color={element.color} />
              </mesh>
            </>
          ) : (
            <>
              {/* Rock */}
              <dodecahedronGeometry args={[1]} />
              <meshLambertMaterial color="#696969" />
            </>
          )}
        </mesh>
      ))}
    </group>
  );
}