import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Box, PresentationControls, Environment, Float } from '@react-three/drei';
import * as THREE from 'three';

function Model({ rotation = [0.3, 0.5, 0], position = [0, 0, 0], scale = 1 }) {
  const group = useRef();
  
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    group.current.rotation.x = Math.sin(t / 4) / 8;
    group.current.rotation.y = Math.sin(t / 2) / 8 + 0.5;
  });

  // Create simplified 3D models for devices
  const Device = ({ position, scale, rotationY, color }) => {
    return (
      <group position={position} scale={scale} rotation-y={rotationY}>
        {/* Device body */}
        <Box args={[1, 2, 0.1]} radius={0.05} smoothness={4}>
          <meshStandardMaterial color={color} metalness={0.7} roughness={0.3} />
        </Box>
        {/* Screen */}
        <mesh position={[0, 0, 0.051]}>
          <planeGeometry args={[0.9, 1.8]} />
          <meshStandardMaterial 
            color="black" 
            metalness={0.8}
            roughness={0.2}
            envMapIntensity={1}
          />
        </mesh>
      </group>
    );
  };

  return (
    <group ref={group} position={position} rotation={rotation} scale={scale}>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
        {/* Mobile */}
        <Device 
          position={[-1.2, 0, 0]} 
          scale={[0.4, 0.8, 0.05]} 
          rotationY={0.2} 
          color="#4F46E5"
        />
        {/* Tablet */}
        <Device 
          position={[0.8, 0, 0]} 
          scale={[1, 1.3, 0.05]} 
          rotationY={-0.3} 
          color="#6366F1"
        />
      </Float>
    </group>
  );
}

export default function Devices3D() {
  return (
    <div className="h-[400px] w-full">
      <Canvas 
        camera={{ position: [0, 0, 5], fov: 50 }}
        gl={{ 
          antialias: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          outputEncoding: THREE.sRGBEncoding
        }}
      >
        <color attach="background" args={['transparent']} />
        <ambientLight intensity={0.5} />
        <spotLight 
          position={[10, 10, 10]} 
          angle={0.15} 
          penumbra={1} 
          intensity={1}
          castShadow
        />
        <pointLight position={[-10, -10, -10]} intensity={0.5} />
        <directionalLight
          position={[5, 5, 5]}
          intensity={0.5}
          castShadow
        />
        
        <PresentationControls
          global
          rotation={[0.13, 0.1, 0]}
          polar={[-0.4, 0.2]}
          azimuth={[-1, 0.75]}
          config={{ mass: 2, tension: 400 }}
          snap={{ mass: 4, tension: 400 }}
        >
          <Model scale={1.5} />
        </PresentationControls>

        <Environment preset="sunset" background={false} blur={0.8} />
      </Canvas>
    </div>
  );
}
