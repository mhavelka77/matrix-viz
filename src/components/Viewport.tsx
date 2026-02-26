import React from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Grid } from '@react-three/drei';
import type { Matrix3, ViewportOptions } from '../types';
import { SceneContent } from './SceneContent';

interface ViewportProps {
  matrix: Matrix3;
  label: string;
  options: ViewportOptions;
  overlayMessage?: string;
}

export const Viewport: React.FC<ViewportProps> = ({ matrix, label, options, overlayMessage }) => {
  return (
    <div className="viewport-container h-full relative">
      <div className="viewport-label">
        {label}
      </div>
      
      {overlayMessage && (
        <div className="absolute inset-0 flex items-center justify-center z-20 bg-black bg-opacity-50">
          <div className="text-white text-center p-4 bg-black bg-opacity-75 rounded">
            {overlayMessage}
          </div>
        </div>
      )}
      
      <Canvas
        camera={{ 
          position: [3.2, 2.4, 3.2], 
          near: 0.1, 
          far: 1000,
          zoom: 1
        }}
        style={{ background: '#f8fafc' }}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[10, 10, 5]} intensity={0.8} />
        <pointLight position={[-10, -10, -5]} intensity={0.3} />
        
        {/* Ground grid */}
        <Grid
          position={[0, -1.5, 0]}
          args={[20, 20]}
          cellSize={0.5}
          cellThickness={0.5}
          cellColor="#e2e8f0"
          sectionSize={2.5}
          sectionThickness={1}
          sectionColor="#cbd5e1"
          fadeDistance={25}
          fadeStrength={1}
          followCamera={false}
          infiniteGrid={true}
        />
        
        {/* World axis lines */}
        <mesh>
          <boxGeometry args={[0.01, 0.01, 6]} />
          <meshBasicMaterial color="#64748b" opacity={0.3} transparent />
        </mesh>
        <mesh rotation={[0, 0, Math.PI/2]}>
          <boxGeometry args={[0.01, 0.01, 6]} />
          <meshBasicMaterial color="#64748b" opacity={0.3} transparent />
        </mesh>
        <mesh rotation={[Math.PI/2, 0, 0]}>
          <boxGeometry args={[0.01, 0.01, 6]} />
          <meshBasicMaterial color="#64748b" opacity={0.3} transparent />
        </mesh>
        
        <SceneContent matrix={matrix} options={options} />
        
        <OrbitControls
          enableZoom={true}
          enablePan={true}
          enableRotate={true}
          enableDamping={true}
          dampingFactor={0.05}
          minDistance={1.5}
          maxDistance={30}
          maxPolarAngle={Math.PI}
        />
      </Canvas>
    </div>
  );
};