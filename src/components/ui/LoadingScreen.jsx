import { useProgress } from '@react-three/drei';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';

export function LoadingScreen() {
  const { active, progress, total } = useProgress();
  const [initialLoadComplete, setInitialLoadComplete] = useState(false);

  useEffect(() => {
    if (!active && total > 0 && progress >= 100) {
      setInitialLoadComplete(true);
    }
  }, [active, progress, total]);

  // drei's global LoadingManager also observes textures opened later by the
  // visitor. Only the first library load should use the full-screen gate.
  const isVisible =
    !initialLoadComplete && (active || (total > 0 && progress < 100));

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-walnut-950 text-parchment-100"
          role="status"
          aria-live="polite"
        >
          <p className="font-serif text-3xl tracking-wide text-brass-400 md:text-4xl">
            Royal Archive
          </p>
          <p className="mt-2 text-xs uppercase tracking-[0.25em] text-parchment-200/70">
            Preparing the Library
          </p>
          <div className="mt-6 h-px w-48 overflow-hidden bg-walnut-800">
            <div
              className="h-full bg-brass-400 transition-all duration-300"
              style={{ width: `${Math.round(progress)}%` }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
