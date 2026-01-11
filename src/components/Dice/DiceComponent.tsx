import React, { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

interface DiceProps {
  rolling: boolean;
  result: number | null;
}

const PipsInternal = ({ value }: { value: number }) => {
    const pipSize = 0.20;
    const offset = 0.55;
    
    const getPipOffsets = (val: number): [number, number, number][] => {
      switch(val) {
        case 1: return [[0, 0, 0]];
        case 2: return [[-offset, -offset, 0], [offset, offset, 0]];
        case 3: return [[-offset, -offset, 0], [0, 0, 0], [offset, offset, 0]];
        case 4: return [[-offset, -offset, 0], [offset, -offset, 0], [-offset, offset, 0], [offset, offset, 0]];
        case 5: return [[-offset, -offset, 0], [offset, -offset, 0], [0, 0, 0], [-offset, offset, 0], [offset, offset, 0]];
        case 6: return [[-offset, -offset, 0], [offset, -offset, 0], [-offset, 0, 0], [offset, 0, 0], [-offset, offset, 0], [offset, offset, 0]];
        default: return [];
      }
    };
  
    return (
      <>
        {getPipOffsets(value).map((pos, i) => (
          <mesh key={i} position={new THREE.Vector3(pos[0], pos[1], pos[2])} rotation={[Math.PI/2, 0, 0]}>
              <cylinderGeometry args={[pipSize, pipSize, 0.001, 32]} />
              <meshBasicMaterial color="black" />
          </mesh>
        ))}
      </>
    );
  };

const Dice = ({ rolling, result }: DiceProps) => {
  const meshRef = useRef<THREE.Group>(null!);

  // Distance from center to face surface. Box size 2.5 -> half is 1.25.
  // Reduce offset to minimum to prevent "floating" look, making them look like stickers.
  const dist = 1.251;

  // VERIFIED ROTATION MAPPING:
  // We want to bring Face N to point at Z+ (the camera).
  // 1. Face 1 is at Z+. No rotation needed.
  // 2. Face 2 is at Z-. Rotate Y 180.
  // 3. Face 3 is at Y+. Rotate X -90. (Top becomes Front)
  // 4. Face 4 is at Y-. Rotate X 90. (Bottom becomes Front)
  // 5. Face 5 is at X+. Rotate Y -90. (Right becomes Front)
  // 6. Face 6 is at X-. Rotate Y 90. (Left becomes Front)

  const getTargetRotation = (res: number): [number, number, number] => {
    switch(res) {
      case 1: return [0, 0, 0];
      case 2: return [0, Math.PI, 0];
      case 3: return [Math.PI / 2, 0, 0];
      case 4: return [-Math.PI / 2, 0, 0];
      case 5: return [0, -Math.PI / 2, 0];
      case 6: return [0, Math.PI / 2, 0];
      default: return [0, 0, 0];
    }
  };

  useFrame((state, delta) => {
    if (rolling) {
      meshRef.current.rotation.x += delta * 15;
      meshRef.current.rotation.y += delta * 12;
      meshRef.current.rotation.z += delta * 9;
    } else if (result !== null) {
      const target = getTargetRotation(result);
      meshRef.current.rotation.x = THREE.MathUtils.damp(meshRef.current.rotation.x, target[0], 5, delta);
      meshRef.current.rotation.y = THREE.MathUtils.damp(meshRef.current.rotation.y, target[1], 5, delta);
      meshRef.current.rotation.z = THREE.MathUtils.damp(meshRef.current.rotation.z, target[2], 5, delta);
    }
  });
  
  useEffect(() => {
     if (!rolling && result !== null && meshRef.current) {
         const normalize = (val: number) => val % (Math.PI * 2);
         meshRef.current.rotation.x = normalize(meshRef.current.rotation.x);
         meshRef.current.rotation.y = normalize(meshRef.current.rotation.y);
         meshRef.current.rotation.z = normalize(meshRef.current.rotation.z);
     }
  }, [rolling, result]);

  return (
    <group ref={meshRef}>
        <RoundedBox args={[2.5, 2.5, 2.5]} radius={0.15} smoothness={8}>
            <meshStandardMaterial 
                color="#e0e0e0" 
                roughness={0.2} 
                metalness={0.1}
            />
        </RoundedBox>
            
        {/* 
            Pip Alignment Verification:
            We defined getTargetRotation based on where faces ARE.
            1: Z+
            2: Z-
            3: Y+
            4: Y-
            5: X+
            6: X-
        */}

        {/* Face 1 (Z+) */}
        <group position={[0, 0, dist]}>
             <PipsInternal value={1} />
        </group>
        
        {/* Face 2 (Z-) */}
        <group position={[0, 0, -dist]} rotation={[0, Math.PI, 0]}>
             <PipsInternal value={2} />
        </group>
        
        {/* Face 3 (Y+) */}
        <group position={[0, dist, 0]} rotation={[-Math.PI/2, 0, 0]}>
             <PipsInternal value={3} />
        </group>
        
        {/* Face 4 (Y-) */}
        <group position={[0, -dist, 0]} rotation={[Math.PI/2, 0, 0]}>
             <PipsInternal value={4} />
        </group>
        
        {/* Face 5 (X+) */}
        <group position={[dist, 0, 0]} rotation={[0, Math.PI/2, 0]}>
             <PipsInternal value={5} />
        </group>
        
        {/* Face 6 (X-) */}
        <group position={[-dist, 0, 0]} rotation={[0, -Math.PI/2, 0]}>
             <PipsInternal value={6} />
        </group>
    </group>
  );
};

export const DiceComponent = ({ rolling, result }: DiceProps) => {
  return (
    <div className="w-full h-full">
      <Canvas camera={{ position: [0, 0, 7], fov: 45 }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 10, 7]} intensity={1.2} castShadow />
        <pointLight position={[-5, -5, -5]} intensity={0.5} />
        <Dice rolling={rolling} result={result} />
      </Canvas>
    </div>
  );
};
