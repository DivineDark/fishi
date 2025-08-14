import { useTexture } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef, useState } from "react";
import * as THREE from "three";

export function Ground() {
  const grassTexture = useTexture("/textures/grass.png");
  const groundTilesRef = useRef<THREE.Group>(null);
  const [tiles, setTiles] = useState(() => {
    // Initialize with enough tiles to cover view
    const initialTiles = [];
    for (let i = -5; i <= 5; i++) {
      initialTiles.push({
        id: Math.random(),
        z: i * 50,
      });
    }
    return initialTiles;
  });
  
  // Configure texture for seamless scrolling
  grassTexture.wrapS = grassTexture.wrapT = THREE.RepeatWrapping;
  grassTexture.repeat.set(8, 8);
  
  useFrame((state, delta) => {
    // Move texture for visual scrolling effect
    grassTexture.offset.y += 0.3 * delta;
    if (grassTexture.offset.y > 1) {
      grassTexture.offset.y -= 1;
    }
    
    // Update tile positions
    setTiles(prevTiles => {
      return prevTiles.map(tile => ({
        ...tile,
        z: tile.z + 2 * delta, // Move tiles forward
      })).filter(tile => tile.z < 100) // Remove tiles that are too far ahead
        .concat(
          // Add new tiles if we need more behind
          prevTiles.length < 15 ? [{
            id: Math.random(),
            z: Math.min(...prevTiles.map(t => t.z)) - 50,
          }] : []
        );
    });
  });

  return (
    <group ref={groundTilesRef}>
      {tiles.map((tile) => (
        <mesh 
          key={tile.id}
          position={[0, 0, tile.z]}
          rotation={[-Math.PI / 2, 0, 0]} 
          receiveShadow
          name={`Ground-${tile.id}`}
        >
          <planeGeometry args={[100, 50]} />
          <meshLambertMaterial map={grassTexture} />
        </mesh>
      ))}
    </group>
  );
}
