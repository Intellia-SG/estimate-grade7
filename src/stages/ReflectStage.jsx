import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import useAppStore from '../store/useAppStore';
import { FloatingSymbols } from '../components/FloatingSymbols';
import { worldsData } from '../data/worlds';
import { BADGES } from '../utils/badgeEngine';
import { narrationScript } from '../data/narration';
import soundEngine from '../utils/audio';

const RECAP_QUESTIONS = [
  {
    id: 'recap-1',
    prompt: 'Why must an estimate follow rounding or compatible-number rules instead of any random guess?',
    options: [
      { text: 'Rules keep the estimate close to the true value so big calculation errors stand out right away.', correct: true },
      { text: 'Random guesses are illegal in Grade 7 calculators.', correct: false },
      { text: 'Estimates must always end in the digit 5.', correct: false },
      { text: 'Rounding always gives the exact final answer.', correct: false },
    ],
    explanation: 'A disciplined estimate stays near the real value, acting as a safety net that catches missing zeros or double-scanned items.',
  },
  {
    id: 'recap-2',
    prompt: 'Your rounded estimate for a trip is 900 km, and your calculation gives 1,908 km. What does the Reasonableness Gauge tell you?',
    options: [
      { text: 'Too High — stop and recheck your addition or place values for a mistake.', correct: true },
      { text: 'Reasonable — any number starting with 9 or 19 is close enough.', correct: false },
      { text: 'Too Low — you need to multiply by 2.', correct: false },
      { text: 'Skip verification because calculators never have typos.', correct: false },
    ],
    explanation: '1,908 is more than double 900 — a gap that huge signals an error (like an extra carried 1 in the thousands place).',
  },
  {
    id: 'recap-3',
    prompt: 'Under standard Grade 7 rounding to the nearest ten, how do 45 and 65 round?',
    options: [
      { text: '5 or more rounds UP: 45 rounds to 50 and 65 rounds to 70.', correct: true },
      { text: 'Both round down to 40 and 60.', correct: false },
      { text: '45 rounds down to 40, while 65 rounds up to 70.', correct: false },
      { text: 'Neither number can be rounded.', correct: false },
    ],
    explanation: 'When the units digit is 5 or greater, round UP to the next ten: 45 → 50 and 65 → 70.',
  },
];

export const ReflectStage = () => {
  const { progress, audioEnabled, completeJourney } = useAppStore();
  const [recapIdx, setRecapIdx] = useState(0);
  const [recapAnswers, setRecapAnswers] = useState({});
  const [recapCompleted, setRecapCompleted] = useState(false);
  const [reflectionText, setReflectionText] = useState('');
  const [recapFeedback, setRecapFeedback] = useState(null);

  const minLength = 10;
  const currentRecapQ = RECAP_QUESTIONS[recapIdx];

  useEffect(() => {
    if (audioEnabled) {
      soundEngine.playText(narrationScript.reflect_intro);
    }
    return () => soundEngine.stop();
  }, [audioEnabled]);

  const handleRecapSelect = (opt) => {
    soundEngine.playClickSound();
    setRecapAnswers((prev) => ({ ...prev, [currentRecapQ.id]: opt.text }));
    if (opt.correct) {
      soundEngine.playCorrectChime();
      setRecapFeedback({ status: 'correct', text: currentRecapQ.explanation });
      if (audioEnabled) soundEngine.playText(narrationScript.correct_cheer);
    } else {
      setRecapFeedback({ status: 'wrong', text: `Review the rule: ${currentRecapQ.explanation}` });
      if (audioEnabled) soundEngine.playText(narrationScript.incorrect_try_again);
    }
  };

  const handleNextRecap = () => {
    soundEngine.playClickSound();
    setRecapFeedback(null);
    if (recapIdx < RECAP_QUESTIONS.length - 1) {
      setRecapIdx((i) => i + 1);
    } else {
      setRecapCompleted(true);
    }
  };

  const handleSubmit = () => {
    soundEngine.playClickSound();
    if (audioEnabled) {
      soundEngine.playText(narrationScript.mission_complete);
    }
    try {
      confetti({ particleCount: 140, spread: 80, origin: { y: 0.6 } });
    } catch {}
    completeJourney();
  };

  const charCount = reflectionText.trim().length;
  const unlockedBadgeObjs = BADGES.filter((b) => progress.badges.includes(b.id));

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-3 sm:p-5 relative overflow-hidden select-none z-10">
      <FloatingSymbols />

      <div className="w-full max-w-4xl max-h-[calc(100dvh-var(--header-h,56px)-16px)] reflect-card bg-[#160b38]/95 border-2 border-purple-400/40 rounded-3xl p-4 sm:p-6 shadow-2xl backdrop-blur-md flex flex-col items-center fade-in-up z-20 my-auto overflow-y-auto">
        <div className="w-24 h-1.5 bg-purple-400 rounded-full mb-2 shadow-[0_0_18px_rgba(168,85,247,0.85)] shrink-0" />

        <button
          onClick={() => soundEngine.playText(narrationScript.reflect_intro)}
          className="font-display font-black text-2xl sm:text-3xl text-white mb-3 flex items-center gap-2.5 shrink-0 cursor-pointer hover:text-amber-300 transition"
          title="Replay Alice narration"
        >
          <span className="text-3xl">🏆</span>
          <span>Estimation Debrief &amp; Scorecard</span>
          <span className="text-sm">🔊</span>
        </button>

        {/* PART 1: 3-QUESTION CONCEPTUAL RECAP */}
        {!recapCompleted && currentRecapQ && (
          <div className="w-full bg-[#1e1044]/95 border-2 border-purple-400/40 rounded-2xl p-4 sm:p-5 flex flex-col items-center gap-3.5 mb-2 shrink-0 fade-in-up">
            <div className="w-full flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs sm:text-sm font-bold text-amber-300 uppercase tracking-wider">
                📝 Conceptual Debrief Quiz (Question {recapIdx + 1} of {RECAP_QUESTIONS.length})
              </span>
              <span className="text-xs sm:text-sm text-slate-300 font-bold">
                Rounding · Verification · Reasonableness
              </span>
            </div>

            <p className="font-display font-black text-lg sm:text-xl text-white text-center leading-snug">
              {currentRecapQ.prompt}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
              {currentRecapQ.options.map((opt, oi) => {
                const isSelected = recapAnswers[currentRecapQ.id] === opt.text;
                const showResult = isSelected && recapFeedback;

                return (
                  <button
                    key={oi}
                    onClick={() => handleRecapSelect(opt)}
                    className={`p-3.5 rounded-xl border-2 font-display text-sm sm:text-base text-left transition cursor-pointer flex items-center justify-between ${
                      showResult
                        ? opt.correct
                          ? 'border-emerald-400 bg-emerald-950/80 text-white'
                          : 'border-rose-400 bg-rose-950/80 text-white'
                        : isSelected
                        ? 'border-amber-400 bg-[#32175c] text-white'
                        : 'border-white/15 bg-white/5 text-slate-200 hover:border-cyan-400'
                    }`}
                  >
                    <span className="flex-1 font-bold">{opt.text}</span>
                    <span className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-xs font-mono ml-2 shrink-0">
                      {String.fromCharCode(65 + oi)}
                    </span>
                  </button>
                );
              })}
            </div>

            {recapFeedback && (
              <div className="w-full flex flex-wrap items-center justify-between mt-1 gap-2">
                <span
                  className={`text-sm font-extrabold flex-1 text-left ${
                    recapFeedback.status === 'correct' ? 'text-emerald-300' : 'text-rose-300'
                  }`}
                >
                  {recapFeedback.text}
                </span>
                <button
                  onClick={handleNextRecap}
                  className="btn-gold text-sm font-black py-2 px-6 rounded-full shrink-0 cursor-pointer shadow-lg hover:scale-105 transition"
                >
                  {recapIdx < RECAP_QUESTIONS.length - 1 ? 'Next Question →' : 'View Final Scorecard ✓'}
                </button>
              </div>
            )}
          </div>
        )}

        {/* PART 2: SCORECARD & REFLECTION */}
        {recapCompleted && (
          <div className="w-full flex flex-col items-center fade-in-up space-y-3">
            {/* Top 4 Real Score Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 w-full">
              <div className="bg-[#1a0e42]/95 border-2 border-purple-400/35 rounded-2xl p-3 flex flex-col items-center text-center shadow-lg">
                <span className="text-xl">✨</span>
                <span className="font-display font-black text-2xl text-amber-400">{progress.totalXP}</span>
                <span className="text-xs font-black text-slate-200">Total XP</span>
              </div>

              <div className="bg-[#1a0e42]/95 border-2 border-purple-400/35 rounded-2xl p-3 flex flex-col items-center text-center shadow-lg">
                <span className="text-xl">⭐</span>
                <span className="font-display font-black text-2xl text-amber-400">{progress.totalStars} / 30</span>
                <span className="text-xs font-black text-slate-200">Stars</span>
              </div>

              <div className="bg-[#1a0e42]/95 border-2 border-purple-400/35 rounded-2xl p-3 flex flex-col items-center text-center shadow-lg">
                <span className="text-xl">✅</span>
                <span className="font-display font-black text-2xl text-emerald-400">{progress.totalCorrect}</span>
                <span className="text-xs font-black text-slate-200">Correct Answers</span>
              </div>

              <div className="bg-[#1a0e42]/95 border-2 border-purple-400/35 rounded-2xl p-3 flex flex-col items-center text-center shadow-lg">
                <span className="text-xl">🔥</span>
                <span className="font-display font-black text-2xl text-amber-400">{progress.bestStreak}</span>
                <span className="text-xs font-black text-slate-200">Best Streak</span>
              </div>
            </div>

            {/* World Results Strip */}
            <div className="w-full flex flex-col items-center">
              <span className="text-xs font-black text-amber-400 tracking-wider uppercase mb-1">
                WORLD RESULTS (10 WORLDS)
              </span>
              <div className="grid grid-cols-5 sm:grid-cols-10 gap-1.5 w-full">
                {worldsData.map((w) => {
                  const res = progress.worldStars[w.id];
                  return (
                    <div
                      key={w.id}
                      className="bg-[#1a0e42]/80 border border-purple-400/30 rounded-xl p-1.5 flex flex-col items-center justify-between text-center min-h-[46px]"
                    >
                      <span className="text-[11px] font-black text-slate-300">W{w.id}</span>
                      <span className="text-xs font-black text-amber-400">
                        {res != null && res > 0 ? `${res}★` : '—'}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Dynamic Unlocked Badges Strip */}
            <div className="w-full bg-[#1a0e42]/70 border border-purple-400/30 rounded-2xl p-2.5 flex flex-wrap items-center justify-center gap-2">
              <span className="text-xs font-black text-purple-200 mr-1">
                Badges Earned ({unlockedBadgeObjs.length}/{BADGES.length}):
              </span>
              {unlockedBadgeObjs.length > 0 ? (
                unlockedBadgeObjs.map((b) => (
                  <span
                    key={b.id}
                    className="inline-flex items-center gap-1 bg-amber-400/15 border border-amber-400/50 text-amber-200 px-2.5 py-0.5 rounded-full text-xs font-black"
                  >
                    <span>{b.icon}</span>
                    <span>{b.name}</span>
                  </span>
                ))
              ) : (
                <span className="text-xs text-slate-400 font-bold">
                  Play worlds or finish all 3 labs to unlock badges!
                </span>
              )}
            </div>

            {/* Reflection Textarea to Robo */}
            <div className="w-full flex items-start gap-3">
              <div className="w-12 h-12 rounded-full bg-[#1e0e4a] border-2 border-amber-400 flex items-center justify-center text-2xl shadow-lg shrink-0 mt-1">
                🤖
              </div>

              <div className="flex-1 flex flex-col text-left">
                <h3 className="font-display font-black text-sm sm:text-base text-white mb-1 leading-tight">
                  Explain to Robo: How does estimating before solving protect you from real-world math mistakes?
                </h3>

                <div className="w-full bg-[#0e0626] border-2 border-purple-400/40 rounded-2xl p-2.5 flex flex-col shadow-inner">
                  <textarea
                    rows="2"
                    value={reflectionText}
                    onChange={(e) => setReflectionText(e.target.value)}
                    placeholder="Dear Robo, estimating first helps me spot errors because..."
                    className="w-full bg-transparent text-sm sm:text-base font-bold text-white placeholder-slate-400 outline-none resize-none font-sans"
                  />
                  <div className="text-xs font-black text-slate-300 text-right mt-0.5">
                    {charCount} / {minLength} min characters
                  </div>
                </div>
              </div>
            </div>

            <button
              disabled={charCount < minLength}
              onClick={handleSubmit}
              className="btn-gold font-display font-black text-base px-8 py-2.5 rounded-full shadow-[0_0_25px_rgba(250,204,21,0.65)] hover:scale-105 transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Complete Estimation Mission! 🎖️
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export function CelebrationScreen() {
  const { progress, audioEnabled, resetWorldsProgress } = useAppStore();

  useEffect(() => {
    try {
      confetti({ particleCount: 160, spread: 90, origin: { y: 0.5 } });
    } catch {}
    if (audioEnabled) {
      soundEngine.playText(narrationScript.mission_complete);
    }
    return () => soundEngine.stop();
  }, [audioEnabled]);

  return (
    <div className="w-screen h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden select-none z-20 bg-[#0c0424]">
      <FloatingSymbols />

      <div className="w-full max-w-md glass-card flex flex-col items-center text-center fade-in-up z-30 my-auto py-6 px-6 border-2 border-amber-400/50 rounded-3xl bg-[#160a36]/95 shadow-2xl">
        <span className="text-6xl mb-2 animate-bounce">🎖️🤖</span>

        <div className="bg-[#1c0d38] border border-amber-400/40 text-amber-300 text-xs font-bold px-4 py-1 rounded-full mb-2">
          Grade 7 Math: Estimate &amp; Verify Mastered!
        </div>

        <h1 className="font-display font-black text-2xl sm:text-3xl text-white mb-2">
          Chief Answer Verifier!
        </h1>

        <p className="text-slate-300 text-xs sm:text-sm mb-4 leading-relaxed font-extrabold">
          Congratulations! You mastered rounding, compatible numbers, reasonableness verification, and real-world budget estimation!
        </p>

        <div className="grid grid-cols-2 gap-3 w-full mb-5">
          <div className="bg-[#1e1342] border border-purple-400/30 rounded-2xl p-2.5 text-center">
            <span className="text-xs text-slate-400 font-bold block">TOTAL XP</span>
            <span className="font-display font-black text-2xl text-amber-300">{progress.totalXP}</span>
          </div>
          <div className="bg-[#1e1342] border border-purple-400/30 rounded-2xl p-2.5 text-center">
            <span className="text-xs text-slate-400 font-bold block">TOTAL STARS</span>
            <span className="font-display font-black text-2xl text-amber-300">{progress.totalStars} / 30</span>
          </div>
        </div>

        <button
          onClick={resetWorldsProgress}
          className="btn-gold font-display font-black text-base py-3 px-8 rounded-full shadow-xl hover:scale-105 transition cursor-pointer"
        >
          Start New Quest 🚀
        </button>
      </div>
    </div>
  );
}

export default ReflectStage;
