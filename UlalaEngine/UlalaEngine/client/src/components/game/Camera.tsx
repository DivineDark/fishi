import { useThree, useFrame } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { useGameState } from "@/lib/stores/useGameState";

export function Camera() {
  const { mode } = useGameState();
  const { camera } = useThree();
  const heroPositionRef = useRef(new THREE.Vector3(0, 0.5, 0));
  const cameraPositionRef = useRef(new THREE.Vector3());
  
  // Camera offset for Ulala-style following (behind and above character, looking forward)
  const cameraOffset = new THREE.Vector3(0, 8, 8); // Behind and above character

  useEffect(() => {
    // Initialize camera position
    cameraPositionRef.current.copy(heroPositionRef.current).add(cameraOffset);
    camera.position.copy(cameraPositionRef.current);
    
    // Look ahead of the character in the direction they're moving
    const lookAtPosition = heroPositionRef.current.clone();
    lookAtPosition.z -= 5; // Look ahead of character
    camera.lookAt(lookAtPosition);
    
    if (camera instanceof THREE.PerspectiveCamera) {
      camera.fov = 60;
      camera.updateProjectionMatrix();
    }
  }, [camera]);

  useFrame((state, delta) => {
    // Only update hero position during exploration, stop during combat
    if (mode === "exploration") {
      heroPositionRef.current.z -= 2 * delta;
    }
    
    // Calculate desired camera position
    const desiredCameraPos = heroPositionRef.current.clone().add(cameraOffset);
    
    // Smoothly move camera to follow hero
    cameraPositionRef.current.lerp(desiredCameraPos, 0.05); // Slower, smoother following
    camera.position.copy(cameraPositionRef.current);
    
    // Always look ahead in the direction of movement
    const lookAtPosition = heroPositionRef.current.clone();
    lookAtPosition.z -= 5; // Look ahead of character
    camera.lookAt(lookAtPosition);
  });

  return null;
}
