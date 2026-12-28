import React, { useState, useEffect, useRef } from 'react';
import useAppStore, { MODE_CONFIG } from '../store/useAppStore';
import { FloatingSymbols } from '../components/FloatingSymbols';
import EstimationDiagramSVG from '../components/EstimationDiagramSVG';
import { worldsData } from '../data/worlds';
import { BADGES } from '../utils/badgeEngine';
import { narrationScript } from '../data/narration';
import soundEngine from '../utils/audio';

const MODE_LIST = Object.values(MODE_CONFIG);

export const PlayStage = () => {
  const {
    activeWorldId,
    selectedMode,
    setSelectedMode,
    startWorldSession,
    exitWorld,
    session,
    answerQuestion,
    advanceQuestion,
    revealHint,
    progress,
    setStage,
    audioEnabled,
  } = useAppStore();

  const [selectedOption, setSelectedOption] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [timeLeft, setTimeLeft] = useState(60);
  const [pendingBossWorld, setPendingBossWorld] = useState(null);
  const [showBadgesModal, setShowBadgesModal] = useState(false);

  const timerRef = useRef(null);
  const currentQ = session.questions ? session.questions[session.currentIndex] : null;
  const activeWorld = worldsData.find((w) => w.id === activeWorldId);
  const totalStars = progress.totalStars || 0;
  const allWorldsCompleted = worldsData.every((w) => (progress.worldStars[w.id] || 0) > 0);

  // Welcome narration on Play map
  useEffect(() => {
    if (!activeWorldId && audioEnabled) {
      soundEngine.playText(narrationScript.play_welcome);
    }
    return () => soundEngine.stop();
  }, [activeWorldId, audioEnabled]);

  // Question prompt narration
  useEffect(() => {
    if (activeWorldId && currentQ && !session.outOfHearts && !session.completed && audioEnabled) {
      const promptKey = `w${activeWorldId}_q${session.currentIndex + 1}_prompt`;
      const promptText = narrationScript[promptKey] || currentQ.prompt;
      soundEngine.playText(promptText);
    }
    return () => soundEngine.stop();
  }, [activeWorldId, session.currentIndex, session.outOfHearts, session.completed, audioEnabled, currentQ]);

  // Out of hearts / World complete narration
  useEffect(() => {
    if (session.outOfHearts && audioEnabled) {
      soundEngine.playText(narrationScript.out_of_hearts);
    }
  }, [session.outOfHearts, audioEnabled]);

  useEffect(() => {
    if (session.completed && audioEnabled) {
      soundEngine.playText(narrationScript.world_complete);
    }
  }, [session.completed, audioEnabled]);

  // Timed mode per-question timer
  useEffect(() => {
    clearInterval(timerRef.current);
    if (activeWorldId && selectedMode === 'timed' && !feedback && !session.completed && !session.outOfHearts) {
      timerRef.current = setInterval(() => {
        setTimeLeft((t) => {
          if (t <= 1) {
            clearInterval(timerRef.current);
            if (currentQ) {
              answerQuestion('__TIMEOUT__');
              setFeedback({
                isCorrect: false,
                title: "Time's Up! ⏱️",
                explanation: `60 seconds expired. ${currentQ.explanation}`,
                xpGained: 0,
              });
            }
            return 0;
          }
          return t - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timerRef.current);
  }, [activeWorldId, selectedMode, session.currentIndex, feedback, session.completed, session.outOfHearts, currentQ, answerQuestion]);

  const handleSelectWorld = (worldId) => {
    soundEngine.playClickSound();
    if (selectedMode === 'boss') {
      setPendingBossWorld(worldsData.find((w) => w.id === worldId));
    } else {
      setSelectedOption(null);
      setFeedback(null);
      setTimeLeft(60);
      startWorldSession(worldId, selectedMode);
    }
  };

  const handleStartBossBattle = () => {
    if (!pendingBossWorld) return;
    soundEngine.playClickSound();
    const id = pendingBossWorld.id;
    setPendingBossWorld(null);
    setSelectedOption(null);
    setFeedback(null);
    startWorldSession(id, 'boss');
  };

  const handleOptionClick = (opt) => {
    if (feedback || session.completed || session.outOfHearts) return;
    soundEngine.playClickSound();
    clearInterval(timerRef.current);
    setSelectedOption(opt);
    const result = answerQuestion(opt);
    if (!result) return;

    if (result.isCorrect) {
      soundEngine.playCorrectChime();
      if (audioEnabled) soundEngine.playText(narrationScript.correct_cheer);
      setFeedback({
        isCorrect: true,
        title: 'Spot On! 🎯',
        explanation: currentQ.explanation,
        xpGained: result.xpGained,
        badge: result.newBadge,
      });
    } else {
      if (audioEnabled) soundEngine.playText(narrationScript.incorrect_try_again);
      setFeedback({
        isCorrect: false,
        title: result.isOutOfHearts ? 'Out of Hearts! 🥺' : 'Not Quite! 🔍',
        explanation: currentQ.explanation,
        xpGained: 0,
        badge: null,
      });
    }
  };

  const handleNextQuestion = () => {
    soundEngine.playClickSound();
    setSelectedOption(null);
    setFeedback(null);
    setTimeLeft(60);
    advanceQuestion();
  };

  const handleUseHint = () => {
    soundEngine.playClickSound();
    revealHint();
    if (activeWorldId && currentQ && audioEnabled) {
      const hintKey = `w${activeWorldId}_q${session.currentIndex + 1}_hint`;
      const hintText = narrationScript[hintKey] || currentQ.hint;
      soundEngine.playText(hintText);
    }
  };

  const totalQuestions = session.questions?.length || 10;

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-2 sm:p-4 relative overflow-hidden select-none z-10">
      <FloatingSymbols />

      <div className="w-full max-w-6xl max-h-[calc(100dvh-var(--header-h,56px)-16px)] glass-card flex flex-col items-center text-center fade-in-up z-20 my-auto py-3 sm:py-4 px-4 sm:px-6 overflow-hidden bg-[#160b38]/95 border-2 border-purple-400/40 rounded-3xl shadow-2xl backdrop-blur-md">
        <div className="phase-band phase-band--play w-24 h-1.5 bg-emerald-400 rounded-full mb-2 shadow-[0_0_16px_rgba(52,211,153,0.85)] shrink-0" />

        {/* VIEW 1: WORLD SELECTION & MODES */}
        {!activeWorldId && (
          <div className="w-full flex flex-col items-center flex-1 min-h-0 overflow-hidden">
            {/* Header & Stats */}
            <div className="w-full flex flex-wrap items-center justify-between gap-2 mb-2.5 shrink-0">
              <div className="flex items-center gap-2.5">
                <span className="text-2xl sm:text-3xl">🎮</span>
                <div className="text-left">
                  <h2 className="font-display font-black text-emerald-200 text-lg sm:text-2xl">
                    Play Estimation Worlds
                  </h2>
                  <span className="text-[11px] sm:text-xs font-extrabold text-emerald-300">
                    10 Grade 7 Missions · Earn ≥ 1★ to unlock the next world!
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    soundEngine.playClickSound();
                    setShowBadgesModal(true);
                  }}
                  className="bg-[#14082c]/90 border border-purple-400/40 rounded-full px-3 py-1 flex items-center gap-1.5 shadow-md cursor-pointer hover:border-amber-400 transition"
                >
                  <span>🎖️</span>
                  <span className="font-display font-black text-white text-xs sm:text-sm">
                    {progress.badges.length} Badges
                  </span>
                </button>

                <div className="bg-[#14082c]/90 border border-emerald-400/40 rounded-full px-3 py-1 flex items-center gap-1.5 shadow-md">
                  <span className="text-amber-400">⭐</span>
                  <span className="font-display font-black text-white text-xs sm:text-sm">
                    {totalStars} / 30
                  </span>
                </div>

                <button
                  onClick={() => {
                    soundEngine.playClickSound();
                    setStage('reflect');
                  }}
                  className={`text-xs sm:text-sm font-black px-4 py-1.5 rounded-full cursor-pointer transition ${
                    allWorldsCompleted
                      ? 'btn-gold animate-bounce'
                      : 'bg-white/10 hover:bg-white/20 text-purple-200 border border-purple-400/40'
                  }`}
                >
                  Go to Reflect 📝
                </button>
              </div>
            </div>

            {/* 4 Mode Selector Tabs */}
            <div className="w-full max-w-2xl bg-[#120726]/80 border border-white/10 rounded-2xl p-1 mb-2.5 flex items-center justify-center gap-1 shrink-0">
              {MODE_LIST.map((m) => {
                const isActive = selectedMode === m.id;
                return (
                  <button
                    key={m.id}
                    onClick={() => {
                      soundEngine.playClickSound();
                      setSelectedMode(m.id);
                    }}
                    className={`flex-1 py-1.5 px-2 rounded-xl font-display font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition cursor-pointer ${
                      isActive
                        ? 'bg-emerald-500 text-slate-950 shadow-md font-black scale-[1.02]'
                        : 'text-slate-300 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <span>{m.icon}</span>
                    <span className="truncate">{m.name}</span>
                  </button>
                );
              })}
            </div>

            {/* 5x2 World Map Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 w-full p-1 overflow-y-auto flex-1 min-h-0">
              {worldsData.map((w) => {
                const isUnlocked = progress.unlockedWorlds.includes(w.id);
                const stars = progress.worldStars[w.id] || 0;
                const hasPlayed = progress.worldStars[w.id] != null;

                return (
                  <div
                    key={w.id}
                    onClick={() => isUnlocked && handleSelectWorld(w.id)}
                    style={{ borderColor: isUnlocked ? `${w.accent}85` : 'rgba(255,255,255,0.1)' }}
                    className={`p-2.5 rounded-2xl border-2 flex flex-col items-center justify-between text-center transition-all duration-200 min-h-[120px] ${
                      isUnlocked
                        ? 'bg-[#14082c]/95 hover:scale-[1.03] cursor-pointer shadow-xl'
                        : 'bg-[#100724]/45 opacity-50 cursor-not-allowed'
                    }`}
                  >
                    <div className="w-full flex items-center justify-between text-[11px] font-bold text-slate-300">
                      <span className="bg-white/10 px-2 py-0.5 rounded-md font-mono">W{w.id}</span>
                      <span style={{ color: w.accent }} className="font-extrabold">
                        {isUnlocked ? (hasPlayed ? `${stars}★` : 'OPEN') : 'LOCK'}
                      </span>
                    </div>

                    <span className="text-3xl my-1 drop-shadow-md">{isUnlocked ? w.icon : '🔒'}</span>

                    <div className="w-full">
                      <span className="font-display font-extrabold text-white text-xs sm:text-sm leading-tight line-clamp-1 block">
                        {w.shortName}
                      </span>
                      <span className="text-[10px] text-slate-300 block line-clamp-1 mt-0.5">
                        {w.difficulty}
                      </span>
                    </div>

                    <div className="mt-1">
                      {isUnlocked ? (
                        hasPlayed ? (
                          <div className="flex items-center gap-0.5">
                            {[1, 2, 3].map((n) => (
                              <span key={n} className={`text-xs ${n <= stars ? 'text-amber-400' : 'text-slate-600'}`}>
                                ★
                              </span>
                            ))}
                          </div>
                        ) : (
                          <span className="text-emerald-400 text-[11px] font-bold">Play →</span>
                        )
                      ) : (
                        <span className="text-slate-400 text-[9px] font-semibold">Needs 1★ in W{w.id - 1}</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* VIEW 2: OUT OF HEARTS (Boss Battle) */}
        {activeWorldId && session.outOfHearts && (
          <div className="my-auto flex flex-col items-center text-center space-y-4 max-w-lg py-6">
            <span className="text-6xl animate-bounce">🥺</span>
            <h2 className="text-3xl font-black text-rose-400 font-display">Out of Hearts!</h2>
            <p className="text-sm sm:text-base font-bold text-slate-200">
              Robo says: "No worries! Review your rounding rules and try this Boss Battle again!"
            </p>
            <div className="flex items-center gap-3">
              <button
                onClick={() => {
                  setSelectedOption(null);
                  setFeedback(null);
                  setTimeLeft(60);
                  startWorldSession(activeWorldId, selectedMode);
                }}
                className="btn-gold text-sm font-black px-6 py-2.5 rounded-full cursor-pointer"
              >
                Retry World 🔄
              </button>
              <button
                onClick={() => {
                  setSelectedOption(null);
                  setFeedback(null);
                  exitWorld();
                }}
                className="btn-secondary text-sm font-black px-6 py-2.5 rounded-full cursor-pointer"
              >
                ← World Map
              </button>
            </div>
          </div>
        )}

        {/* VIEW 3: WORLD COMPLETED CELEBRATION */}
        {activeWorldId && session.completed && (
          <div className="my-auto bg-emerald-950/70 border-2 border-emerald-400 rounded-3xl p-6 max-w-md w-full space-y-4 shadow-glow-green">
            <span className="text-5xl block animate-bounce">🏆</span>
            <h2 className="text-2xl sm:text-3xl font-black text-white font-display">
              {session.starsEarned >= 1 ? 'World Cleared!' : 'Keep Practicing!'}
            </h2>
            <div className="flex items-center justify-center gap-2 text-3xl">
              {[1, 2, 3].map((s) => (
                <span key={s} className={s <= session.starsEarned ? 'text-amber-400' : 'text-slate-600'}>
                  ★
                </span>
              ))}
            </div>
            <p className="text-sm font-black text-emerald-300">
              Correct: {session.correctCount}/{totalQuestions} · Earned +{session.xp} XP ⭐
            </p>
            <div className="flex items-center justify-center gap-3 pt-1">
              {activeWorldId < 10 && session.starsEarned >= 1 && (
                <button
                  onClick={() => {
                    setSelectedOption(null);
                    setFeedback(null);
                    setTimeLeft(60);
                    startWorldSession(activeWorldId + 1, selectedMode);
                  }}
                  className="btn-gold px-6 py-2 rounded-full font-black text-sm cursor-pointer"
                >
                  Next World 🚀
                </button>
              )}
              <button
                onClick={() => {
                  setSelectedOption(null);
                  setFeedback(null);
                  exitWorld();
                }}
                className="btn-secondary px-6 py-2 rounded-full font-black text-sm cursor-pointer"
              >
                World Map 🗺️
              </button>
            </div>
          </div>
        )}

        {/* VIEW 4: ACTIVE QUESTION SESSION */}
        {activeWorldId && currentQ && !session.outOfHearts && !session.completed && (
          <div className="w-full flex flex-col items-center flex-1 min-h-0 overflow-hidden justify-between gap-2">
            {/* Top Quiz Stats Bar */}
            <div className="w-full max-w-4xl flex items-center justify-between border-b border-white/10 pb-2 shrink-0">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    clearInterval(timerRef.current);
                    setSelectedOption(null);
                    setFeedback(null);
                    exitWorld();
                  }}
                  className="bg-white/10 hover:bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full transition cursor-pointer"
                >
                  ← Map
                </button>
                <div className="flex items-baseline gap-1.5 text-left">
                  <span className="font-display font-black text-sm sm:text-base text-white">
                    {activeWorld ? activeWorld.title : 'Estimation Play'}
                  </span>
                  <span className="text-[11px] font-bold text-slate-400 hidden sm:inline">
                    ({MODE_CONFIG[selectedMode]?.name})
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {selectedMode === 'boss' && (
                  <div className="flex items-center gap-1 bg-rose-950/70 border border-rose-400/40 px-2.5 py-0.5 rounded-full text-rose-300 text-xs font-bold">
                    <span>❤️</span>
                    <span>{session.hearts}</span>
                  </div>
                )}

                {selectedMode === 'timed' && (
                  <div
                    className={`flex items-center gap-1 px-2.5 py-0.5 rounded-full border text-xs font-black ${
                      timeLeft <= 10
                        ? 'bg-rose-950/80 border-rose-400 text-rose-300 animate-pulse'
                        : 'bg-white/10 border-white/20 text-amber-300'
                    }`}
                  >
                    <span>⏱️</span>
                    <span>{timeLeft}s</span>
                  </div>
                )}

                <div className="flex items-center gap-1 bg-[#14082c]/90 border border-amber-400/40 px-2.5 py-0.5 rounded-full text-xs font-black text-amber-300">
                  <span>🔥</span>
                  <span>{session.streak}</span>
                </div>

                <div className="bg-white/10 border border-white/15 px-2.5 py-0.5 rounded-full text-xs font-black text-slate-200">
                  Q {session.currentIndex + 1} / {totalQuestions}
                </div>

                <div className="hidden sm:flex items-center gap-1 bg-[#14082c]/90 border border-purple-400/40 px-2.5 py-0.5 rounded-full text-xs font-black text-purple-200">
                  <span>✨</span>
                  <span>{progress.totalXP} XP</span>
                </div>
              </div>
            </div>

            {/* Question Content Area */}
            <div className="w-full max-w-4xl flex-1 min-h-0 flex flex-col items-center justify-center gap-2 overflow-hidden">
              <div className="flex items-center justify-center gap-2 px-2 shrink-0">
                <h3 className="font-display font-black text-base sm:text-xl md:text-2xl text-white text-center leading-snug max-w-3xl">
                  {currentQ.prompt}
                </h3>
                <button
                  onClick={() => {
                    const promptKey = `w${activeWorldId}_q${session.currentIndex + 1}_prompt`;
                    soundEngine.playText(narrationScript[promptKey] || currentQ.prompt);
                  }}
                  title="Replay question audio"
                  className="text-base px-2 py-1 rounded-full bg-white/10 hover:bg-white/20 cursor-pointer shrink-0"
                >
                  🔊
                </button>
              </div>

              {/* Diagram Box (Compact, never overflows) */}
              {currentQ.diagram && (
                <div className="w-full max-w-xs h-36 sm:h-44 rounded-2xl bg-[#120726]/90 border-2 border-cyan-400/40 p-2 flex items-center justify-center shadow-xl shrink-0">
                  <EstimationDiagramSVG diagram={currentQ.diagram} />
                </div>
              )}

              {/* Hint Banner */}
              {session.hintUsed && (
                <div className="w-full max-w-2xl bg-amber-950/70 border border-amber-400/60 rounded-xl px-3 py-1.5 text-left fade-in-up shrink-0">
                  <p className="text-xs sm:text-sm text-amber-200 font-extrabold leading-snug">
                    💡 {currentQ.hint}
                  </p>
                </div>
              )}

              {/* 4 Answer Options Grid */}
              <div className="grid grid-cols-2 gap-2.5 w-full max-w-2xl shrink-0">
                {currentQ.options.map((opt, idx) => {
                  const isSelected = selectedOption === opt;
                  let style = 'border-white/15 bg-[#170b33]/90 text-slate-100 hover:border-amber-400/50 hover:bg-[#201042]';
                  if (feedback) {
                    if (opt === currentQ.correctAnswer) {
                      style = 'border-emerald-400 bg-emerald-950/80 text-emerald-200 shadow-glow-green';
                    } else if (isSelected && !feedback.isCorrect) {
                      style = 'border-rose-400 bg-rose-950/80 text-rose-200 opacity-75';
                    }
                  } else if (isSelected) {
                    style = 'border-amber-400 bg-[#351b68] text-white';
                  }

                  return (
                    <button
                      key={idx}
                      disabled={!!feedback}
                      onClick={() => handleOptionClick(opt)}
                      className={`py-2.5 px-4 rounded-2xl border-2 font-display font-black text-base sm:text-lg flex items-center justify-between text-left transition-all cursor-pointer disabled:cursor-not-allowed ${style}`}
                    >
                      <span className="flex-1">{opt}</span>
                      <span className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center text-xs text-slate-200 ml-2 shrink-0">
                        {String.fromCharCode(65 + idx)}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Guided Play Hint Trigger */}
              {selectedMode === 'guided' && !session.hintUsed && !feedback && (
                <button
                  onClick={handleUseHint}
                  className="text-xs sm:text-sm text-amber-300 hover:text-amber-200 font-extrabold underline cursor-pointer shrink-0"
                >
                  💡 Need a hint from Robo?
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Feedback Modal Overlay */}
      {feedback && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm fade-in-up">
          <div
            className={`w-full max-w-lg border-2 rounded-3xl p-6 shadow-2xl flex flex-col items-center text-center ${
              feedback.isCorrect
                ? 'border-emerald-400 bg-[#122828]/95 text-emerald-200'
                : 'border-rose-400 bg-[#2b1022]/95 text-rose-200'
            }`}
          >
            <div className="text-5xl mb-2">{feedback.isCorrect ? '🎉' : '💡'}</div>
            <h3 className="font-display font-black text-2xl sm:text-3xl text-white mb-2">
              {feedback.title}
            </h3>

            {feedback.badge && (
              <div className="w-full bg-amber-950/70 border border-amber-400/50 rounded-2xl p-3 mb-3 flex items-center gap-3 text-left">
                <span className="text-3xl">{feedback.badge.icon}</span>
                <div>
                  <h4 className="font-display font-black text-base text-amber-300">
                    Badge Unlocked: {feedback.badge.name}
                  </h4>
                  <p className="text-xs text-slate-200 font-bold">{feedback.badge.desc}</p>
                </div>
              </div>
            )}

            {feedback.isCorrect && feedback.xpGained > 0 && (
              <div className="inline-flex items-center gap-2 bg-amber-400/20 border border-amber-400/50 px-4 py-1.5 rounded-full text-amber-300 font-black text-sm mb-3">
                <span>✨</span>
                <span>+{feedback.xpGained} XP Earned</span>
              </div>
            )}

            <div className="w-full bg-black/40 border border-white/10 rounded-2xl p-4 mb-5 text-left">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                Explanation:
              </p>
              <p className="text-sm sm:text-base font-extrabold text-white leading-relaxed">
                {feedback.explanation}
              </p>
            </div>

            <button
              onClick={handleNextQuestion}
              className="btn-gold font-display font-black text-base px-9 py-3 rounded-full shadow-lg hover:scale-105 transition cursor-pointer"
            >
              {session.currentIndex < totalQuestions - 1 ? 'Next Question →' : 'Finish World ✓'}
            </button>
          </div>
        </div>
      )}

      {/* Boss Battle Intro Modal */}
      {pendingBossWorld && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md fade-in-up">
          <div className="w-full max-w-lg bg-[#200b3b]/95 border-2 border-rose-500/60 rounded-3xl p-6 shadow-2xl flex flex-col items-center text-center">
            <div className="w-20 h-20 rounded-2xl bg-rose-950/80 border-2 border-rose-400 text-5xl flex items-center justify-center mb-2 animate-pulse">
              {pendingBossWorld.boss.emoji}
            </div>
            <div className="bg-rose-950/80 border border-rose-400/50 text-rose-300 text-xs font-bold px-3 py-0.5 rounded-full mb-1.5 uppercase">
              🚨 ESTIMATION BOSS BATTLE
            </div>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-white mb-2">
              {pendingBossWorld.boss.name}
            </h2>
            <p className="text-slate-200 text-xs sm:text-sm mb-4 leading-relaxed font-semibold">
              Answer 5 challenges in <strong className="text-white">{pendingBossWorld.shortName}</strong> with 3 hearts to earn the{' '}
              <span className="text-amber-300 font-bold">"{pendingBossWorld.boss.reward}"</span> honor!
            </p>
            <div className="flex items-center gap-2 mb-5 bg-black/40 px-4 py-1.5 rounded-full border border-white/10">
              <span className="text-xs font-bold text-slate-300 uppercase mr-1">Hearts:</span>
              <span>❤️❤️❤️</span>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setPendingBossWorld(null)}
                className="btn-secondary text-sm py-2 px-5 rounded-full cursor-pointer"
              >
                Fall Back
              </button>
              <button
                onClick={handleStartBossBattle}
                className="btn-gold text-sm font-extrabold py-2.5 px-6 rounded-full cursor-pointer"
              >
                Challenge Boss! ⚔️
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Badges Modal */}
      {showBadgesModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md fade-in-up">
          <div className="w-full max-w-2xl bg-[#160b38]/95 border-2 border-purple-400/50 rounded-3xl p-5 shadow-2xl flex flex-col max-h-[85vh] overflow-hidden">
            <div className="flex items-center justify-between border-b border-white/15 pb-3 mb-3 shrink-0">
              <div className="flex items-center gap-3">
                <span className="text-3xl">🎖️</span>
                <div>
                  <h2 className="font-display font-extrabold text-lg sm:text-xl text-white">Estimation Badges</h2>
                  <p className="text-xs text-slate-300 font-bold">
                    {progress.badges.length} of {BADGES.length} Badges Unlocked
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowBadgesModal(false)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold flex items-center justify-center cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 overflow-y-auto flex-1 p-1">
              {BADGES.map((b) => {
                const isUnlocked = progress.badges.includes(b.id);
                return (
                  <div
                    key={b.id}
                    className={`p-3 rounded-2xl border-2 flex items-center gap-3 ${
                      isUnlocked
                        ? 'border-amber-400/60 bg-[#25154c]/90 text-white shadow-md'
                        : 'border-white/10 bg-[#100726]/50 text-slate-400 opacity-60'
                    }`}
                  >
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center text-xl shrink-0 ${
                        isUnlocked ? 'bg-amber-400/20 border border-amber-400/40' : 'bg-white/5 border border-white/10'
                      }`}
                    >
                      {isUnlocked ? b.icon : '🔒'}
                    </div>
                    <div className="text-left flex-1 min-w-0">
                      <h4 className="font-display font-extrabold text-xs sm:text-sm leading-tight truncate">
                        {b.name}
                      </h4>
                      <p className="text-[11px] text-slate-300 line-clamp-2 mt-0.5">{b.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PlayStage;
