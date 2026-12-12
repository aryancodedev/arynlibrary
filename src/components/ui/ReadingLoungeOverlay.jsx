import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { LOUNGE_TRACKS } from '../../data/booksData';
import { useLibraryStore } from '../../store/useLibraryStore';

export function ReadingLoungeOverlay() {
  const location = useLibraryStore((s) => s.location);
  const navigationStatus = useLibraryStore((s) => s.navigationStatus);
  const visitorName = useLibraryStore((s) => s.visitorName);
  const music = useLibraryStore((s) => s.music);
  const updateMusic = useLibraryStore((s) => s.updateMusic);
  const feedbackSubmitted = useLibraryStore((s) => s.feedbackSubmitted);
  const feedbackError = useLibraryStore((s) => s.feedbackError);
  const setFeedbackSubmitted = useLibraryStore((s) => s.setFeedbackSubmitted);
  const setFeedbackError = useLibraryStore((s) => s.setFeedbackError);
  const navigateTo = useLibraryStore((s) => s.navigateTo);

  const [feedbackText, setFeedbackText] = useState('');
  const [showThankYou, setShowThankYou] = useState(false);

  const isVisible = location === 'music' && navigationStatus === 'idle';

  const handleToggleTrack = (trackId) => {
    if (music.currentTrackId === trackId && music.isPlaying) {
      updateMusic({ isPlaying: false });
    } else {
      updateMusic({ currentTrackId: trackId, isPlaying: true });
    }
  };

  const handleSubmitFeedback = (e) => {
    e.preventDefault();
    try {
      const trimmedFeedback = feedbackText.trim();
      if (trimmedFeedback) {
        const existingNotes = JSON.parse(localStorage.getItem('royal-archive-notes') || '[]');
        localStorage.setItem('royal-archive-notes', JSON.stringify([...existingNotes, { note: trimmedFeedback, createdAt: new Date().toISOString() }]));
      }
      setFeedbackError(false);
      setFeedbackSubmitted(true);
      setShowThankYou(true);
    } catch {
      setFeedbackError(true);
    }
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          transition={{ duration: 0.35 }}
          className="pointer-events-auto fixed bottom-2 left-2 right-2 z-30 mx-auto max-w-xl rounded-lg border border-[#38271F]/40 bg-[#F1E8D8]/95 p-3 text-[#2A1C16] shadow-[0_16px_42px_rgba(12,8,5,0.4)] sm:bottom-4 sm:p-5 md:bottom-8"
        >
          {showThankYou ? (
            <div className="py-2 text-center">
              <p className="font-serif text-xl font-medium text-[#2A1C16] sm:text-2xl">
                Thank you for visiting{visitorName ? `, ${visitorName}` : ''}.
              </p>
              <p className="mt-1.5 font-sans text-xs text-[#38271F]/80">
                {feedbackError
                  ? 'We could not save that note on this device. Please try again.'
                  : feedbackSubmitted
                  ? 'Your note has been recorded in the archive guestbook.'
                  : 'You are always welcome back in the Royal Archive.'}
              </p>
              <button
                type="button"
                onClick={() => navigateTo('reception')}
                className="mt-4 rounded-md bg-[#2A1C16] px-5 py-2 font-sans text-xs font-medium tracking-[0.08em] text-[#F1E8D8] transition hover:bg-[#38271F]"
              >
                Return to Reception
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between border-b border-[#38271F]/20 pb-3">
                <div>
                  <p className="font-serif text-xs italic text-[#8f7242]">Reading Lounge</p>
                  <h2 className="font-serif text-xl font-medium text-[#2A1C16]">
                    Curated Listening & Reflection
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => updateMusic({ focusMode: !music.focusMode })}
                    className={`rounded-md border px-2 py-1 font-sans text-[10px] font-medium transition sm:px-3 sm:text-[11px] ${
                    music.focusMode
                      ? 'border-[#2A1C16] bg-[#2A1C16] text-[#F1E8D8]'
                      : 'border-[#38271F]/35 text-[#2A1C16] hover:bg-[#E5D7BE]'
                  }`}
                >
                  {music.focusMode ? 'Exit Focus' : 'Focus Mode'}
                </button>
              </div>

              {/* Music Selection */}
              <div className="grid gap-1.5">
                {LOUNGE_TRACKS.map((track) => {
                  const active = music.currentTrackId === track.id && music.isPlaying;
                  return (
                    <button
                      key={track.id}
                      type="button"
                      onClick={() => handleToggleTrack(track.id)}
                      className={`flex items-center justify-between rounded border px-3 py-2 text-left transition ${
                        active
                          ? 'border-[#A88955] bg-[#E5D7BE]'
                          : 'border-[#38271F]/20 bg-[#FAF6EE]/70 hover:bg-[#E5D7BE]/60'
                      }`}
                    >
                      <span className="font-serif text-base text-[#2A1C16]">
                        {active ? '❚❚ ' : '▶ '}
                        {track.title}
                      </span>
                      <span className="font-sans text-[11px] text-[#38271F]/70">
                        {track.duration}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Volume & Optional Feedback */}
              {!music.focusMode && (
                <div className="flex flex-col gap-3 border-t border-[#38271F]/20 pt-3">
                  <label className="flex items-center gap-3 font-sans text-xs text-[#38271F]">
                    <span>Volume</span>
                    <input
                      type="range"
                      min="0"
                      max="1"
                      step="0.05"
                      value={music.volume}
                      onChange={(e) => updateMusic({ volume: parseFloat(e.target.value) })}
                      className="flex-1 accent-[#2A1C16]"
                    />
                  </label>

                  <form onSubmit={handleSubmitFeedback} className="flex flex-col gap-2 sm:flex-row">
                    <input
                      type="text"
                      value={feedbackText}
                      onChange={(e) => setFeedbackText(e.target.value)}
                      placeholder="Optional note for the archive"
                      aria-label="Optional feedback"
                      className="min-w-0 flex-1 rounded border border-[#38271F]/30 bg-[#FAF6EE] px-3 py-1.5 font-sans text-xs text-[#2A1C16] placeholder:text-[#38271F]/45 focus:border-[#A88955] focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="rounded-md bg-[#2A1C16] px-4 py-1.5 font-sans text-xs font-medium text-[#F1E8D8] transition hover:bg-[#38271F]"
                    >
                      Finish Visit
                    </button>
                  </form>
                </div>
              )}
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
