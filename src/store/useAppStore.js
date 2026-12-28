import { create } from 'zustand';
import { buildWorldSession } from '../data/questionBank';
import { soundEngine } from '../utils/audio';
import { checkBadges } from '../utils/badgeEngine';

const STORAGE_KEY = 'estimate_verify_answers_g7_v2';

function getFreshInitialProgress() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {}
  return {
    unlockedWorlds: [1],
    worldStars: {},
    totalXP: 0,
    totalStars: 0,
    totalCorrect: 0,
    totalAnswered: 0,
    bestStreak: 0,
    bossesDefeated: 0,
    badges: [],
    journeyComplete: false,
  };
}

export const MODE_CONFIG = {
  guided: { id: 'guided', name: 'Guided Play', icon: '🧭', questions: 5, hints: true, timed: false, lives: null },
  independent: { id: 'independent', name: 'Independent Play', icon: '📝', questions: 10, hints: false, timed: false, lives: null },
  timed: { id: 'timed', name: 'Timed Challenge', icon: '⏱️', questions: 8, hints: false, timed: true, lives: null },
  boss: { id: 'boss', name: 'Boss Battle', icon: '👑', questions: 5, hints: false, timed: false, lives: 3 },
};

export const useAppStore = create((set, get) => ({
  currentStage: 'home', // 'home' | 'wonder' | 'story' | 'simulate' | 'play' | 'reflect' | 'celebration'
  storySlideIndex: 0,
  simulateStation: 'A', // 'A' | 'B' | 'C'
  simCompleted: { A: false, B: false, C: false },
  activeWorldId: null,
  selectedMode: 'independent',
  audioEnabled: true,

  progress: getFreshInitialProgress(),

  session: {
    questions: [],
    currentIndex: 0,
    hearts: 3,
    xp: 0,
    streak: 0,
    correctCount: 0,
    hintUsed: false,
    outOfHearts: false,
    completed: false,
    starsEarned: 0,
    newlyUnlockedBadges: [],
  },

  setStage: (stage) => {
    soundEngine.stop();
    const mapped = stage === 'practice' ? 'play' : stage;
    set({ currentStage: mapped });
  },

  setStorySlideIndex: (idx) => {
    set({ storySlideIndex: idx });
  },

  setSimulateStation: (station) => {
    soundEngine.stop();
    set({ simulateStation: station });
  },

  completeSimStation: (station) => {
    const { simCompleted, progress } = get();
    const nextSim = { ...simCompleted, [station]: true };
    const newlyUnlocked = checkBadges({
      ...progress,
      simCompleted: nextSim,
    });
    const nextBadges = Array.from(
      new Set([...progress.badges, ...newlyUnlocked.map((b) => b.id)])
    );
    set({
      simCompleted: nextSim,
      progress: { ...progress, badges: nextBadges },
    });
  },

  setSelectedMode: (modeId) => {
    set({ selectedMode: modeId });
  },

  toggleAudio: () => {
    const nextState = !get().audioEnabled;
    soundEngine.setAudioEnabled(nextState);
    set({ audioEnabled: nextState });
  },

  startWorldSession: (worldId, modeOverride = null) => {
    soundEngine.stop();
    const modeId = modeOverride || get().selectedMode || 'independent';
    const modeCfg = MODE_CONFIG[modeId] || MODE_CONFIG.independent;
    const questions = buildWorldSession(worldId, modeCfg.questions);
    set({
      activeWorldId: worldId,
      selectedMode: modeId,
      session: {
        questions,
        currentIndex: 0,
        hearts: modeCfg.lives || 3,
        xp: 0,
        streak: 0,
        correctCount: 0,
        hintUsed: false,
        outOfHearts: false,
        completed: false,
        starsEarned: 0,
        newlyUnlockedBadges: [],
      },
    });
  },

  exitWorld: () => {
    soundEngine.stop();
    set({
      activeWorldId: null,
      session: {
        questions: [],
        currentIndex: 0,
        hearts: 3,
        xp: 0,
        streak: 0,
        correctCount: 0,
        hintUsed: false,
        outOfHearts: false,
        completed: false,
        starsEarned: 0,
        newlyUnlockedBadges: [],
      },
    });
  },

  answerQuestion: (selectedOption) => {
    const { session, activeWorldId, progress, selectedMode, simCompleted } = get();
    if (session.completed || session.outOfHearts) return null;

    const currentQ = session.questions[session.currentIndex];
    if (!currentQ) return null;

    const isCorrect = selectedOption === currentQ.correctAnswer;
    const isBossOrLivesMode = selectedMode === 'boss';

    if (isCorrect) {
      const nextStreak = session.streak + 1;
      const baseXP = 20 + activeWorldId * 5;
      const streakBonus = Math.min(nextStreak * 5, 30);
      const hintPenalty = session.hintUsed ? 5 : 0;
      const totalQuestionXP = Math.max(10, baseXP + streakBonus - hintPenalty);

      const nextCorrectTotal = progress.totalCorrect + 1;
      const nextAnsweredTotal = progress.totalAnswered + 1;
      const nextBestStreak = Math.max(progress.bestStreak, nextStreak);

      const draftProgress = {
        ...progress,
        totalCorrect: nextCorrectTotal,
        totalAnswered: nextAnsweredTotal,
        bestStreak: nextBestStreak,
        totalXP: progress.totalXP + totalQuestionXP,
      };

      const newlyUnlocked = checkBadges({
        ...draftProgress,
        streak: nextStreak,
        simCompleted,
      });

      const updatedProgress = {
        ...draftProgress,
        badges: Array.from(
          new Set([...draftProgress.badges, ...newlyUnlocked.map((b) => b.id)])
        ),
      };

      set({
        session: {
          ...session,
          xp: session.xp + totalQuestionXP,
          streak: nextStreak,
          correctCount: session.correctCount + 1,
          newlyUnlockedBadges: newlyUnlocked,
        },
        progress: updatedProgress,
      });

      return { isCorrect: true, xpGained: totalQuestionXP, newBadge: newlyUnlocked[0] || null };
    } else {
      const isOutOfHearts = isBossOrLivesMode && session.hearts - 1 <= 0;

      const nextAnsweredTotal = progress.totalAnswered + 1;
      const draftProgress = {
        ...progress,
        totalAnswered: nextAnsweredTotal,
      };

      const newlyUnlocked = checkBadges({
        ...draftProgress,
        streak: 0,
        simCompleted,
      });

      set({
        session: {
          ...session,
          hearts: isBossOrLivesMode ? Math.max(0, session.hearts - 1) : session.hearts,
          streak: 0,
          outOfHearts: isOutOfHearts,
          newlyUnlockedBadges: newlyUnlocked,
        },
        progress: {
          ...draftProgress,
          badges: Array.from(
            new Set([...draftProgress.badges, ...newlyUnlocked.map((b) => b.id)])
          ),
        },
      });

      return { isCorrect: false, isOutOfHearts, xpGained: 0, newBadge: null };
    }
  },

  advanceQuestion: () => {
    const { session, activeWorldId, progress, selectedMode, simCompleted } = get();
    if (session.completed || session.outOfHearts) return;

    const nextIndex = session.currentIndex + 1;
    const isWorldFinished = nextIndex >= session.questions.length;

    let starsEarned = 0;
    if (isWorldFinished) {
      const pct = session.questions.length > 0 ? session.correctCount / session.questions.length : 0;
      if (pct >= 0.85) starsEarned = 3;
      else if (pct >= 0.65) starsEarned = 2;
      else if (pct >= 0.4) starsEarned = 1;
      else starsEarned = 0;
    }

    const updatedSession = {
      ...session,
      currentIndex: nextIndex,
      hintUsed: false,
      completed: isWorldFinished,
      starsEarned,
    };

    let updatedProgress = { ...progress };

    if (isWorldFinished) {
      const nextWorldId = activeWorldId + 1;
      const unlockedWorlds = new Set([...progress.unlockedWorlds]);
      if (starsEarned >= 1 && nextWorldId <= 10) {
        unlockedWorlds.add(nextWorldId);
      }

      const prevStars = progress.worldStars[activeWorldId] || 0;
      const newStarsMap = {
        ...progress.worldStars,
        [activeWorldId]: Math.max(prevStars, starsEarned),
      };

      const totalStars = Object.values(newStarsMap).reduce((a, b) => a + b, 0);
      const bossWon = selectedMode === 'boss' && !session.outOfHearts && starsEarned >= 2;

      const draftProgress = {
        ...progress,
        unlockedWorlds: Array.from(unlockedWorlds),
        worldStars: newStarsMap,
        totalStars,
        bossesDefeated: progress.bossesDefeated + (bossWon ? 1 : 0),
      };

      const newlyUnlocked = checkBadges({
        ...draftProgress,
        simCompleted,
      });

      updatedProgress = {
        ...draftProgress,
        badges: Array.from(
          new Set([...draftProgress.badges, ...newlyUnlocked.map((b) => b.id)])
        ),
      };
    }

    set({ session: updatedSession, progress: updatedProgress });
  },

  revealHint: () => {
    set((state) => ({
      session: { ...state.session, hintUsed: true },
    }));
  },

  completeJourney: () => {
    soundEngine.stop();
    const { progress, simCompleted } = get();
    const draftProgress = {
      ...progress,
      journeyComplete: true,
    };
    const newlyUnlocked = checkBadges({
      ...draftProgress,
      simCompleted,
    });
    set({
      currentStage: 'celebration',
      progress: {
        ...draftProgress,
        badges: Array.from(
          new Set([...draftProgress.badges, ...newlyUnlocked.map((b) => b.id)])
        ),
      },
    });
  },

  resetWorldsProgress: () => {
    soundEngine.stop();
    const defaultProgress = getFreshInitialProgress();
    set({
      progress: defaultProgress,
      currentStage: 'home',
      storySlideIndex: 0,
      simulateStation: 'A',
      simCompleted: { A: false, B: false, C: false },
      activeWorldId: null,
      selectedMode: 'independent',
      session: {
        questions: [],
        currentIndex: 0,
        hearts: 3,
        xp: 0,
        streak: 0,
        correctCount: 0,
        hintUsed: false,
        outOfHearts: false,
        completed: false,
        starsEarned: 0,
        newlyUnlockedBadges: [],
      },
    });
  },
}));

export default useAppStore;
