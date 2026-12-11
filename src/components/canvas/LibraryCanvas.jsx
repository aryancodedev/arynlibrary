import { Environment, Lightformer, Sparkles } from '@react-three/drei';
import { Canvas } from '@react-three/fiber';
import { Suspense } from 'react';
import * as THREE from 'three';
import { LibraryEnvironment } from '../architecture/LibraryEnvironment';
import { CameraRig } from '../camera/CameraRig';

export function LibraryCanvas({ deviceTier, onAnchorProject }) {
  return (
    <Canvas
      dpr={deviceTier.dpr}
      shadows={deviceTier.shadows}
      camera={{
        position: [0, 1.7, 17.5],
        fov: deviceTier.isMobile ? 55 : 45,
        near: 0.1,
        far: 100,
      }}
      gl={{
        antialias: true,
        powerPreference: 'high-performance',
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.22,
        outputColorSpace: THREE.SRGBColorSpace,
      }}
      className="h-full w-full"
    >
      <color attach="background" args={['#1c1410']} />
      <fog attach="fog" args={['#1c1410', 22, 48]} />

      <Environment resolution={256}>
        <Lightformer
          form="rect"
          intensity={1.6}
          color="#f5e6cf"
          position={[0, 8, 0]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[18, 22, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1.1}
          color="#d4af6a"
          position={[-10, 3, 0]}
          rotation={[0, Math.PI / 2, 0]}
          scale={[16, 4, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1.1}
          color="#d4af6a"
          position={[10, 3, 0]}
          rotation={[0, -Math.PI / 2, 0]}
          scale={[16, 4, 1]}
        />
      </Environment>

      <CameraRig isMobile={deviceTier.isMobile} />
      <Suspense fallback={null}>
        <LibraryEnvironment onAnchorProject={onAnchorProject} />
        {deviceTier.tier !== 'fallback' && (
          <Sparkles
            count={deviceTier.isMobile ? 28 : 65}
            scale={[18, 6.5, 24]}
            position={[0, 3.2, 0]}
            size={1.4}
            speed={0.18}
            opacity={0.28}
            color="#e9ddc8"
          />
        )}
      </Suspense>
    </Canvas>
  );
}
