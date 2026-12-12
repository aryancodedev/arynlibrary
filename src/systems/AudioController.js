import { useEffect, useRef } from 'react';
import { LOUNGE_TRACKS } from '../data/booksData';
import { useLibraryStore } from '../store/useLibraryStore';

/**
 * Persistent audio controller mounted at the application root.
 * Decoupled from the 3D scene so playback survives camera transitions.
 */
export function AudioController() {
  const audioRef = useRef(null);
  const location = useLibraryStore((s) => s.location);
  const previousLocation = useLibraryStore((s) => s.previousLocation);
  const music = useLibraryStore((s) => s.music);
  const updateMusic = useLibraryStore((s) => s.updateMusic);

  useEffect(() => {
    // Select the first track without downloading or autoplaying it. Mobile
    // browsers commonly block autoplay and should not pay the audio cost
    // before the visitor opens the Reading Lounge.
    updateMusic({ currentTrackId: LOUNGE_TRACKS[0].id, isPlaying: false });
  }, [updateMusic]);

  useEffect(() => {
    if (location === 'music' && previousLocation !== 'music' && music.currentTrackId !== LOUNGE_TRACKS[0].id) {
      updateMusic({ currentTrackId: LOUNGE_TRACKS[0].id, isPlaying: true });
    }
  }, [location, previousLocation, music.currentTrackId, updateMusic]);

  useEffect(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio();
      audioRef.current.loop = true;
    }
    const audio = audioRef.current;
    const track = LOUNGE_TRACKS.find((item) => item.id === music.currentTrackId);
    audio.volume = music.volume;

    if (track?.src && audio.src !== new URL(track.src, window.location.origin).href) {
      audio.src = track.src;
      audio.currentTime = 0;
      audio.load();
    }

    if (music.isPlaying && music.currentTrackId && track?.src) {
      audio.play().catch(() => {
        // Autoplay blocked until explicit user interaction
      });
    } else {
      audio.pause();
    }
  }, [music.currentTrackId, music.isPlaying, music.volume]);

  useEffect(() => {
    const resumeAudio = () => {
      if (music.isPlaying && audioRef.current?.src) {
        audioRef.current.play().catch(() => {});
      }
    };
    window.addEventListener('pointerdown', resumeAudio, { once: true });
    window.addEventListener('keydown', resumeAudio, { once: true });
    return () => {
      window.removeEventListener('pointerdown', resumeAudio);
      window.removeEventListener('keydown', resumeAudio);
    };
  }, [music.isPlaying, music.currentTrackId]);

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
