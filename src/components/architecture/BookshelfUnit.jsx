import { useLayoutEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { getLibraryMaterials } from '../../utils/libraryMaterials';
import { useLibraryStore } from '../../store/useLibraryStore';
import { QUALITY_PROFILES } from '../../utils/deviceTier';

const CURATED_PALETTE = [
  '#5C1D24', // Burgundy
  '#1E3A2F', // Forest green
  '#4A151B', // Ox-blood red
  '#1B3B3B', // Dark teal
  '#5E3A24', // Antique brown
  '#1E2C42', // Muted navy
  '#A67B51', // Tan leather
  '#D9CCB4', // Cream parchment cloth
];

function seededRandom(seed) {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

export function BookshelfUnit({
  position,
  rotation = [0, 0, 0],
  width = 5.0,
  height = 4.2,
  depth = 0.8,
  seedOffset = 1,
  hasLadder = false,
  doubleSided = false,
}) {
  const bookMeshRef = useRef();
  const bandMeshRef = useRef();
  const plateMeshRef = useRef();
  const mats = useMemo(() => getLibraryMaterials(), []);
  const qualityLevel = useLibraryStore((s) => s.qualityLevel);
  const profile = QUALITY_PROFILES[qualityLevel] || QUALITY_PROFILES.medium;
  const shelfLevels = useMemo(
    () => (qualityLevel === 'low' ? [0.42, 2.22] : [0.42, 1.32, 2.22, 3.12]),
    [qualityLevel]
  );

  const bookLayout = useMemo(() => {
    const items = [];
    const sides = doubleSided && qualityLevel !== 'low' ? [1, -1] : [1];
    let idx = 0;

    sides.forEach((sideSign) => {
      shelfLevels.forEach((shelfY) => {
        let cursorX = -width / 2 + 0.34;
        const endX = width / 2 - 0.34;

        while (cursorX < endX - 0.12) {
          const r1 = seededRandom(seedOffset * 100 + idx * 7 + 1);
          const r2 = seededRandom(seedOffset * 100 + idx * 7 + 2);
          const r3 = seededRandom(seedOffset * 100 + idx * 7 + 3);
          const r4 = seededRandom(seedOffset * 100 + idx * 7 + 4);

          if (profile.shelfDensity < 1 && r1 > profile.shelfDensity) {
            cursorX += 0.16;
            idx++;
            continue;
          }

          const zBase = sideSign * (doubleSided ? depth * 0.24 : 0.08);

          if (r4 > 0.87 && cursorX < endX - 0.5) {
            const stackCount = 3;
            const bookW = 0.33;
            for (let s = 0; s < stackCount; s++) {
              const thickness = 0.055 + r1 * 0.022;
              const colorHex =
                CURATED_PALETTE[Math.floor((r2 + s * 0.31) * 11) % CURATED_PALETTE.length];
              items.push({
                pos: [
                  cursorX + bookW / 2,
                  shelfY + 0.042 + s * (thickness + 0.004),
                  zBase + sideSign * (s % 2) * 0.015,
                ],
                rot: [0, (r3 - 0.5) * 0.14, Math.PI / 2],
                scale: [thickness, bookW, 0.22],
                color: colorHex,
                isStacked: true,
                sideSign,
              });
            }
            cursorX += bookW + 0.1;
            idx++;
            continue;
          }

          if (r4 < 0.07) {
            cursorX += 0.13;
            idx++;
            continue;
          }

          const bookW = 0.05 + r1 * 0.048;
          const bookH = 0.43 + r2 * 0.23;
          const bookD = doubleSided ? 0.22 + r3 * 0.05 : 0.25 + r3 * 0.07;
          const colorHex = CURATED_PALETTE[Math.floor(r3 * 19) % CURATED_PALETTE.length];
          const leanZ = r4 > 0.8 && cursorX > endX - 0.36 ? -0.09 : 0;

          items.push({
            pos: [
              cursorX + bookW / 2,
              shelfY + bookH / 2 + 0.022,
              zBase + sideSign * (r1 - 0.5) * 0.035,
            ],
            rot: [0, 0, leanZ],
            scale: [bookW, bookH, bookD],
            color: colorHex,
            isStacked: false,
            sideSign,
          });

          cursorX += bookW + 0.012;
          idx++;
        }
      });
    });

    return items;
  }, [width, depth, seedOffset, doubleSided, qualityLevel, profile.shelfDensity, shelfLevels]);

  useLayoutEffect(() => {
    if (!bookMeshRef.current || !bandMeshRef.current || !plateMeshRef.current) return;
    const dummy = new THREE.Object3D();
    const color = new THREE.Color();

    bookLayout.forEach((b, i) => {
      dummy.position.set(...b.pos);
      dummy.rotation.set(...b.rot);
      dummy.scale.set(...b.scale);
      dummy.updateMatrix();
      bookMeshRef.current.setMatrixAt(i, dummy.matrix);
      bookMeshRef.current.setColorAt(i, color.set(b.color));

      const spineZ = b.pos[2] + b.sideSign * (b.scale[2] * 0.506);

      dummy.position.set(
        b.pos[0],
        b.pos[1] - (b.isStacked ? 0 : b.scale[1] * 0.22),
        spineZ
      );
      dummy.rotation.set(...b.rot);
      dummy.scale.set(b.scale[0] * 0.86, 0.022, 0.014);
      dummy.updateMatrix();
      bandMeshRef.current.setMatrixAt(i, dummy.matrix);

      dummy.position.set(
        b.pos[0],
        b.pos[1] + (b.isStacked ? 0 : b.scale[1] * 0.2),
        spineZ
      );
      dummy.rotation.set(...b.rot);
      dummy.scale.set(b.scale[0] * 0.84, 0.055, 0.014);
      dummy.updateMatrix();
      plateMeshRef.current.setMatrixAt(i, dummy.matrix);
    });

    bookMeshRef.current.instanceMatrix.needsUpdate = true;
    if (bookMeshRef.current.instanceColor) {
      bookMeshRef.current.instanceColor.needsUpdate = true;
    }
    bandMeshRef.current.instanceMatrix.needsUpdate = true;
    plateMeshRef.current.instanceMatrix.needsUpdate = true;
  }, [bookLayout]);

  return (
    <group position={position} rotation={rotation}>
      {/* Center or Back Divider Panel */}
      <mesh
        position={[0, height / 2, doubleSided ? 0 : -depth / 2 + 0.04]}
        material={mats.walnutDark}
        receiveShadow
      >
        <boxGeometry args={[width - 0.1, height - 0.2, 0.05]} />
      </mesh>

      {/* Base Plinth & Layered Crown Moulding */}
      <mesh position={[0, 0.18, doubleSided ? 0 : 0.02]} material={mats.walnutDark} castShadow receiveShadow>
        <boxGeometry args={[width + 0.14, 0.36, depth + 0.08]} />
      </mesh>
      <mesh position={[0, height - 0.12, doubleSided ? 0 : 0.04]} material={mats.walnutDark} castShadow receiveShadow>
        <boxGeometry args={[width + 0.22, 0.24, depth + 0.14]} />
      </mesh>
      <mesh position={[0, height - 0.25, doubleSided ? 0 : 0.04]} material={mats.walnutMid}>
        <boxGeometry args={[width + 0.12, 0.08, depth + 0.08]} />
      </mesh>

      {/* Side Pilasters with Brass End-Cap Accents */}
      {[-width / 2 + 0.08, width / 2 - 0.08].map((x, i) => (
        <group key={i} position={[x, height / 2, 0]}>
          <mesh material={mats.walnutMid} castShadow receiveShadow>
            <boxGeometry args={[0.16, height - 0.2, depth]} />
          </mesh>
          <mesh position={[0, 1.15, 0]} material={mats.antiqueBrass}>
            <boxGeometry args={[0.18, 0.04, depth + 0.02]} />
          </mesh>
          <mesh position={[0, -1.15, 0]} material={mats.antiqueBrass}>
            <boxGeometry args={[0.18, 0.04, depth + 0.02]} />
          </mesh>
        </group>
      ))}

      {/* Horizontal Shelf Planks */}
      {shelfLevels.map((y, i) => (
        <mesh key={i} position={[0, y, doubleSided ? 0 : 0.02]} material={mats.walnutMid} castShadow receiveShadow>
          <boxGeometry args={[width - 0.2, 0.048, depth - 0.04]} />
        </mesh>
      ))}

      {/* Brass Nameplate(s) & Integrated Warm Shelf Light Strips */}
      <mesh position={[0, height - 0.12, depth / 2 + 0.11]} material={mats.antiqueBrass}>
        <boxGeometry args={[1.25, 0.12, 0.022]} />
      </mesh>
      <mesh position={[0, height - 0.28, depth / 2 - 0.06]}>
        <boxGeometry args={[width - 0.4, 0.02, 0.04]} />
        <meshStandardMaterial color="#fff1d6" emissive="#f4c57a" emissiveIntensity={1.4} />
      </mesh>

      {doubleSided && (
        <>
          <mesh position={[0, height - 0.12, -depth / 2 - 0.11]} material={mats.antiqueBrass}>
            <boxGeometry args={[1.25, 0.12, 0.022]} />
          </mesh>
          <mesh position={[0, height - 0.28, -depth / 2 + 0.06]}>
            <boxGeometry args={[width - 0.4, 0.02, 0.04]} />
            <meshStandardMaterial color="#fff1d6" emissive="#f4c57a" emissiveIntensity={1.4} />
          </mesh>
        </>
      )}

      {/* Optional Rolling Wooden Library Ladder */}
      {hasLadder && qualityLevel !== 'low' && (
        <group position={[width * 0.26, 0, depth / 2 + 0.34]} rotation={[-0.14, 0, 0]}>
          {[-0.2, 0.2].map((lx, i) => (
            <mesh key={i} position={[lx, (height - 0.4) / 2, 0]} material={mats.agedOak} castShadow>
              <boxGeometry args={[0.045, height - 0.4, 0.06]} />
            </mesh>
          ))}
          {Array.from({ length: 9 }).map((_, r) => (
            <mesh
              key={r}
              position={[0, 0.35 + r * 0.38, 0]}
              rotation={[0, 0, Math.PI / 2]}
              material={mats.antiqueBrass}
              castShadow
            >
              <cylinderGeometry args={[0.015, 0.015, 0.4, 8]} />
            </mesh>
          ))}
        </group>
      )}

      {/* Curated Leather & Cloth Books */}
      <instancedMesh
        ref={bookMeshRef}
        args={[null, null, bookLayout.length]}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial roughness={0.56} metalness={0.04} />
      </instancedMesh>

      {/* Gold Spine Bands & Title Plates */}
      <instancedMesh ref={bandMeshRef} args={[null, null, bookLayout.length]} material={mats.antiqueBrass}>
        <boxGeometry args={[1, 1, 1]} />
      </instancedMesh>
      <instancedMesh ref={plateMeshRef} args={[null, null, bookLayout.length]} material={mats.antiqueBrass}>
        <boxGeometry args={[1, 1, 1]} />
      </instancedMesh>
    </group>
  );
}
