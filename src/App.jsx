import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { LibraryCanvas } from './components/canvas/LibraryCanvas';
import { LoadingScreen } from './components/ui/LoadingScreen';
import { NavigationHUD } from './components/ui/NavigationHUD';
import { ReadingLoungeOverlay } from './components/ui/ReadingLoungeOverlay';
import { ReceptionDialogue } from './components/ui/ReceptionDialogue';
import { AudioController } from './systems/AudioController';
import { detectDeviceTier } from './utils/deviceTier';
import { useLibraryStore } from './store/useLibraryStore';

const SITE_LINKS = [
  { label: 'GitHub', href: 'https://github.com/aryancodedev' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/aryanthakur2307/' },
  { label: 'Email', href: 'mailto:aryanthakur2307@gmail.com' },
];
const COPYRIGHT_YEAR = new Date().getFullYear();

function NotFoundPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-walnut-950 px-6 text-center text-parchment-100">
      <p className="font-sans text-xs uppercase tracking-[0.25em] text-brass-400">404 / Folio missing</p>
      <h1 className="mt-4 font-serif text-5xl text-parchment-50">This page is not in the archive.</h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-parchment-200/80">
        The address may be outdated or the requested folio may have moved.
      </p>
      <a href="/" className="mt-7 rounded-md bg-brass-500 px-5 py-2.5 text-sm font-medium text-parchment-50 transition hover:bg-brass-400">
        Return to the archive
      </a>
    </main>
  );
}

function SiteFooter() {
  return (
    <footer className="safe-area-bottom pointer-events-auto fixed inset-x-0 bottom-0 z-40 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 bg-[#1b120e]/75 px-3 py-1.5 text-[9px] text-[#E5D7BE]/75 backdrop-blur-sm sm:justify-between sm:px-5">
      <span>© {COPYRIGHT_YEAR} Aryan Thakur</span>
      <nav aria-label="Footer links" className="flex items-center gap-3">
        {SITE_LINKS.map((link) => (
          <a key={link.label} href={link.href} target={link.href.startsWith('http') ? '_blank' : undefined} rel={link.href.startsWith('http') ? 'noreferrer' : undefined} className="transition hover:text-[#F1E8D8]">
            {link.label}
          </a>
        ))}
      </nav>
    </footer>
  );
}

export default function App() {
  const deviceTier = useMemo(() => detectDeviceTier(), []);
  const [headScreenPos, setHeadScreenPos] = useState(() => ({
    x: typeof window !== 'undefined' ? window.innerWidth / 2 : 640,
    y: typeof window !== 'undefined' ? window.innerHeight * 0.42 : 300,
    visible: true,
  }));
  const lastPosRef = useRef({ x: -1, y: -1, visible: false });

  const location = useLibraryStore((s) => s.location);
  const setQualityLevel = useLibraryStore((s) => s.setQualityLevel);

  useEffect(() => {
    setQualityLevel(deviceTier.quality);
  }, [deviceTier.quality, setQualityLevel]);

  useEffect(() => {
    const titles = {
      entrance: 'Royal Archive — Aryan Thakur',
      reception: 'Welcome — Royal Archive',
      about: 'About Aryan — Royal Archive',
      projects: 'Projects — Royal Archive',
      skills: 'Skills & Expertise — Royal Archive',
      contact: 'Contact — Royal Archive',
      music: 'Reading Lounge — Royal Archive',
    };
    document.title = titles[location] || 'Royal Archive — Aryan Thakur';
  }, [location]);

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

  if (typeof window !== 'undefined' && window.location.pathname !== '/') {
    return <NotFoundPage />;
  }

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
    <div className="relative h-[100dvh] min-h-[100svh] w-screen overflow-hidden bg-[#211A16]">
      <AudioController />
      <LibraryCanvas deviceTier={deviceTier} onAnchorProject={handleAnchorProject} />
      <ReceptionDialogue headPos={headScreenPos} />
      <ReadingLoungeOverlay />
      <NavigationHUD />
      <LoadingScreen />
      <SiteFooter />
    </div>
  );
}
