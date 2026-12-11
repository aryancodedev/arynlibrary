import { useLayoutEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { getLibraryMaterials } from '../../utils/libraryMaterials';
import { getParquetFloorTextures } from '../../utils/proceduralTextures';

function Pillar({ position, mats }) {
  return (
    <group position={position}>
      {/* Marble Base Plinth */}
      <mesh position={[0, 0.24, 0]} material={mats.creamMarble} castShadow receiveShadow>
        <boxGeometry args={[1.18, 0.48, 1.18]} />
      </mesh>
      <mesh position={[0, 0.54, 0]} material={mats.walnutDark} castShadow receiveShadow>
        <boxGeometry args={[1.02, 0.14, 1.02]} />
      </mesh>
      <mesh position={[0, 0.64, 0]} material={mats.antiqueBrass}>
        <boxGeometry args={[0.92, 0.06, 0.92]} />
      </mesh>

      {/* Panelled Walnut Shaft */}
      <mesh position={[0, 4.25, 0]} material={mats.walnutMid} castShadow receiveShadow>
        <boxGeometry args={[0.8, 7.18, 0.8]} />
      </mesh>
      {/* Subtle Vertical Pilaster Strips */}
      <mesh position={[0, 4.25, 0]} material={mats.walnutDark}>
        <boxGeometry args={[0.84, 6.4, 0.52]} />
      </mesh>
      <mesh position={[0, 4.25, 0]} material={mats.walnutDark}>
        <boxGeometry args={[0.52, 6.4, 0.84]} />
      </mesh>

      {/* Layered Capital */}
      <mesh position={[0, 7.88, 0]} material={mats.antiqueBrass}>
        <boxGeometry args={[0.94, 0.08, 0.94]} />
      </mesh>
      <mesh position={[0, 8.04, 0]} material={mats.walnutDark} castShadow>
        <boxGeometry args={[1.08, 0.22, 1.08]} />
      </mesh>
      <mesh position={[0, 8.28, 0]} material={mats.creamMarble} castShadow>
        <boxGeometry args={[1.22, 0.26, 1.22]} />
      </mesh>
    </group>
  );
}

function Chandelier({ position, mats }) {
  const arms = [0, 1, 2, 3, 4, 5, 6, 7];
  return (
    <group position={position}>
      <mesh position={[0, 0.95, 0]} material={mats.antiqueBrass}>
        <cylinderGeometry args={[0.03, 0.04, 1.9, 10]} />
      </mesh>
      <mesh position={[0, 0.08, 0]} material={mats.antiqueBrass}>
        <cylinderGeometry args={[0.16, 0.1, 0.22, 14]} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} material={mats.antiqueBrass}>
        <torusGeometry args={[1.05, 0.038, 12, 36]} />
      </mesh>
      <mesh position={[0, 0.36, 0]} rotation={[Math.PI / 2, 0, 0]} material={mats.antiqueBrass}>
        <torusGeometry args={[0.58, 0.025, 10, 28]} />
      </mesh>
      {arms.map((i) => {
        const angle = (i / arms.length) * Math.PI * 2;
        const x = Math.cos(angle) * 1.05;
        const z = Math.sin(angle) * 1.05;
        return (
          <group key={i} position={[x, 0.12, z]}>
            <mesh position={[0, -0.04, 0]} material={mats.antiqueBrass}>
              <cylinderGeometry args={[0.05, 0.03, 0.08, 10]} />
            </mesh>
            <mesh position={[0, 0.08, 0]}>
              <sphereGeometry args={[0.075, 10, 10]} />
              <meshStandardMaterial color="#fff4dc" emissive="#f4c878" emissiveIntensity={2.0} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

function WallSconce({ position, rotation = [0, 0, 0], mats }) {
  return (
    <group position={position} rotation={rotation}>
      <mesh material={mats.antiqueBrass}>
        <cylinderGeometry args={[0.08, 0.08, 0.04, 12]} />
      </mesh>
      <mesh position={[0, 0.06, 0.1]} material={mats.antiqueBrass}>
        <boxGeometry args={[0.04, 0.04, 0.2]} />
      </mesh>
      <mesh position={[0, 0.16, 0.18]}>
        <sphereGeometry args={[0.08, 12, 12]} />
        <meshStandardMaterial color="#fff3d8" emissive="#f0be6e" emissiveIntensity={1.6} />
      </mesh>
    </group>
  );
}

function MezzanineBalusters({ mats }) {
  const ref = useRef();
  const positions = useMemo(() => {
    const pts = [];
    for (let x = -8.6; x <= 8.6; x += 0.45) {
      pts.push([x, 4.72, -11.82]);
    }
    for (let z = -11.4; z <= 9.6; z += 0.45) {
      pts.push([-8.82, 4.72, z]);
      pts.push([8.82, 4.72, z]);
    }
    return pts;
  }, []);

  useLayoutEffect(() => {
    if (!ref.current) return;
    const dummy = new THREE.Object3D();
    positions.forEach((p, i) => {
      dummy.position.set(...p);
      dummy.updateMatrix();
      ref.current.setMatrixAt(i, dummy.matrix);
    });
    ref.current.instanceMatrix.needsUpdate = true;
  }, [positions]);

  return (
    <instancedMesh ref={ref} args={[null, null, positions.length]} material={mats.walnutDark}>
      <cylinderGeometry args={[0.028, 0.034, 0.72, 8]} />
    </instancedMesh>
  );
}

export function CentralHall() {
  const { map: parquetMap, roughnessMap: parquetRough } = useMemo(
    () => getParquetFloorTextures(),
    []
  );
  const mats = useMemo(() => getLibraryMaterials(), []);

  const pillarPositions = [
    [-6.5, 0, -6.5],
    [6.5, 0, -6.5],
    [-6.5, 0, 6.5],
    [6.5, 0, 6.5],
  ];

  return (
    <group>
      {/* Rich Herringbone/Parquet Floor (22m x 28m) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[22, 28]} />
        <meshStandardMaterial
          map={parquetMap}
          roughnessMap={parquetRough}
          roughness={0.44}
          metalness={0.04}
        />
      </mesh>

      {/* Coffered Ceiling */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 8.5, 0]}>
        <planeGeometry args={[22, 28]} />
        <meshStandardMaterial color="#231711" roughness={0.82} />
      </mesh>
      {[-10, -5, 0, 5, 10].map((z, i) => (
        <mesh key={i} position={[0, 8.26, z]} material={mats.walnutDark}>
          <boxGeometry args={[22, 0.48, 0.42]} />
        </mesh>
      ))}
      {[-6.5, 0, 6.5].map((x, i) => (
        <mesh key={i} position={[x, 8.3, 0]} material={mats.walnutDark}>
          <boxGeometry args={[0.42, 0.4, 28]} />
        </mesh>
      ))}

      {/* Grand Brass Chandeliers */}
      <Chandelier position={[0, 6.65, -2.5]} mats={mats} />
      <Chandelier position={[0, 6.65, 5.5]} mats={mats} />

      {/* Perimeter Walls */}
      <mesh position={[0, 4.25, -14]} material={mats.walnutDark} receiveShadow>
        <boxGeometry args={[22, 8.5, 0.4]} />
      </mesh>
      <mesh position={[-11, 4.25, 0]} material={mats.walnutDark} receiveShadow>
        <boxGeometry args={[0.4, 8.5, 28]} />
      </mesh>
      <mesh position={[11, 4.25, 0]} material={mats.walnutDark} receiveShadow>
        <boxGeometry args={[0.4, 8.5, 28]} />
      </mesh>

      {/* Marble Skirting Boards & Wainscoting Dado Rails */}
      <mesh position={[0, 0.14, -13.78]} material={mats.creamMarble}>
        <boxGeometry args={[21.6, 0.28, 0.08]} />
      </mesh>
      <mesh position={[-10.78, 0.14, 0]} material={mats.creamMarble}>
        <boxGeometry args={[0.08, 0.28, 27.6]} />
      </mesh>
      <mesh position={[10.78, 0.14, 0]} material={mats.creamMarble}>
        <boxGeometry args={[0.08, 0.28, 27.6]} />
      </mesh>

      <mesh position={[0, 1.25, -13.77]} material={mats.walnutMid}>
        <boxGeometry args={[21.6, 0.1, 0.08]} />
      </mesh>
      <mesh position={[-10.77, 1.25, 0]} material={mats.walnutMid}>
        <boxGeometry args={[0.08, 0.1, 27.6]} />
      </mesh>
      <mesh position={[10.77, 1.25, 0]} material={mats.walnutMid}>
        <boxGeometry args={[0.08, 0.1, 27.6]} />
      </mesh>

      {/* Warm Brass Wall Sconces */}
      <WallSconce position={[-10.76, 2.5, -7.5]} rotation={[0, Math.PI / 2, 0]} mats={mats} />
      <WallSconce position={[-10.76, 2.5, 3.5]} rotation={[0, Math.PI / 2, 0]} mats={mats} />
      <WallSconce position={[10.76, 2.5, -7.5]} rotation={[0, -Math.PI / 2, 0]} mats={mats} />
      <WallSconce position={[10.76, 2.5, 3.5]} rotation={[0, -Math.PI / 2, 0]} mats={mats} />
      <WallSconce position={[-5.5, 2.5, -13.76]} mats={mats} />
      <WallSconce position={[5.5, 2.5, -13.76]} mats={mats} />

      {/* 4 Architectural Pillars */}
      {pillarPositions.map((pos, idx) => (
        <Pillar key={idx} position={pos} mats={mats} />
      ))}

      {/* Mezzanine Decks (Y = 4.2m) */}
      <mesh position={[0, 4.2, -12.9]} material={mats.walnutMid} receiveShadow>
        <boxGeometry args={[22, 0.28, 2.2]} />
      </mesh>
      <mesh position={[-9.9, 4.2, -1]} material={mats.walnutMid} receiveShadow>
        <boxGeometry args={[2.2, 0.28, 22]} />
      </mesh>
      <mesh position={[9.9, 4.2, -1]} material={mats.walnutMid} receiveShadow>
        <boxGeometry args={[2.2, 0.28, 22]} />
      </mesh>

      {/* Mezzanine Balusters & Brass Handrails */}
      <MezzanineBalusters mats={mats} />
      <mesh position={[0, 5.1, -11.82]} material={mats.antiqueBrass}>
        <boxGeometry args={[17.64, 0.06, 0.08]} />
      </mesh>
      <mesh position={[-8.82, 5.1, -1]} material={mats.antiqueBrass}>
        <boxGeometry args={[0.08, 0.06, 21.64]} />
      </mesh>
      <mesh position={[8.82, 5.1, -1]} material={mats.antiqueBrass}>
        <boxGeometry args={[0.08, 0.06, 21.64]} />
      </mesh>

      {/* Stepped Twin Staircases with Handrails at (±8.5, 0, -9.2) */}
      {[-8.5, 8.5].map((x, sIdx) => (
        <group key={sIdx} position={[x, 0, -9.2]}>
          {Array.from({ length: 12 }).map((_, step) => (
            <mesh
              key={step}
              position={[0, 0.18 + step * 0.34, -step * 0.35]}
              material={mats.agedOak}
              castShadow
              receiveShadow
            >
              <boxGeometry args={[1.6, 0.18, 0.38]} />
            </mesh>
          ))}
          {[-0.78, 0.78].map((rx, rIdx) => (
            <mesh
              key={rIdx}
              position={[rx, 2.75, -1.9]}
              rotation={[-0.76, 0, 0]}
              material={mats.antiqueBrass}
            >
              <boxGeometry args={[0.05, 0.05, 5.6]} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
}
