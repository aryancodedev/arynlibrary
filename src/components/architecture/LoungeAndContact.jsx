import { useMemo } from 'react';
import { getLibraryMaterials } from '../../utils/libraryMaterials';

function LeatherArmchair({ position, rotation = [0, 0, 0], mats }) {
  return (
    <group position={position} rotation={rotation}>
      {/* Turned Walnut Legs */}
      {[
        [-0.38, 0.1, -0.36],
        [0.38, 0.1, -0.36],
        [-0.38, 0.1, 0.36],
        [0.38, 0.1, 0.36],
      ].map((leg, i) => (
        <mesh key={i} position={leg} material={mats.walnutDark} castShadow>
          <cylinderGeometry args={[0.035, 0.025, 0.2, 10]} />
        </mesh>
      ))}
      {/* Cushioned Seat */}
      <mesh position={[0, 0.32, 0.02]} material={mats.burgundyLeather} castShadow receiveShadow>
        <boxGeometry args={[0.88, 0.24, 0.84]} />
      </mesh>
      {/* Tufted Backrest */}
      <mesh position={[0, 0.72, -0.34]} rotation={[-0.08, 0, 0]} material={mats.burgundyLeather} castShadow receiveShadow>
        <boxGeometry args={[0.92, 0.68, 0.22]} />
      </mesh>
      {/* Armrests */}
      {[-0.4, 0.4].map((ax, i) => (
        <mesh key={i} position={[ax, 0.5, 0.02]} material={mats.burgundyLeather} castShadow>
          <boxGeometry args={[0.16, 0.32, 0.82]} />
        </mesh>
      ))}
    </group>
  );
}

export function LoungeAndContact() {
  const mats = useMemo(() => getLibraryMaterials(), []);

  return (
    <group>
      {/* Reading Lounge (Southwest: -8.0, 0, +8.0) */}
      <group position={[-8.0, 0, 8.0]}>
        {/* Bordered Burgundy & Brass Area Rug */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]} receiveShadow>
          <planeGeometry args={[5.4, 5.4]} />
          <meshStandardMaterial color="#4c181e" roughness={0.92} />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.013, 0]}>
          <ringGeometry args={[2.1, 2.26, 4]} />
          <meshStandardMaterial color="#A88955" roughness={0.78} />
        </mesh>

        {/* Two Leather Club Armchairs */}
        <LeatherArmchair position={[-0.95, 0, -0.7]} rotation={[0, 0.55, 0]} mats={mats} />
        <LeatherArmchair position={[-0.95, 0, 1.05]} rotation={[0, 2.55, 0]} mats={mats} />

        {/* Mahogany Side Table, Table Lamp, Gramophone & Book Stack */}
        <group position={[0.65, 0, -0.2]}>
          <mesh position={[0, 0.66, 0]} material={mats.mahogany} castShadow receiveShadow>
            <cylinderGeometry args={[0.52, 0.52, 0.05, 24]} />
          </mesh>
          <mesh position={[0, 0.33, 0]} material={mats.walnutDark} castShadow>
            <cylinderGeometry args={[0.07, 0.16, 0.64, 14]} />
          </mesh>
          {/* Brass Gramophone */}
          <mesh position={[-0.1, 0.75, 0.06]} material={mats.walnutDark} castShadow>
            <boxGeometry args={[0.36, 0.13, 0.36]} />
          </mesh>
          <mesh position={[-0.12, 0.96, -0.02]} rotation={[0.55, 0.3, 0]} material={mats.antiqueBrass}>
            <coneGeometry args={[0.21, 0.32, 20, 1, true]} />
          </mesh>
          {/* Book Stack on Table */}
          <mesh position={[0.22, 0.71, -0.1]} material={mats.forestLeather} castShadow>
            <boxGeometry args={[0.24, 0.045, 0.18]} />
          </mesh>
          <mesh position={[0.21, 0.755, -0.09]} rotation={[0, 0.18, 0]} material={mats.navyLeather} castShadow>
            <boxGeometry args={[0.22, 0.04, 0.17]} />
          </mesh>
        </group>

        {/* Carved Walnut & Marble Fireplace / Hearth on West Wall */}
        <group position={[-2.75, 0, 0]}>
          <mesh position={[0, 0.78, 0]} material={mats.walnutDark} castShadow receiveShadow>
            <boxGeometry args={[0.54, 1.56, 2.3]} />
          </mesh>
          <mesh position={[0.04, 1.58, 0]} material={mats.walnutMid} castShadow>
            <boxGeometry args={[0.64, 0.12, 2.5]} />
          </mesh>
          <mesh position={[0.26, 0.04, 0]} material={mats.creamMarble} receiveShadow>
            <boxGeometry args={[0.55, 0.08, 2.1]} />
          </mesh>
          <mesh position={[0.24, 0.48, 0]}>
            <boxGeometry args={[0.1, 0.78, 1.25]} />
            <meshStandardMaterial color="#ff9d42" emissive="#d96b27" emissiveIntensity={1.5} />
          </mesh>
        </group>
      </group>

      {/* Contact Alcove (Southeast: +8.0, 0, +8.0) */}
      <group position={[8.0, 0, 8.0]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]} receiveShadow>
          <planeGeometry args={[4.6, 4.6]} />
          <meshStandardMaterial color="#1c2739" roughness={0.9} />
        </mesh>

        {/* Carved Mahogany Partner's Writing Desk */}
        <mesh position={[0, 0.74, 0]} material={mats.mahogany} castShadow receiveShadow>
          <boxGeometry args={[1.95, 0.08, 1.08]} />
        </mesh>
        {/* Drawer Pedestals */}
        {[-0.68, 0.68].map((px, i) => (
          <group key={i} position={[px, 0.36, 0]}>
            <mesh material={mats.walnutMid} castShadow receiveShadow>
              <boxGeometry args={[0.48, 0.68, 0.92]} />
            </mesh>
            <mesh position={[0, 0.16, 0.47]} material={mats.antiqueBrass}>
              <boxGeometry args={[0.14, 0.03, 0.02]} />
            </mesh>
            <mesh position={[0, -0.14, 0.47]} material={mats.antiqueBrass}>
              <boxGeometry args={[0.14, 0.03, 0.02]} />
            </mesh>
          </group>
        ))}

        {/* Forest-Green Leather Blotter & Correspondence Ledger */}
        <mesh position={[0, 0.785, 0.05]} material={mats.forestLeather}>
          <boxGeometry args={[0.88, 0.014, 0.56]} />
        </mesh>
        <mesh position={[0, 0.805, 0.05]} material={mats.parchment}>
          <boxGeometry args={[0.46, 0.03, 0.34]} />
        </mesh>

        {/* Brass Desktop Globe & Lamp */}
        <group position={[-0.65, 0.78, -0.22]}>
          <mesh position={[0, 0.08, 0]} material={mats.antiqueBrass}>
            <cylinderGeometry args={[0.04, 0.08, 0.16, 12]} />
          </mesh>
          <mesh position={[0, 0.22, 0]} material={mats.agedOak}>
            <sphereGeometry args={[0.11, 16, 16]} />
          </mesh>
        </group>

        <group position={[0.64, 0.78, -0.24]}>
          <mesh position={[0, 0.14, 0]} material={mats.antiqueBrass}>
            <cylinderGeometry args={[0.028, 0.09, 0.28, 12]} />
          </mesh>
          <mesh position={[0, 0.31, 0]}>
            <coneGeometry args={[0.16, 0.13, 16]} />
            <meshStandardMaterial color="#1E3A2F" emissive="#C5A36A" emissiveIntensity={0.45} roughness={0.35} />
          </mesh>
        </group>
      </group>
    </group>
  );
}
