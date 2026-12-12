import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { useLibraryStore } from '../../store/useLibraryStore';

const PRIMARY_CHOICES = [
  { id: 'about', label: 'About Me', subtitle: 'West Wing', quad: 'ul', delay: 0.04 },
  { id: 'projects', label: 'Projects', subtitle: 'East Wing', quad: 'ur', delay: 0.1 },
  { id: 'skills', label: 'Skills & Expertise', subtitle: 'North Wing', quad: 'll', delay: 0.16 },
  { id: 'contact', label: 'Contact', subtitle: 'Alcove', quad: 'lr', delay: 0.22 },
];

function clamp(val, min, max) {
  if (!Number.isFinite(val)) return min;
  return Math.max(min, Math.min(max, val));
}

export function ReceptionDialogue({ headPos }) {
  const location = useLibraryStore((s) => s.location);
  const navigationStatus = useLibraryStore((s) => s.navigationStatus);
  const dialogueState = useLibraryStore((s) => s.dialogueState);
  const setDialogueState = useLibraryStore((s) => s.setDialogueState);
  const visitorName = useLibraryStore((s) => s.visitorName);
  const setVisitorName = useLibraryStore((s) => s.setVisitorName);
  const reducedMotion = useLibraryStore((s) => s.reducedMotion);
  const navigateTo = useLibraryStore((s) => s.navigateTo);

  const [draftName, setDraftName] = useState(visitorName);
  const [viewport, setViewport] = useState(() => ({
    w: typeof window !== 'undefined' ? window.visualViewport?.width || window.innerWidth : 1280,
    h: typeof window !== 'undefined' ? window.visualViewport?.height || window.innerHeight : 720,
  }));

  useEffect(() => {
    const onResize = () => {
      setViewport({
        w: window.visualViewport?.width || window.innerWidth,
        h: window.visualViewport?.height || window.innerHeight,
      });
    };
    window.addEventListener('resize', onResize);
    window.addEventListener('orientationchange', onResize);
    window.visualViewport?.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('orientationchange', onResize);
      window.visualViewport?.removeEventListener('resize', onResize);
    };
  }, []);

  const isVisible = location === 'reception' && navigationStatus === 'idle';
  const isMobile = viewport.w < 640;
  const isLaptop = viewport.w >= 640 && viewport.w < 1440;

  // Strict 4-stage conversational pacing
  useEffect(() => {
    if (!isVisible) return;

    if (dialogueState === 'greeting') {
      const delay = reducedMotion ? 700 : 1800;
      const timer = setTimeout(() => {
        setDialogueState('ask_name');
      }, delay);
      return () => clearTimeout(timer);
    }

    if (dialogueState === 'response') {
      const delay = reducedMotion ? 700 : 1700;
      const timer = setTimeout(() => {
        setDialogueState('choose_destination');
      }, delay);
      return () => clearTimeout(timer);
    }
  }, [isVisible, dialogueState, reducedMotion, setDialogueState]);

  const handleNameSubmit = (e) => {
    e.preventDefault();
    setVisitorName(draftName.trim());
    setDialogueState('response');
  };

  const handleSkipName = () => {
    setVisitorName('');
    setDialogueState('response');
  };

  // Responsive card dimensions & symmetrical offsets around receptionist's head
  const cardW = isLaptop ? 168 : 188;
  const cardH = isLaptop ? 58 : 64;
  const gapX = isLaptop ? 96 : 120;
  const gapY = isLaptop ? 34 : 44;
  const padX = 16;
  const padTop = 58;
  const padBottom = 16;

  const rawHeadX = Number.isFinite(headPos?.x) ? headPos.x : viewport.w / 2;
  const rawHeadY = Number.isFinite(headPos?.y) ? headPos.y : viewport.h * 0.42;

  const minCenterX = padX + cardW + gapX;
  const maxCenterX = Math.max(minCenterX, viewport.w - padX - cardW - gapX);
  const headX = clamp(rawHeadX, minCenterX, maxCenterX);

  const minCenterY = padTop + 88 + cardH + gapY;
  const maxCenterY = Math.max(minCenterY, viewport.h - padBottom - 52 - cardH - gapY);
  const headY = clamp(rawHeadY, minCenterY, maxCenterY);

  const getCardStyle = (quad) => {
    let rawX = headX;
    let rawY = headY;
    if (quad === 'ul') {
      rawX = headX - gapX - cardW;
      rawY = headY - gapY - cardH;
    } else if (quad === 'ur') {
      rawX = headX + gapX;
      rawY = headY - gapY - cardH;
    } else if (quad === 'll') {
      rawX = headX - gapX - cardW;
      rawY = headY + gapY;
    } else if (quad === 'lr') {
      rawX = headX + gapX;
      rawY = headY + gapY;
    }
    return {
      left: clamp(rawX, padX, viewport.w - cardW - padX),
      top: clamp(rawY, padTop, viewport.h - cardH - padBottom),
      width: cardW,
      height: cardH,
    };
  };

  // Speech bubble anchored directly above the receptionist's head
  const bubbleW = dialogueState === 'ask_name' ? 360 : 272;
  const bubbleLeft = clamp(rawHeadX - bubbleW / 2, padX, viewport.w - bubbleW - padX);
  const bubbleTop =
    dialogueState === 'choose_destination'
      ? clamp(headY - gapY - cardH - 64, padTop, viewport.h - 180)
      : clamp(rawHeadY - 128, padTop, viewport.h - 190);

  const loungeW = isLaptop ? 160 : 176;
  const loungeLeft = clamp(headX - loungeW / 2, padX, viewport.w - loungeW - padX);
  const loungeTop = clamp(headY + gapY + cardH + 20, padTop, viewport.h - 44 - padBottom);

  const showDestinations = dialogueState === 'choose_destination';

  const getBubbleText = () => {
    if (dialogueState === 'greeting') return 'Welcome to the Royal Archive.';
    if (dialogueState === 'ask_name') return 'May I know your name?';
    if (dialogueState === 'response') {
      return visitorName
        ? `It's a pleasure to have you here, ${visitorName}.`
        : 'Wonderful. Please make yourself at home.';
    }
    return visitorName
      ? `Where shall we begin, ${visitorName}?`
      : 'Where shall we begin?';
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <div className="pointer-events-none fixed inset-0 z-30 select-none">
          {/* Speech Bubble Above Receptionist's Head (Stages 1-4) */}
          <motion.div
            key={dialogueState}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            style={
              isMobile
                ? { left: 16, top: 64, width: 'min(320px, calc(100vw - 32px))' }
                : { left: bubbleLeft, top: bubbleTop, width: bubbleW }
            }
            className="pointer-events-auto fixed rounded-lg border border-[#38271F]/35 bg-[#F1E8D8] px-5 py-3 text-center text-[#2A1C16] shadow-[0_8px_24px_rgba(20,14,10,0.24)]"
          >
            {/* Subtle directional pointer down toward receptionist */}
            <span
              aria-hidden="true"
              className="absolute -bottom-1.5 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rotate-45 border-b border-r border-[#38271F]/35 bg-[#F1E8D8]"
            />

            <p className="font-serif text-lg font-medium leading-snug text-[#2A1C16]">
              {getBubbleText()}
            </p>

            {/* Stage 2: Vintage Guest-Register Name Input */}
            {dialogueState === 'ask_name' && (
              <form onSubmit={handleNameSubmit} className="mt-3 flex flex-col gap-2">
                <input
                  type="text"
                  value={draftName}
                  onChange={(e) => setDraftName(e.target.value)}
                  placeholder="Enter your name..."
                  aria-label="Visitor name"
                  autoFocus
                  className="w-full rounded border border-[#38271F]/30 bg-[#FAF6EE] px-3 py-1.5 text-center font-serif text-base text-[#2A1C16] placeholder:italic placeholder:text-[#38271F]/45 focus:border-[#A88955] focus:outline-none"
                />
                <div className="flex flex-nowrap items-center justify-center gap-3 pt-0.5">
                  <button
                    type="submit"
                    className="shrink-0 whitespace-nowrap rounded-md bg-[#2A1C16] px-4 py-1.5 font-sans text-[11px] font-medium tracking-[0.08em] text-[#F1E8D8] transition hover:bg-[#38271F]"
                  >
                    Sign Register
                  </button>
                  <button
                    type="button"
                    onClick={handleSkipName}
                    className="shrink-0 whitespace-nowrap px-2 py-1 font-sans text-[11px] text-[#38271F]/75 underline decoration-[#A88955]/60 underline-offset-4 transition hover:text-[#2A1C16]"
                  >
                    Continue without name
                  </button>
                </div>
              </form>
            )}
          </motion.div>

          {/* Stage 4: Five Destination Choices (Only after greeting & name complete) */}
          {showDestinations && (
            isMobile ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.3 }}
                className="pointer-events-auto safe-bottom-offset absolute inset-x-4 flex flex-col items-center gap-2"
              >
                <div className="grid w-full max-w-sm grid-cols-2 gap-2">
                  {PRIMARY_CHOICES.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => navigateTo(item.id)}
                      className="min-h-11 rounded-lg border border-[#38271F]/35 bg-[#F1E8D8] px-3.5 py-2.5 text-left text-[#2A1C16] shadow-[0_6px_18px_rgba(20,14,10,0.22)]"
                    >
                      <span className="block font-serif text-[11px] italic text-[#8f7242]">
                        {item.subtitle}
                      </span>
                      <span className="block font-sans text-[11px] font-semibold tracking-[0.08em] text-[#2A1C16]">
                        {item.label}
                      </span>
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => navigateTo('music')}
                  className="rounded-lg border border-[#38271F]/30 bg-[#E5D7BE] px-5 py-1.5 font-sans text-[11px] font-medium tracking-[0.08em] text-[#2A1C16] shadow-sm"
                >
                  Reading Lounge
                </button>
              </motion.div>
            ) : (
              <>
                {PRIMARY_CHOICES.map((item) => {
                  const pos = getCardStyle(item.quad);
                  const pointerClass =
                    item.quad === 'ul'
                      ? '-bottom-1.5 right-3 rotate-45 border-b border-r'
                      : item.quad === 'ur'
                      ? '-bottom-1.5 left-3 rotate-45 border-b border-r'
                      : item.quad === 'll'
                      ? '-top-1.5 right-3 rotate-45 border-l border-t'
                      : '-top-1.5 left-3 rotate-45 border-l border-t';

                  return (
                    <motion.button
                      key={item.id}
                      type="button"
                      onClick={() => navigateTo(item.id)}
                      style={pos}
                      initial={{ opacity: 0, scale: 0.94 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.94 }}
                      whileHover={{ scale: 1.03, y: -2 }}
                      transition={{ duration: 0.3, delay: item.delay, ease: 'easeOut' }}
                      className="pointer-events-auto fixed flex flex-col justify-center rounded-lg border border-[#38271F]/35 bg-[#F1E8D8] px-4 py-2.5 text-left text-[#2A1C16] shadow-[0_8px_22px_rgba(20,14,10,0.24)] transition-colors hover:border-[#A88955] hover:bg-[#FAF6EE]"
                    >
                      <span
                        aria-hidden="true"
                        className={`absolute h-2.5 w-2.5 border-[#38271F]/35 bg-[#F1E8D8] ${pointerClass}`}
                      />
                      <span className="block font-serif text-xs italic text-[#8f7242]">
                        {item.subtitle}
                      </span>
                      <span className="mt-0.5 block font-sans text-xs font-semibold tracking-[0.06em] text-[#2A1C16]">
                        {item.label}
                      </span>
                    </motion.button>
                  );
                })}

                <motion.button
                  type="button"
                  onClick={() => navigateTo('music')}
                  style={{ left: loungeLeft, top: loungeTop, width: loungeW }}
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  whileHover={{ scale: 1.03, y: -1 }}
                  transition={{ duration: 0.3, delay: 0.28, ease: 'easeOut' }}
                  className="pointer-events-auto fixed rounded-lg border border-[#38271F]/30 bg-[#E5D7BE] px-4 py-2 text-center text-[#2A1C16] shadow-[0_6px_18px_rgba(20,14,10,0.2)] transition-colors hover:border-[#A88955] hover:bg-[#F1E8D8]"
                >
                  <span className="font-sans text-[11px] font-medium tracking-[0.08em]">
                    Reading Lounge
                  </span>
                </motion.button>
              </>
            )
          )}
        </div>
      )}
    </AnimatePresence>
  );
}
