import { useCallback, useMemo, useRef, useState } from 'react';
import { LibraryCanvas } from './components/canvas/LibraryCanvas';
import { LoadingScreen } from './components/ui/LoadingScreen';
import { NavigationHUD } from './components/ui/NavigationHUD';
import { ReadingLoungeOverlay } from './components/ui/ReadingLoungeOverlay';
import { ReceptionDialogue } from './components/ui/ReceptionDialogue';
import { AudioController } from './systems/AudioController';
import { detectDeviceTier } from './utils/deviceTier';

export default function App() {
  const deviceTier = useMemo(() => detectDeviceTier(), []);
  const [headScreenPos, setHeadScreenPos] = useState(() => ({
    x: typeof window !== 'undefined' ? window.innerWidth / 2 : 640,
    y: typeof window !== 'undefined' ? window.innerHeight * 0.42 : 300,
    visible: true,
  }));
  const lastPosRef = useRef({ x: -1, y: -1, visible: false });

  const handleAnchorProject = useCallback((x, y, visible) => {
    const prev = lastPosRef.current;
    if (
      prev.visible === visible &&
      Math.abs(prev.x - x) < 1.5 &&
      Math.abs(prev.y - y) < 1.5
    ) {
      return;
    }
    lastPosRef.current = { x, y, visible };
    setHeadScreenPos({ x, y, visible });
  }, []);

  if (!deviceTier.webglSupported) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-walnut-950 p-8 text-center text-parchment-100">
        <h1 className="font-serif text-4xl text-brass-400">Royal Archive</h1>
        <p className="mt-4 max-w-md text-sm text-parchment-200/80">
          Your browser or device does not currently support WebGL. Please enable
          hardware acceleration or use a modern browser to enter the 3D library.
        </p>
      </main>
    );
  }

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-[#211A16]">
      <AudioController />
      <LibraryCanvas deviceTier={deviceTier} onAnchorProject={handleAnchorProject} />
      <ReceptionDialogue headPos={headScreenPos} />
      <ReadingLoungeOverlay />
      <NavigationHUD />
      <LoadingScreen />
    </div>
  );
}
