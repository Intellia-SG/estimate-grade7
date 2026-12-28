import React, { useEffect } from 'react';
import useAppStore from '../store/useAppStore';
import { FloatingSymbols } from '../components/FloatingSymbols';
import { narrationScript } from '../data/narration';
import soundEngine from '../utils/audio';

export const HomeScreen = () => {
  const { setStage, audioEnabled } = useAppStore();

  useEffect(() => {
    if (audioEnabled) {
      soundEngine.playText(narrationScript.home_intro);
    }
    return () => soundEngine.stop();
  }, [audioEnabled]);

  const handleMascotSpeak = () => {
    soundEngine.playClickSound();
    soundEngine.playText(narrationScript.home_intro);
  };

  const journeySteps = [
    { key: 'wonder', icon: '🔍', title: 'Wonder', sub: 'Spark Question', border: 'border-purple-400/20', ring: 'border-purple-400 bg-purple-950/90 text-purple-200 shadow-[0_0_12px_rgba(192,132,252,0.5)]', subColor: 'text-purple-200' },
    { key: 'story', icon: '📖', title: 'Story', sub: '3-Step Guide', border: 'border-amber-400/20', ring: 'border-amber-400 bg-amber-950/90 text-amber-200 shadow-[0_0_12px_rgba(251,191,36,0.5)]', subColor: 'text-amber-200' },
    { key: 'simulate', icon: '🧪', title: 'Simulate', sub: '3 Labs (A, B, C)', border: 'border-teal-400/20', ring: 'border-teal-400 bg-teal-950/90 text-teal-200 shadow-[0_0_12px_rgba(45,212,191,0.5)]', subColor: 'text-teal-200' },
    { key: 'play', icon: '🎮', title: 'Play', sub: '10 Worlds', border: 'border-emerald-400/20', ring: 'border-emerald-400 bg-emerald-950/90 text-emerald-200 shadow-[0_0_12px_rgba(52,211,153,0.5)]', subColor: 'text-emerald-200' },
    { key: 'reflect', icon: '📝', title: 'Reflect', sub: 'Recap & Badges', border: 'border-indigo-400/20', ring: 'border-indigo-400 bg-indigo-950/90 text-indigo-200 shadow-[0_0_12px_rgba(129,140,248,0.5)]', subColor: 'text-indigo-200' },
  ];

  return (
    <div className="w-full h-full flex-1 min-h-0 flex flex-col items-center justify-center p-3 sm:p-5 relative overflow-hidden select-none z-10">
      <FloatingSymbols />

      <div className="relative w-full max-w-4xl flex flex-col items-center text-center fade-in-up z-20 my-auto justify-between overflow-hidden py-1">
        {/* Curriculum Pill Badge */}
        <div className="bg-[#1c0d38] border-2 border-amber-400/50 text-amber-300 text-xs sm:text-sm font-extrabold px-5 py-1 rounded-full shadow-lg mb-2.5 tracking-wide shrink-0">
          ✨ Grade 7 · Number Sense &amp; Estimation
        </div>

        {/* Title */}
        <h1 className="font-display font-black text-4xl sm:text-5xl md:text-6xl text-white text-center leading-tight tracking-tight mb-2 shrink-0">
          Estimate &amp; Verify
          <span className="text-amber-300 font-black block drop-shadow-[0_4px_16px_rgba(250,204,21,0.45)] mt-0.5">
            Smart Answer Quest
          </span>
        </h1>

        {/* Mascot Avatar & Speech Pill */}
        <div className="flex items-center gap-2.5 mb-3 shrink-0">
          <button
            onClick={handleMascotSpeak}
            title="Listen to Alice narration"
            className="w-11 h-11 rounded-2xl bg-amber-400/20 border-2 border-amber-400 text-amber-300 flex items-center justify-center text-xl shadow-[0_0_16px_rgba(250,204,21,0.4)] shrink-0 cursor-pointer hover:scale-105 transition"
          >
            🤖
          </button>
          <div className="bg-white rounded-full px-5 py-1.5 text-[#0c031d] font-display font-extrabold text-xs sm:text-sm md:text-base shadow-xl flex items-center gap-1.5">
            <span>Ready to round tricky numbers and verify your answers?</span>
            <span>🧮</span>
          </div>
        </div>

        {/* Subtitle text */}
        <p className="text-slate-200 text-xs sm:text-sm md:text-base max-w-2xl text-center leading-relaxed mb-3.5 font-semibold drop-shadow-sm shrink-0">
          Join Robo, Maya, and Leo to master rounding, front-end estimation, compatible numbers, reasonableness checks, and real-world budgeting!
        </p>

        {/* YOUR 5-PHASE ESTIMATION QUEST Card */}
        <div className="w-full max-w-3xl bg-[#14082c]/95 border-2 border-purple-400/40 rounded-3xl p-3.5 sm:p-4 shadow-2xl backdrop-blur-md flex flex-col items-center mb-4 shrink-0">
          <p className="text-amber-400 text-xs sm:text-sm font-display font-extrabold tracking-wider text-center mb-3 uppercase">
            YOUR 5-PHASE ESTIMATION QUEST
          </p>

          <div className="grid grid-cols-5 gap-2 sm:gap-3 w-full text-center">
            {journeySteps.map((step) => (
              <button
                key={step.key}
                onClick={() => {
                  soundEngine.playClickSound();
                  setStage(step.key);
                }}
                className={`flex flex-col items-center p-1.5 rounded-2xl bg-white/5 border ${step.border} hover:bg-white/10 transition cursor-pointer group`}
              >
                <div className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl border ${step.ring} flex items-center justify-center text-base mb-1 group-hover:scale-110 transition-transform`}>
                  {step.icon}
                </div>
                <p className="font-display font-extrabold text-white text-xs sm:text-sm">{step.title}</p>
                <p className={`${step.subColor} text-[10px] sm:text-xs font-bold leading-tight mt-0.5`}>{step.sub}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Begin Quest CTA Button */}
        <button
          onClick={() => {
            soundEngine.playClickSound();
            setStage('wonder');
          }}
          className="btn-gold font-display font-black text-lg sm:text-xl px-12 py-3.5 rounded-full shadow-[0_0_24px_rgba(250,204,21,0.5)] hover:scale-105 transition cursor-pointer shrink-0"
        >
          Begin Quest 🚀
        </button>
      </div>
    </div>
  );
};

export default HomeScreen;
