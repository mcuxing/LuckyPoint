import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Cylinder } from '@react-three/drei';
import * as THREE from 'three';

interface CoinProps {
  flipping: boolean;
  result: 'heads' | 'tails' | null;
}

// Procedural texture generator for Chinese 1 Yuan Coin
const createCoinTexture = (side: 'heads' | 'tails') => {
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 1024;
    const ctx = canvas.getContext('2d');
    if (ctx) {
        // Background: Silver/Grey with noise
        const grad = ctx.createRadialGradient(512, 512, 100, 512, 512, 512);
        grad.addColorStop(0, '#f8f8f8');
        grad.addColorStop(1, '#c0c0c0');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 1024, 1024);
        
        // Add noise for metal texture
        for (let i = 0; i < 50000; i++) {
            ctx.fillStyle = `rgba(0,0,0,${Math.random() * 0.05})`;
            ctx.fillRect(Math.random() * 1024, Math.random() * 1024, 2, 2);
        }
        
        // Rim
        ctx.beginPath();
        ctx.arc(512, 512, 480, 0, Math.PI * 2);
        ctx.strokeStyle = '#a0a0a0';
        ctx.lineWidth = 30;
        ctx.stroke();

        ctx.fillStyle = '#888888';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        if (side === 'heads') {
            // Front: "1", "元", "YI YUAN", Peony
            // Large 1
            ctx.fillStyle = '#909090';
            ctx.font = 'bold 480px Arial';
            ctx.fillText('1', 512, 400);
            
            // YI YUAN
            ctx.font = 'bold 80px Arial';
            ctx.fillText('YI YUAN', 512, 700);
            
            // "元"
            ctx.font = 'bold 120px "Microsoft YaHei", sans-serif';
            ctx.fillText('元', 750, 400);
            
            // Peony decorations (Stylized)
            ctx.strokeStyle = '#b0b0b0';
            ctx.lineWidth = 5;
            ctx.beginPath();
            ctx.arc(512, 800, 60, 0, Math.PI*2);
            ctx.stroke();

        } else {
            // Back: Emblem, ZHONGHUA..., 2000
            // Emblem (Circle + Stars)
            ctx.beginPath();
            ctx.arc(512, 440, 160, 0, Math.PI*2);
            ctx.fillStyle = '#b0b0b0';
            ctx.fill();
            ctx.strokeStyle = '#999';
            ctx.lineWidth = 10;
            ctx.stroke();
            
            // Stars inside emblem
            ctx.fillStyle = '#f0f0f0'; // Stars are usually lighter/relief
            ctx.font = '80px Arial';
            ctx.fillText('★', 512, 360);
            ctx.font = '40px Arial';
            ctx.fillText('★★★★', 512, 420);
            
            // Text Top: ZHONGHUA RENMIN GONGHEGUO
            ctx.fillStyle = '#808080';
            ctx.font = 'bold 50px Arial';
            ctx.save();
            ctx.translate(512, 512);
            // Arching text is hard, using straight text for now
            ctx.fillText('ZHONGHUA RENMIN GONGHEGUO', 0, -350);
            ctx.restore();
            
            // Year
            ctx.font = 'bold 80px Arial';
            ctx.fillText('2000', 512, 800);
            
            // Chinese Text
            ctx.font = 'bold 60px "Microsoft YaHei", sans-serif';
            ctx.fillText('中华人民共和国', 512, 680);
        }
    }
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
};

const CoinModel = ({ flipping, result }: CoinProps) => {
  const meshRef = useRef<THREE.Group>(null!);
  
  // Create textures once
  const headsMap = useMemo(() => createCoinTexture('heads'), []);
  const tailsMap = useMemo(() => createCoinTexture('tails'), []);

  useFrame((state, delta) => {
    if (!meshRef.current) return;
    
    if (flipping) {
      meshRef.current.rotation.x += delta * 25;
      meshRef.current.rotation.y += delta * 5;
    } else if (result) {
      const target = result === 'heads' ? Math.PI / 2 : (3 * Math.PI) / 2;
      meshRef.current.rotation.x = THREE.MathUtils.damp(meshRef.current.rotation.x, target, 5, delta);
      meshRef.current.rotation.y = THREE.MathUtils.damp(meshRef.current.rotation.y, 0, 5, delta);
      meshRef.current.rotation.z = THREE.MathUtils.damp(meshRef.current.rotation.z, 0, 5, delta);
    }
  });

  return (
    <group ref={meshRef} rotation={[Math.PI/2, 0, 0]}>
        {/* Main Coin Body - Edge */}
        <Cylinder args={[2.2, 2.2, 0.2, 64]}>
            <meshStandardMaterial color="#D4D4D4" metalness={0.8} roughness={0.3} />
        </Cylinder>
        
        {/* HEADS FACE (Top Y+) */}
        <mesh position={[0, 0.101, 0]} rotation={[-Math.PI/2, 0, 0]}>
            <circleGeometry args={[2.2, 64]} />
            <meshStandardMaterial 
                map={headsMap} 
                color="#ffffff"
                metalness={0.4}
                roughness={0.5}
            />
        </mesh>

        {/* TAILS FACE (Bottom Y-) */}
        <mesh position={[0, -0.101, 0]} rotation={[Math.PI/2, 0, 0]}>
            <circleGeometry args={[2.2, 64]} />
            <meshStandardMaterial 
                map={tailsMap}
                color="#ffffff"
                metalness={0.4}
                roughness={0.5}
            />
        </mesh>
    </group>
  );
};

export const CoinComponent = ({ flipping, result }: CoinProps) => {
  return (
    <div className="w-full h-full relative">
      <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
        <ambientLight intensity={1} />
        <directionalLight position={[5, 5, 5]} intensity={1.5} />
        <pointLight position={[-5, -5, 5]} intensity={0.5} />
        <CoinModel flipping={flipping} result={result} />
      </Canvas>
    </div>
  );
};
