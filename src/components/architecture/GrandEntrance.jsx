import gsap from 'gsap';
import { useEffect, useMemo, useRef } from 'react';
import { useLibraryStore } from '../../store/useLibraryStore';
import { getLibraryMaterials } from '../../utils/libraryMaterials';

export function GrandEntrance() {
  const leftDoorRef = useRef();
  const rightDoorRef = useRef();
  const location = useLibraryStore((s) => s.location);
  const reducedMotion = useLibraryStore((s) => s.reducedMotion);
  const mats = useMemo(() => getLibraryMaterials(), []);

  useEffect(() => {
    const isOpen = location !== 'entrance';
    const targetAngle = isOpen ? Math.PI * 0.45 : 0;
    const duration = reducedMotion ? 0.01 : 1.2;

    if (leftDoorRef.current && rightDoorRef.current) {
      gsap.to(leftDoorRef.current.rotation, {
        y: targetAngle,
        duration,
        ease: 'power2.inOut',
      });
      gsap.to(rightDoorRef.current.rotation, {
        y: -targetAngle,
        duration,
        ease: 'power2.inOut',
      });
    }
  }, [location, reducedMotion]);

  return (
    <group position={[0, 0, 14]}>
      {/* South Wall segments */}
      <mesh position={[-6.3, 4.25, 0]} material={mats.walnutDark} receiveShadow>
        <boxGeometry args={[9.4, 8.5, 0.4]} />
      </mesh>
      <mesh position={[6.3, 4.25, 0]} material={mats.walnutDark} receiveShadow>
        <boxGeometry args={[9.4, 8.5, 0.4]} />
      </mesh>
      <mesh position={[0, 6.25, 0]} material={mats.walnutDark} receiveShadow>
        <boxGeometry args={[3.2, 4.5, 0.4]} />
      </mesh>

      {/* Marble Threshold & Carved Architrave Surround */}
      <mesh position={[0, 0.02, 0]} material={mats.creamMarble} receiveShadow>
        <boxGeometry args={[3.6, 0.04, 1.2]} />
      </mesh>
      <mesh position={[-1.72, 2.05, 0]} material={mats.walnutMid}>
        <boxGeometry args={[0.24, 4.1, 0.52]} />
      </mesh>
      <mesh position={[1.72, 2.05, 0]} material={mats.walnutMid}>
        <boxGeometry args={[0.24, 4.1, 0.52]} />
      </mesh>
      <mesh position={[0, 4.18, 0]} material={mats.walnutMid}>
        <boxGeometry args={[3.8, 0.34, 0.58]} />
      </mesh>
      <mesh position={[0, 4.02, 0]} material={mats.antiqueBrass}>
        <boxGeometry args={[3.5, 0.05, 0.54]} />
      </mesh>

      {/* Left Door */}
      <group ref={leftDoorRef} position={[-1.6, 0, 0]}>
        <mesh position={[0.8, 2.0, 0]} material={mats.walnutMid} castShadow receiveShadow>
          <boxGeometry args={[1.55, 4.0, 0.14]} />
        </mesh>
        {/* Recessed Decorative Door Panels */}
        <mesh position={[0.8, 2.75, 0]} material={mats.walnutDark}>
          <boxGeometry args={[1.1, 1.6, 0.16]} />
        </mesh>
        <mesh position={[0.8, 1.05, 0]} material={mats.walnutDark}>
          <boxGeometry args={[1.1, 1.1, 0.16]} />
        </mesh>
        <mesh position={[0.8, 0.16, 0]} material={mats.antiqueBrass}>
          <boxGeometry args={[1.55, 0.28, 0.16]} />
        </mesh>
        <mesh position={[1.36, 1.75, 0.1]} material={mats.antiqueBrass}>
          <torusGeometry args={[0.06, 0.015, 8, 16]} />
        </mesh>
        <mesh position={[1.36, 1.75, -0.1]} material={mats.antiqueBrass}>
          <torusGeometry args={[0.06, 0.015, 8, 16]} />
        </mesh>
      </group>

      {/* Right Door */}
      <group ref={rightDoorRef} position={[1.6, 0, 0]}>
        <mesh position={[-0.8, 2.0, 0]} material={mats.walnutMid} castShadow receiveShadow>
          <boxGeometry args={[1.55, 4.0, 0.14]} />
        </mesh>
        <mesh position={[-0.8, 2.75, 0]} material={mats.walnutDark}>
          <boxGeometry args={[1.1, 1.6, 0.16]} />
        </mesh>
        <mesh position={[-0.8, 1.05, 0]} material={mats.walnutDark}>
          <boxGeometry args={[1.1, 1.1, 0.16]} />
        </mesh>
        <mesh position={[-0.8, 0.16, 0]} material={mats.antiqueBrass}>
          <boxGeometry args={[1.55, 0.28, 0.16]} />
        </mesh>
        <mesh position={[-1.36, 1.75, 0.1]} material={mats.antiqueBrass}>
          <torusGeometry args={[0.06, 0.015, 8, 16]} />
        </mesh>
        <mesh position={[-1.36, 1.75, -0.1]} material={mats.antiqueBrass}>
          <torusGeometry args={[0.06, 0.015, 8, 16]} />
        </mesh>
      </group>
    </group>
  );
}
