import { useFrame, useThree } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { getLibraryMaterials } from '../../utils/libraryMaterials';
import { useLibraryStore } from '../../store/useLibraryStore';
import { ReceptionistCharacter } from '../character/ReceptionistCharacter';

function HeadAnchorProjector({ onProject }) {
  const { camera, size } = useThree();
  const vec = useMemo(() => new THREE.Vector3(0, 1.52, -4.65), []);
  const projected = useRef(new THREE.Vector3());
  const elapsedRef = useRef(0);

  useFrame((_, delta) => {
    // The HTML dialogue does not need 60 projection updates per second.
    // Throttling this also avoids a React state update storm on mobile GPUs.
    elapsedRef.current += delta;
    if (elapsedRef.current < 1 / 20) return;
    elapsedRef.current = 0;
    camera.updateMatrixWorld();
    projected.current.copy(vec).project(camera);
    const x = (projected.current.x * 0.5 + 0.5) * size.width;
    const y = (-(projected.current.y * 0.5) + 0.5) * size.height;
    const visible = projected.current.z > -1 && projected.current.z < 1;
    if (Number.isFinite(x) && Number.isFinite(y)) {
      onProject(x, y, visible);
    }
  });

  return null;
}

export function ReceptionArea({ quality = 'high', onAnchorProject }) {
  const mats = useMemo(() => getLibraryMaterials(), []);
  const location = useLibraryStore((s) => s.location);

  return (
    <group>
      {/* Reception Desk at (0, 0, -3.5) */}
      <group position={[0, 0, -3.5]}>
        {/* Main Walnut Body */}
        <mesh position={[0, 0.52, 0]} material={mats.walnutMid} castShadow receiveShadow>
          <boxGeometry args={[4.0, 1.04, 1.5]} />
        </mesh>

        {/* Three Recessed Front Panel Bays */}
        {[-1.24, 0, 1.24].map((px, idx) => (
          <group key={idx} position={[px, 0.54, 0.76]}>
            <mesh material={mats.walnutDark}>
              <boxGeometry args={[1.05, 0.66, 0.03]} />
            </mesh>
            <mesh position={[0, 0, 0.015]} material={mats.antiqueBrass}>
              <boxGeometry args={[0.92, 0.54, 0.01]} />
            </mesh>
            <mesh position={[0, 0, 0.022]} material={mats.walnutMid}>
              <boxGeometry args={[0.88, 0.5, 0.01]} />
            </mesh>
          </group>
        ))}

        {/* Layered Countertop & Brass Base Kickplate */}
        <mesh position={[0, 1.07, 0]} material={mats.walnutDark} castShadow receiveShadow>
          <boxGeometry args={[4.24, 0.08, 1.66]} />
        </mesh>
        <mesh position={[0, 0.99, 0.77]} material={mats.antiqueBrass}>
          <boxGeometry args={[4.04, 0.03, 0.02]} />
        </mesh>
        <mesh position={[0, 0.09, 0.76]} material={mats.darkBronze}>
          <boxGeometry args={[4.02, 0.18, 0.04]} />
        </mesh>

        {/* Forest-Green Leather Desk Blotter Inlay */}
        <mesh position={[0, 1.115, 0.12]} material={mats.forestLeather} receiveShadow>
          <boxGeometry args={[1.25, 0.01, 0.65]} />
        </mesh>

        {/* Open Parchment Guest Register */}
        <group position={[-0.35, 1.13, 0.14]} rotation={[0, 0.08, 0]}>
          <mesh position={[-0.14, 0, 0]} rotation={[0, 0, 0.06]} material={mats.parchment}>
            <boxGeometry args={[0.26, 0.025, 0.36]} />
          </mesh>
          <mesh position={[0.14, 0, 0]} rotation={[0, 0, -0.06]} material={mats.parchment}>
            <boxGeometry args={[0.26, 0.025, 0.36]} />
          </mesh>
          <mesh position={[0, -0.01, 0]} material={mats.burgundyLeather}>
            <boxGeometry args={[0.56, 0.012, 0.38]} />
          </mesh>
        </group>

        {/* Brass Inkwell */}
        <mesh position={[0.15, 1.15, 0.24]} material={mats.antiqueBrass}>
          <cylinderGeometry args={[0.04, 0.055, 0.065, 12]} />
        </mesh>

        {/* Small Stack of Reference Books on Left */}
        <mesh position={[-1.45, 1.14, 0.08]} rotation={[0, 0.2, 0]} material={mats.burgundyLeather} castShadow>
          <boxGeometry args={[0.32, 0.055, 0.24]} />
        </mesh>
        <mesh position={[-1.43, 1.19, 0.09]} rotation={[0, -0.1, 0]} material={mats.navyLeather} castShadow>
          <boxGeometry args={[0.28, 0.045, 0.21]} />
        </mesh>

        {/* Antique Brass Banker's Lamp */}
        <group position={[1.4, 1.11, 0.08]}>
          <mesh position={[0, 0.02, 0]} material={mats.antiqueBrass}>
            <cylinderGeometry args={[0.12, 0.14, 0.04, 16]} />
          </mesh>
          <mesh position={[0, 0.17, 0]} material={mats.antiqueBrass}>
            <cylinderGeometry args={[0.022, 0.028, 0.28, 12]} />
          </mesh>
          <mesh position={[0, 0.33, 0.02]} rotation={[0.15, 0, 0]}>
            <coneGeometry args={[0.18, 0.14, 18]} />
            <meshStandardMaterial color="#1E3A2F" emissive="#C5A36A" emissiveIntensity={0.45} roughness={0.35} />
          </mesh>
        </group>
      </group>

      {/* Warm Key, Gentle Fill & Subtle Rim Lighting for Receptionist */}
      {quality !== 'low' && <pointLight position={[0.9, 2.25, -3.1]} intensity={7.5} distance={6} decay={1.8} color="#ffe8c8" />}
      {quality === 'high' && <pointLight position={[-1.2, 1.85, -3.4]} intensity={3.8} distance={5} decay={1.8} color="#f3ead8" />}
      {quality !== 'low' && <pointLight position={[0, 2.25, -5.65]} intensity={4.5} distance={5} decay={1.8} color="#d4af6a" />}

      {location === 'reception' && <ReceptionistCharacter quality={quality} />}
      {onAnchorProject && location === 'reception' && <HeadAnchorProjector onProject={onAnchorProject} />}
    </group>
  );
}
