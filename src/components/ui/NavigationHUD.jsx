import { AnimatePresence, motion } from 'motion/react';
import { useLibraryStore } from '../../store/useLibraryStore';

export function NavigationHUD() {
  const location = useLibraryStore((s) => s.location);
  const navigationStatus = useLibraryStore((s) => s.navigationStatus);
  const animationStatus = useLibraryStore((s) => s.animationStatus);
  const selectedBookId = useLibraryStore((s) => s.selectedBookId);
  const reducedMotion = useLibraryStore((s) => s.reducedMotion);
  const navigateTo = useLibraryStore((s) => s.navigateTo);
  const skipTour = useLibraryStore((s) => s.skipTour);
  const setReducedMotion = useLibraryStore((s) => s.setReducedMotion);
  const music = useLibraryStore((s) => s.music);
  const updateMusic = useLibraryStore((s) => s.updateMusic);

  const isLocked = navigationStatus !== 'idle' || animationStatus !== 'idle' || Boolean(selectedBookId);
  const isAtShelf = ['about', 'projects', 'skills', 'contact'].includes(location) && !isLocked;
  const showSkip =
    location === 'entrance' ||
    (location === 'reception' && navigationStatus === 'traveling');

  return (
    <div className="pointer-events-none fixed inset-0 z-40">
      {/* Discreet Top Controls */}
      <div className="flex items-center justify-between p-4 md:p-6">
        <div className="pointer-events-auto flex items-center gap-3">
          {location !== 'entrance' && location !== 'reception' && (
            <button
              type="button"
              disabled={isLocked}
              onClick={() => navigateTo('reception')}
              className="rounded-lg border border-[#38271F]/60 bg-[#F1E8D8]/92 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.16em] text-[#2A1C16] shadow-sm transition hover:border-[#A88955] hover:bg-[#F1E8D8] disabled:opacity-50"
            >
              Return to Reception
            </button>
          )}
        </div>

        {isAtShelf && (
          <div className="rounded-lg border border-[#38271F]/40 bg-[#F1E8D8]/90 px-4 py-1.5 font-serif text-sm italic text-[#2A1C16] shadow-sm">
            Select a volume to read
          </div>
        )}

        <div className="pointer-events-auto flex items-center gap-3">
          <div className="flex items-center gap-2 rounded-lg border border-[#38271F]/55 bg-[#2A1C16]/75 px-2.5 py-1.5 text-[#E5D7BE] shadow-sm" aria-label="Music controls">
            <button
              type="button"
              onClick={() => updateMusic({ isPlaying: !music.isPlaying })}
              aria-label={music.isPlaying ? 'Pause music' : 'Play music'}
              className="font-sans text-[11px] font-semibold transition hover:text-[#C5A36A]"
            >
              {music.isPlaying ? '❚❚' : '▶'}
            </button>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={music.volume}
              onChange={(event) => updateMusic({ volume: Number(event.target.value) })}
              aria-label="Music volume"
              className="w-16 accent-[#C5A36A] md:w-20"
            />
          </div>

          {showSkip && (
            <button
              type="button"
              onClick={skipTour}
              className="rounded-lg border border-[#A88955]/45 bg-[#2A1C16]/75 px-3.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.18em] text-[#E5D7BE] transition hover:border-[#A88955] hover:text-[#F1E8D8]"
            >
              Skip Entrance
            </button>
          )}

          <button
            type="button"
            onClick={() => setReducedMotion(!reducedMotion)}
            aria-pressed={reducedMotion}
            className="rounded-lg border border-[#38271F]/55 bg-[#2A1C16]/70 px-3 py-1.5 text-[10px] uppercase tracking-[0.15em] text-[#E5D7BE]/80 transition hover:border-[#A88955] hover:text-[#F1E8D8]"
          >
            {reducedMotion ? 'Motion: Reduced' : 'Motion: Full'}
          </button>
        </div>
      </div>

      {/* Minimal Centered Entrance Action — No Card, No Backdrop */}
      <AnimatePresence>
        {location === 'entrance' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="pointer-events-none fixed inset-0 flex items-center justify-center"
          >
            <button
              type="button"
              disabled={isLocked}
              onClick={() => navigateTo('reception')}
              className="group pointer-events-auto relative px-4 py-2 text-center focus:outline-none disabled:opacity-50"
            >
              <span className="block font-sans text-xs font-medium uppercase tracking-[0.32em] text-[#F1E8D8] drop-shadow-[0_2px_10px_rgba(20,12,8,0.85)] transition-colors duration-300 group-hover:text-[#A88955] md:text-sm">
                Enter the Library
              </span>
              <span
                aria-hidden="true"
                className="mx-auto mt-2 block h-px w-10 bg-[#A88955]/70 transition-all duration-300 group-hover:w-full group-hover:bg-[#A88955]"
              />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
