import { create } from 'zustand';

const prefersReducedMotion =
  typeof window !== 'undefined' &&
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

export const useLibraryStore = create((set, get) => ({
  // 1. Logical Visitor Location
  location: 'entrance', // 'entrance' | 'tour' | 'reception' | 'about' | 'projects' | 'skills' | 'contact' | 'music' | 'feedback' | 'thankyou'
  previousLocation: null,

  // 2. Navigation & Animation Status
  navigationStatus: 'idle', // 'idle' | 'traveling' | 'skipping'
  animationStatus: 'idle',  // 'idle' | 'busy'
  tourCompleted: false,
  reducedMotion: Boolean(prefersReducedMotion),
  qualityMode: 'auto',
  qualityLevel: 'medium',

  // 3. Current Interaction
  interactionMode: 'none', // 'none' | 'dialogue' | 'shelf_browse' | 'book_reading' | 'music_lounge' | 'feedback_form'

  // 4. Receptionist Dialogue
  visitorName: '',
  dialogueState: 'greeting', // 'greeting' | 'ask_name' | 'response' | 'choose_destination' | 'returning' | 'farewell'
  visitedDestinations: [],

  // 5. Book Reading
  selectedBookId: null,
  bookState: 'closed', // 'closed' | 'extracting' | 'open' | 'closing'
  currentPage: 0,

  // 6. Music Playback
  music: {
    isPlaying: false,
    trackId: null,
    category: 'ambient',
    volume: 0.6,
    focusMode: false,
  },

  // 7. Feedback & Farewell
  feedbackSubmitted: false,
  feedbackError: false,

  // Actions
  setNavigationStatus: (navigationStatus) => set({ navigationStatus }),
  setAnimationStatus: (animationStatus) => set({ animationStatus }),
  setReducedMotion: (reducedMotion) => set({ reducedMotion }),
  setQualityMode: (qualityMode) => set({ qualityMode }),
  setQualityLevel: (qualityLevel) => set({ qualityLevel }),

  navigateTo: (destination) => {
    const { location, navigationStatus, animationStatus, visitedDestinations } = get();
    if (navigationStatus !== 'idle' || animationStatus !== 'idle') return false;
    if (location === destination) return false;

    const nextVisited =
      ['about', 'projects', 'skills', 'contact'].includes(destination) &&
      !visitedDestinations.includes(destination)
        ? [...visitedDestinations, destination]
        : visitedDestinations;

    set({
      previousLocation: location,
      location: destination,
      navigationStatus: 'traveling',
      visitedDestinations: nextVisited,
    });
    return true;
  },

  completeNavigation: (interactionMode = 'none') =>
    set({
      navigationStatus: 'idle',
      interactionMode,
    }),

  skipTour: () =>
    set({
      previousLocation: get().location,
      location: 'reception',
      tourCompleted: true,
      navigationStatus: 'skipping',
      interactionMode: 'dialogue',
      dialogueState: 'greeting',
    }),

  setVisitorName: (visitorName) => set({ visitorName }),
  setDialogueState: (dialogueState) => set({ dialogueState }),

  selectBook: (bookId) => {
    const { navigationStatus, animationStatus } = get();
    if (navigationStatus !== 'idle' || animationStatus !== 'idle') return false;
    set({
      selectedBookId: bookId,
      bookState: 'extracting',
      animationStatus: 'busy',
      currentPage: 0,
    });
    return true;
  },

  setBookState: (bookState) => set({ bookState }),
  setCurrentPage: (currentPage) => set({ currentPage }),

  closeBook: () =>
    set({
      bookState: 'closing',
      animationStatus: 'busy',
      interactionMode: 'shelf_browse',
    }),

  finishBookClose: () =>
    set({
      selectedBookId: null,
      bookState: 'closed',
      animationStatus: 'idle',
      currentPage: 0,
    }),

  updateMusic: (partial) =>
    set((state) => ({
      music: { ...state.music, ...partial },
    })),

  setFeedbackSubmitted: (feedbackSubmitted) => set({ feedbackSubmitted }),
  setFeedbackError: (feedbackError) => set({ feedbackError }),
}));
