import React from 'react';
import type { Matrix3, ViewportOptions, Vector3 } from '../types';
import { transformVec } from '../math/matrix';
import * as THREE from 'three';

interface SceneContentProps {
  matrix: Matrix3;
  options: ViewportOptions;
}

export const SceneContent: React.FC<SceneContentProps> = ({ matrix, options }) => {
  // Unit cube vertices (8 corners)
  const cubeVertices: Vector3[] = [
    [-0.5, -0.5, -0.5], [0.5, -0.5, -0.5], [0.5, 0.5, -0.5], [-0.5, 0.5, -0.5],
    [-0.5, -0.5, 0.5], [0.5, -0.5, 0.5], [0.5, 0.5, 0.5], [-0.5, 0.5, 0.5],
  ];
  
  // Transform cube vertices
  const transformedCube = cubeVertices.map(v => transformVec(matrix, v));
  
  // Basis vectors
  const e1 = transformVec(matrix, [1, 0, 0]);
  const e2 = transformVec(matrix, [0, 1, 0]);
  const e3 = transformVec(matrix, [0, 0, 1]);
  
  // Define cube faces (each face is 4 vertices)
  const cubeFaces = [
    // Front face
    [transformedCube[0], transformedCube[1], transformedCube[2], transformedCube[3]],
    // Back face
    [transformedCube[4], transformedCube[7], transformedCube[6], transformedCube[5]],
    // Top face
    [transformedCube[3], transformedCube[2], transformedCube[6], transformedCube[7]],
    // Bottom face
    [transformedCube[0], transformedCube[4], transformedCube[5], transformedCube[1]],
    // Right face
    [transformedCube[1], transformedCube[5], transformedCube[6], transformedCube[2]],
    // Left face
    [transformedCube[0], transformedCube[3], transformedCube[7], transformedCube[4]],
  ];
  
  const ArrowVector = ({ start, end, color }: { start: Vector3; end: Vector3; color: string }) => {
    const direction = new THREE.Vector3(...end).sub(new THREE.Vector3(...start));
    const length = direction.length();
    const arrowHelper = new THREE.ArrowHelper(
      direction.normalize(),
      new THREE.Vector3(...start),
      length,
      color
    );
    
    return (
      <primitive object={arrowHelper} />
    );
  };
  
  const QuadFace = ({ vertices, opacity = 0.15 }: { vertices: Vector3[]; opacity?: number }) => {
    // Create triangulated geometry for the quad
    const positions = new Float32Array(18); // 2 triangles × 3 vertices × 3 components
    
    // First triangle: v0, v1, v2
    positions[0] = vertices[0][0]; positions[1] = vertices[0][1]; positions[2] = vertices[0][2];
    positions[3] = vertices[1][0]; positions[4] = vertices[1][1]; positions[5] = vertices[1][2];
    positions[6] = vertices[2][0]; positions[7] = vertices[2][1]; positions[8] = vertices[2][2];
    
    // Second triangle: v0, v2, v3
    positions[9] = vertices[0][0]; positions[10] = vertices[0][1]; positions[11] = vertices[0][2];
    positions[12] = vertices[2][0]; positions[13] = vertices[2][1]; positions[14] = vertices[2][2];
    positions[15] = vertices[3][0]; positions[16] = vertices[3][1]; positions[17] = vertices[3][2];
    
    return (
      <mesh>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
          />
        </bufferGeometry>
        <meshBasicMaterial 
          color="#3b82f6" 
          transparent 
          opacity={opacity}
          side={THREE.DoubleSide}
        />
      </mesh>
    );
  };
  
  const WireframeEdges = ({ vertices }: { vertices: Vector3[] }) => {
    // Create line geometry for cube edges
    const edges = [
      // Bottom face
      [vertices[0], vertices[1]], [vertices[1], vertices[2]], [vertices[2], vertices[3]], [vertices[3], vertices[0]],
      // Top face
      [vertices[4], vertices[5]], [vertices[5], vertices[6]], [vertices[6], vertices[7]], [vertices[7], vertices[4]],
      // Vertical edges
      [vertices[0], vertices[4]], [vertices[1], vertices[5]], [vertices[2], vertices[6]], [vertices[3], vertices[7]],
    ];
    
    return (
      <>
        {edges.map((edge, i) => {
          const start = new THREE.Vector3(...edge[0]);
          const end = new THREE.Vector3(...edge[1]);
          const center = start.clone().add(end).divideScalar(2);
          const length = start.distanceTo(end);
          
          return (
            <mesh key={i} position={center.toArray()}>
              <cylinderGeometry args={[0.02, 0.02, length]} />
              <meshBasicMaterial color="#1e40af" opacity={0.45} transparent />
            </mesh>
          );
        })}
      </>
    );
  };
  
  return (
    <group>
      {/* Original shapes (ghosted) */}
      {options.showOriginal && (
        <group>
          {options.showCube && (
            <mesh>
              <boxGeometry args={[1, 1, 1]} />
              <meshBasicMaterial color="#94a3b8" opacity={0.1} transparent wireframe />
            </mesh>
          )}
          {options.showSphere && (
            <mesh>
              <sphereGeometry args={[0.5, 16, 12]} />
              <meshBasicMaterial color="#94a3b8" opacity={0.05} transparent wireframe />
            </mesh>
          )}
        </group>
      )}
      
      {/* Transformed shapes */}
      {options.showCube && (
        <group>
          {/* Parallelepiped faces */}
          {cubeFaces.map((face, i) => (
            <QuadFace key={i} vertices={face} opacity={0.15} />
          ))}
          {/* Edges */}
          <WireframeEdges vertices={transformedCube} />
        </group>
      )}
      
      {/* Transformed sphere (approximated as ellipsoid) */}
      {options.showSphere && (
        <group>
          {/* Create transformed sphere by applying matrix to sphere mesh */}
          <mesh matrix={new THREE.Matrix4().fromArray([
            matrix[0], matrix[3], matrix[6], 0,
            matrix[1], matrix[4], matrix[7], 0,
            matrix[2], matrix[5], matrix[8], 0,
            0, 0, 0, 1
          ])} matrixAutoUpdate={false}>
            <sphereGeometry args={[0.5, 16, 12]} />
            <meshBasicMaterial color="#10b981" opacity={0.18} transparent />
          </mesh>
          <mesh matrix={new THREE.Matrix4().fromArray([
            matrix[0], matrix[3], matrix[6], 0,
            matrix[1], matrix[4], matrix[7], 0,
            matrix[2], matrix[5], matrix[8], 0,
            0, 0, 0, 1
          ])} matrixAutoUpdate={false}>
            <sphereGeometry args={[0.5, 16, 12]} />
            <meshBasicMaterial color="#059669" opacity={0.1} transparent wireframe />
          </mesh>
        </group>
      )}
      
      {/* Basis vectors */}
      <ArrowVector start={[0, 0, 0]} end={e1} color="#ef4444" />
      <ArrowVector start={[0, 0, 0]} end={e2} color="#22c55e" />
      <ArrowVector start={[0, 0, 0]} end={e3} color="#3b82f6" />
    </group>
  );
};