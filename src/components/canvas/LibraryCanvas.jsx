import { Environment, Lightformer, Sparkles } from '@react-three/drei';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Suspense, useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { LibraryEnvironment } from '../architecture/LibraryEnvironment';
import { CameraRig } from '../camera/CameraRig';
import { useLibraryStore } from '../../store/useLibraryStore';
import { QUALITY_PROFILES } from '../../utils/deviceTier';

function PageVisibility({ onChange }) {
  useEffect(() => {
    const handleVisibility = () => onChange(document.visibilityState === 'visible');
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, [onChange]);
  return null;
}

function PerformanceGovernor({ qualityMode, qualityLevel, onQualityChange, isMobile }) {
  const { gl } = useThree();
  const sampleRef = useRef({ total: 0, frames: 0, elapsed: 0 });

  useEffect(() => {
    const profile = QUALITY_PROFILES[qualityLevel] || QUALITY_PROFILES.medium;
    const nativeDpr = typeof window === 'undefined' ? 1 : window.devicePixelRatio || 1;
    gl.setPixelRatio(Math.min(nativeDpr, profile.dpr[1]));
    gl.shadowMap.enabled = profile.shadows;
    gl.shadowMap.autoUpdate = profile.shadows;
  }, [gl, qualityLevel]);

  useFrame((_, delta) => {
    if (qualityMode !== 'auto' || !Number.isFinite(delta)) return;
    const samples = sampleRef.current;
    samples.total += delta;
    samples.frames += 1;

    if (samples.frames < 90) return;

    const average = samples.total / samples.frames;
    samples.total = 0;
    samples.frames = 0;

    // Never show the low-detail scene on a laptop or desktop. Medium is the
    // desktop safety floor when a slower machine cannot sustain high quality.
    const minimumQuality = isMobile ? 'low' : 'medium';

    if (average > 0.034 && qualityLevel !== minimumQuality) {
      onQualityChange(qualityLevel === 'high' ? 'medium' : 'low');
    } else if (average < 0.018 && qualityLevel !== 'high') {
      onQualityChange(qualityLevel === 'low' ? 'medium' : 'high');
    }
  });

  return null;
}

function ContextLossHandler({ onLost, onRestored }) {
  const { gl } = useThree();

  useEffect(() => {
    const handleContextLost = (event) => {
      event.preventDefault();
      onLost();
    };
    gl.domElement.addEventListener('webglcontextlost', handleContextLost, false);
    gl.domElement.addEventListener('webglcontextrestored', onRestored, false);
    return () => {
      gl.domElement.removeEventListener('webglcontextlost', handleContextLost);
      gl.domElement.removeEventListener('webglcontextrestored', onRestored);
    };
  }, [gl, onLost, onRestored]);

  return null;
}

export function LibraryCanvas({ deviceTier, onAnchorProject }) {
  const qualityMode = useLibraryStore((s) => s.qualityMode);
  const qualityLevel = useLibraryStore((s) => s.qualityLevel);
  const setQualityLevel = useLibraryStore((s) => s.setQualityLevel);
  const [pageVisible, setPageVisible] = useState(
    () => typeof document === 'undefined' || document.visibilityState === 'visible'
  );
  const [contextLost, setContextLost] = useState(false);
  const profile = QUALITY_PROFILES[qualityLevel] || QUALITY_PROFILES[deviceTier.quality] || QUALITY_PROFILES.medium;

  const handleCreated = ({ gl }) => {
    gl.domElement.style.touchAction = 'none';
  };

  return (
    <>
      <Canvas
        dpr={profile.dpr}
        frameloop={pageVisible ? 'always' : 'never'}
        shadows={profile.shadows}
        camera={{
          position: [0, 1.7, 17.5],
          fov: deviceTier.isMobile ? 58 : 45,
          near: 0.1,
          far: 100,
        }}
        performance={{ min: 0.5, max: 1, debounce: 250 }}
        gl={{
          antialias: profile.dpr[1] > 1.1,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.22,
          outputColorSpace: THREE.SRGBColorSpace,
        }}
        onCreated={handleCreated}
        className="h-full w-full touch-none"
      >
        <PageVisibility onChange={setPageVisible} />
        <ContextLossHandler onLost={() => setContextLost(true)} onRestored={() => setContextLost(false)} />
        <PerformanceGovernor
          qualityMode={qualityMode}
          qualityLevel={qualityLevel}
          onQualityChange={setQualityLevel}
          isMobile={deviceTier.isMobile}
        />
        <color attach="background" args={['#1c1410']} />
        <fog attach="fog" args={['#1c1410', 22, 48]} />

        <Environment resolution={qualityLevel === 'high' ? 256 : 64}>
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
          <LibraryEnvironment quality={qualityLevel} onAnchorProject={onAnchorProject} />
          {deviceTier.tier !== 'fallback' && profile.sparkles > 0 && (
            <Sparkles
              count={profile.sparkles}
              scale={[18, 6.5, 24]}
              position={[0, 3.2, 0]}
              size={qualityLevel === 'high' ? 1.4 : 1.1}
              speed={qualityLevel === 'low' ? 0.08 : 0.18}
              opacity={0.28}
              color="#e9ddc8"
            />
          )}
        </Suspense>
      </Canvas>
      {contextLost && (
        <div className="pointer-events-auto absolute inset-0 z-50 flex items-center justify-center bg-[#1b120e] px-6 text-center text-[#F1E8D8]">
          <div>
            <p className="font-serif text-2xl text-[#C5A36A]">The archive needs to refresh its light.</p>
            <button type="button" onClick={() => window.location.reload()} className="mt-4 rounded-md bg-[#A88955] px-4 py-2 text-sm text-[#1b120e]">Reload archive</button>
          </div>
        </div>
      )}
    </>
  );
}
