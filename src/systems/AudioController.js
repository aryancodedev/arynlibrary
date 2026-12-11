import { useEffect, useRef } from 'react';
import { useLibraryStore } from '../store/useLibraryStore';

/**
 * Persistent audio controller mounted at the application root.
 * Decoupled from the 3D scene so playback survives camera transitions.
 */
export function AudioController() {
  const audioRef = useRef(null);
  const music = useLibraryStore((s) => s.music);

  useEffect(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio();
      audioRef.current.loop = true;
    }
    const audio = audioRef.current;
    audio.volume = music.volume;

    if (music.isPlaying && music.trackId) {
      audio.play().catch(() => {
        // Autoplay blocked until explicit user interaction
      });
    } else {
      audio.pause();
    }
  }, [music.isPlaying, music.trackId, music.volume]);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  return null;
}
