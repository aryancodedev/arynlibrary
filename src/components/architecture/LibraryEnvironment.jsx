import { InteractiveBooksGroup } from '../books/InteractiveBooksGroup';
import { BookshelfUnit } from './BookshelfUnit';
import { CentralHall } from './CentralHall';
import { GrandEntrance } from './GrandEntrance';
import { LibraryAisles } from './LibraryAisles';
import { LoungeAndContact } from './LoungeAndContact';
import { ReceptionArea } from './ReceptionArea';

export function LibraryEnvironment({ quality = 'high', onAnchorProject }) {
  const shadowMapSize = quality === 'high' ? 1024 : quality === 'medium' ? 512 : 256;
  return (
    <group>
      {/* Layered Cinematic Illumination (Balanced Highlights & Rich Shadows) */}
      <hemisphereLight args={['#f6ebd8', '#3c291e', 0.95]} />
      <directionalLight
        position={[5, 11, 7]}
        intensity={1.35}
        color="#f7ebd8"
        castShadow={quality === 'high'}
        shadow-mapSize={[shadowMapSize, shadowMapSize]}
        shadow-bias={-0.0004}
      />

      {/* Chandelier & Central Hall Illumination */}
      <pointLight position={[0, 6.1, -2.5]} intensity={34} distance={24} decay={1.55} color="#ffe3b3" />
      <pointLight position={[0, 6.1, 5.5]} intensity={30} distance={24} decay={1.55} color="#ffe3b3" />
      {quality !== 'low' && <pointLight position={[0, 2.5, -3.1]} intensity={10} distance={9} decay={1.75} color="#ffe6bd" />}

      {/* Focused Shelf & Alcove Gallery Lights */}
      {quality !== 'low' && (
        <>
          <pointLight position={[-7.6, 3.2, -2.0]} intensity={15} distance={10} decay={1.65} color="#f5d8a6" />
          <pointLight position={[7.6, 3.2, -2.0]} intensity={15} distance={10} decay={1.65} color="#f5d8a6" />
          <pointLight position={[0, 3.2, -10.8]} intensity={15} distance={10} decay={1.65} color="#f5d8a6" />
          <pointLight position={[-8.0, 2.5, 8.0]} intensity={14} distance={11} decay={1.65} color="#ffc482" />
          <pointLight position={[8.0, 2.6, 8.0]} intensity={13} distance={11} decay={1.65} color="#f5d8a6" />
        </>
      )}

      <GrandEntrance />
      <CentralHall />
      <ReceptionArea quality={quality} onAnchorProject={onAnchorProject} />

      {/* About Me Shelf: West Wall (-10.4, 0, -2.0) facing East (+X) */}
      <BookshelfUnit
        position={[-10.4, 0, -2.0]}
        rotation={[0, Math.PI / 2, 0]}
        width={5.0}
        seedOffset={1}
        hasLadder
      />

      {/* Projects Shelf: East Wall (+10.4, 0, -2.0) facing West (-X) */}
      <BookshelfUnit
        position={[10.4, 0, -2.0]}
        rotation={[0, -Math.PI / 2, 0]}
        width={6.0}
        seedOffset={2}
        hasLadder
      />

      {/* Skills Shelf: North Wall (0, 0, -13.6) facing South (+Z) */}
      <BookshelfUnit
        position={[0, 0, -13.6]}
        rotation={[0, 0, 0]}
        width={6.0}
        seedOffset={3}
        hasLadder
      />

      <LibraryAisles />
      <InteractiveBooksGroup />
      <LoungeAndContact />
    </group>
  );
}
