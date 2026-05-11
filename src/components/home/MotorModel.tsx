
import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function MotorPart({ position, geometry, material }: { 
  position: [number, number, number], 
  geometry: THREE.BufferGeometry, 
  material: THREE.Material
}) {
  return (
    <mesh
      position={position}
      geometry={geometry}
      material={material}
      castShadow
      receiveShadow
    />
  );
}

export default function MotorModel() {
  const groupRef = useRef<THREE.Group>(null);

  // Materials based on the provided image (dark matte industrial look)
  const materials = useMemo(() => ({
    casing: new THREE.MeshStandardMaterial({ 
      color: '#1a1a1a', 
      metalness: 0.2, 
      roughness: 0.8 
    }),
    faceplate: new THREE.MeshStandardMaterial({ 
      color: '#262626', 
      metalness: 0.4, 
      roughness: 0.6 
    }),
    metal: new THREE.MeshStandardMaterial({ 
      color: '#a1a1aa', 
      metalness: 0.9, 
      roughness: 0.1 
    }),
    connectors: new THREE.MeshStandardMaterial({ 
      color: '#52525b', 
      metalness: 0.8, 
      roughness: 0.2 
    })
  }), []);

  // Geometries to match the axial flux "pancake" motor shape
  const geometries = useMemo(() => ({
    body: new THREE.CylinderGeometry(2.2, 2.2, 1.8, 64),
    frontFace: new THREE.CylinderGeometry(2.25, 2.25, 0.2, 64),
    centerBore: new THREE.CylinderGeometry(0.5, 0.5, 2.2, 32),
    bolt: new THREE.CylinderGeometry(0.08, 0.08, 0.1, 16),
    port: new THREE.CylinderGeometry(0.15, 0.15, 0.3, 16),
  }), []);

  // Bolt positions (ring on faceplate)
  const bolts = useMemo(() => {
    const arr = [];
    for (let i = 0; i < 12; i++) {
      const angle = (i / 12) * Math.PI * 2;
      arr.push([Math.cos(angle) * 1.2, 0.95, Math.sin(angle) * 1.2]);
    }
    return arr;
  }, []);

  useFrame((state, delta) => {
    if (groupRef.current) {
      // Rotation around the axis
      groupRef.current.rotation.y += delta * 0.5;
    }
  });

  return (
    <group ref={groupRef} rotation={[0, 0, Math.PI / 2]}>
      {/* Main Motor Housing */}
      <mesh geometry={geometries.body} material={materials.casing} castShadow receiveShadow />
      
      {/* Front Faceplate */}
      <mesh geometry={geometries.frontFace} material={materials.faceplate} position={[0, 0.8, 0]} castShadow receiveShadow />
      
      {/* Center Hollow Axis / Bore */}
      <mesh geometry={geometries.centerBore} material={materials.metal}>
         {/* Inner detail */}
         <mesh position={[0, 0, 0]} rotation={[Math.PI/2, 0, 0]}>
            <cylinderGeometry args={[0.48, 0.48, 2.3, 32]} />
            <meshStandardMaterial color="#000" metalness={1} roughness={0} />
         </mesh>
      </mesh>

      {/* Bolts on the faceplate */}
      {bolts.map((pos, i) => (
        <mesh 
          key={i} 
          position={[pos[0], pos[1], pos[2]]} 
          geometry={geometries.bolt} 
          material={materials.metal} 
        />
      ))}

      {/* Connection Ports (like in the image bottom area) */}
      <group position={[0.8, 0.9, 0.8]} rotation={[0, -Math.PI / 4, 0]}>
        <mesh position={[-0.2, 0, 0]} geometry={geometries.port} material={materials.connectors} />
        <mesh position={[0.2, 0, 0]} geometry={geometries.port} material={materials.connectors} />
      </group>

      {/* Decorative Ridge (Back) */}
      <mesh position={[0, -0.9, 0]} geometry={geometries.frontFace} material={materials.casing} />
    </group>
  );
}
