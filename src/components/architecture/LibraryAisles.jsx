import { BookshelfUnit } from './BookshelfUnit';
import { useLibraryStore } from '../../store/useLibraryStore';

export function LibraryAisles() {
  const qualityLevel = useLibraryStore((s) => s.qualityLevel);
  return (
    <group>
      {/* ===================================================================
          CENTRAL HALL FREESTANDING DOUBLE-SIDED PARALLEL ROWS (12+ UNITS)
          =================================================================== */}

      {/* South-Central Parallel Rows (Z = +6.6 and Z = +3.2) — Visible on Entry, Clear of Lounge/Contact */}
      <BookshelfUnit
        position={[-3.8, 0, 6.6]}
        rotation={[0, 0, 0]}
        width={3.2}
        height={3.9}
        depth={0.9}
        seedOffset={61}
        doubleSided
      />
      <BookshelfUnit
        position={[-3.8, 0, 3.2]}
        rotation={[0, 0, 0]}
        width={3.2}
        height={3.9}
        depth={0.9}
        seedOffset={62}
        doubleSided
        hasLadder
      />
      <BookshelfUnit
        position={[3.8, 0, 6.6]}
        rotation={[0, 0, 0]}
        width={3.2}
        height={3.9}
        depth={0.9}
        seedOffset={63}
        doubleSided
      />
      <BookshelfUnit
        position={[3.8, 0, 3.2]}
        rotation={[0, 0, 0]}
        width={3.2}
        height={3.9}
        depth={0.9}
        seedOffset={64}
        doubleSided
        hasLadder
      />

      {/* Outer Central Hall Double-Sided Rows (X = ±7.4, Z = +2.2) */}
      <BookshelfUnit
        position={[-7.4, 0, 2.2]}
        rotation={[0, 0, 0]}
        width={3.0}
        height={3.9}
        depth={0.9}
        seedOffset={65}
        doubleSided
      />
      <BookshelfUnit
        position={[7.4, 0, 2.2]}
        rotation={[0, 0, 0]}
        width={3.0}
        height={3.9}
        depth={0.9}
        seedOffset={66}
        doubleSided
      />

      {/* West Wing Aisle — Freestanding Double-Sided Rows (Z = -2.0) */}
      <BookshelfUnit
        position={[-4.6, 0, -0.35]}
        rotation={[0, 0, 0]}
        width={2.5}
        height={3.9}
        depth={0.85}
        seedOffset={11}
        doubleSided
      />
      <BookshelfUnit
        position={[-7.6, 0, -0.35]}
        rotation={[0, 0, 0]}
        width={2.6}
        height={4.0}
        depth={0.85}
        seedOffset={12}
        doubleSided
      />
      <BookshelfUnit
        position={[-4.6, 0, -3.65]}
        rotation={[0, 0, 0]}
        width={2.5}
        height={4.0}
        depth={0.85}
        seedOffset={13}
        doubleSided
      />
      <BookshelfUnit
        position={[-7.6, 0, -3.65]}
        rotation={[0, 0, 0]}
        width={2.6}
        height={3.9}
        depth={0.85}
        seedOffset={14}
        doubleSided
        hasLadder
      />
      {qualityLevel !== 'low' && <pointLight position={[-5.2, 3.1, -2.0]} intensity={11} distance={9} decay={1.65} color="#f5d8a6" />}

      {/* East Wing Aisle — Freestanding Double-Sided Rows (Z = -2.0) */}
      <BookshelfUnit
        position={[4.6, 0, -3.65]}
        rotation={[0, 0, 0]}
        width={2.5}
        height={4.0}
        depth={0.85}
        seedOffset={21}
        doubleSided
      />
      <BookshelfUnit
        position={[7.6, 0, -3.65]}
        rotation={[0, 0, 0]}
        width={2.6}
        height={4.1}
        depth={0.85}
        seedOffset={22}
        doubleSided
        hasLadder
      />
      <BookshelfUnit
        position={[4.6, 0, -0.35]}
        rotation={[0, 0, 0]}
        width={2.5}
        height={3.9}
        depth={0.85}
        seedOffset={23}
        doubleSided
      />
      <BookshelfUnit
        position={[7.6, 0, -0.35]}
        rotation={[0, 0, 0]}
        width={2.6}
        height={4.0}
        depth={0.85}
        seedOffset={24}
        doubleSided
      />
      {qualityLevel !== 'low' && <pointLight position={[5.2, 3.1, -2.0]} intensity={11} distance={9} decay={1.65} color="#f5d8a6" />}

      {/* North Wing Aisle — Freestanding Double-Sided Rows (X = 0, Visible Behind Reception) */}
      <BookshelfUnit
        position={[-2.6, 0, -7.2]}
        rotation={[0, Math.PI / 2, 0]}
        width={2.7}
        height={4.1}
        depth={0.85}
        seedOffset={31}
        doubleSided
      />
      <BookshelfUnit
        position={[-2.6, 0, -10.4]}
        rotation={[0, Math.PI / 2, 0]}
        width={2.8}
        height={4.1}
        depth={0.85}
        seedOffset={32}
        doubleSided
      />
      <BookshelfUnit
        position={[2.6, 0, -7.2]}
        rotation={[0, Math.PI / 2, 0]}
        width={2.7}
        height={4.1}
        depth={0.85}
        seedOffset={33}
        doubleSided
      />
      <BookshelfUnit
        position={[2.6, 0, -10.4]}
        rotation={[0, Math.PI / 2, 0]}
        width={2.8}
        height={4.1}
        depth={0.85}
        seedOffset={34}
        doubleSided
        hasLadder
      />
      {qualityLevel !== 'low' && <pointLight position={[0, 3.2, -8.5]} intensity={12} distance={9} decay={1.65} color="#f5d8a6" />}

      {/* Southeast Contact Passage (Z = +8.0, X = +4.4) */}
      <BookshelfUnit
        position={[4.4, 0, 5.9]}
        rotation={[0, 0, 0]}
        width={2.4}
        height={3.4}
        depth={0.8}
        seedOffset={41}
        doubleSided
      />
      <BookshelfUnit
        position={[4.4, 0, 10.1]}
        rotation={[0, 0, 0]}
        width={2.4}
        height={3.4}
        depth={0.8}
        seedOffset={42}
        doubleSided
      />

      {/* Upper Mezzanine Gallery Shelves (Y = 4.34m) */}
      <BookshelfUnit
        position={[-5.8, 4.34, -13.6]}
        rotation={[0, 0, 0]}
        width={4.8}
        height={3.4}
        depth={0.65}
        seedOffset={71}
      />
      <BookshelfUnit
        position={[0, 4.34, -13.6]}
        rotation={[0, 0, 0]}
        width={5.6}
        height={3.4}
        depth={0.65}
        seedOffset={72}
      />
      <BookshelfUnit
        position={[5.8, 4.34, -13.6]}
        rotation={[0, 0, 0]}
        width={4.8}
        height={3.4}
        depth={0.65}
        seedOffset={73}
      />
      <BookshelfUnit
        position={[-10.5, 4.34, -2.0]}
        rotation={[0, Math.PI / 2, 0]}
        width={5.6}
        height={3.4}
        depth={0.65}
        seedOffset={74}
      />
      <BookshelfUnit
        position={[10.5, 4.34, -2.0]}
        rotation={[0, -Math.PI / 2, 0]}
        width={5.6}
        height={3.4}
        depth={0.65}
        seedOffset={75}
      />
    </group>
  );
}
