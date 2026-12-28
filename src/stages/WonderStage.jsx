import React, { useEffect, useState } from 'react';
import useAppStore from '../store/useAppStore';
import { FloatingSymbols } from '../components/FloatingSymbols';
import { narrationScript } from '../data/narration';
import soundEngine from '../utils/audio';

const GROCERY_ITEMS = [
  { name: 'Granola Box', exact: 4.89, rounded: 5, icon: '🥣' },
  { name: 'Olive Oil', exact: 11.25, rounded: 11, icon: '🫒' },
  { name: 'Berry Pack', exact: 7.95, rounded: 8, icon: '🫐' },
  { name: 'Pasta & Sauce', exact: 14.1, rounded: 14, icon: '🍝' },
];

export const WonderStage = () => {
  const { setStage, audioEnabled } = useAppStore();
  const [selectedChoice, setSelectedChoice] = useState(null);

  useEffect(() => {
    if (audioEnabled) {
      soundEngine.playText(narrationScript.wonder_prompt);
    }
    return () => soundEngine.stop();
  }, [audioEnabled]);

  const handleSelectChoice = (choice) => {
    soundEngine.playClickSound();
    setSelectedChoice(choice);
    if (audioEnabled) {
      if (choice === 'rule') {
        soundEngine.playCorrectChime();
        soundEngine.playText(narrationScript.wonder_rule_right);
      } else {
        soundEngine.playText(narrationScript.wonder_guess_wrong);
      }
    }
  };

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-2 sm:p-4 relative overflow-hidden select-none z-10">
      <FloatingSymbols />

      <div className="w-full max-w-3xl glass-card flex flex-col items-center text-center fade-in-up z-20 my-auto py-3 sm:py-4 px-4 sm:px-6 border-2 border-purple-400/40 rounded-3xl shadow-2xl bg-[#160b38]/95 max-h-[calc(100dvh-var(--header-h,56px)-12px)] overflow-y-auto overflow-x-hidden justify-between">
        {/* Glowing Phase Band */}
        <div className="phase-band phase-band--wonder w-24 h-1.5 bg-purple-400 rounded-full mb-1 shadow-[0_0_16px_rgba(192,132,252,0.8)] shrink-0" />

        <div className="flex items-center gap-2 mb-1 shrink-0">
          <span className="text-xl sm:text-2xl">🔍</span>
          <span className="text-purple-300 font-display font-extrabold text-xs sm:text-sm tracking-wider uppercase">
            Phase 1: Wonder &amp; Curiosity
          </span>
        </div>

        <h2 className="font-display font-black text-xl sm:text-2xl md:text-3xl text-purple-100 mb-2 max-w-2xl shrink-0">
          Can Any Guess Be an Estimate — Or Do Rules Catch Mistakes?
        </h2>

        {/* Real-World Grocery Checkout Hook Box */}
        <div className="w-full bg-[#1e143c]/90 border border-purple-400/30 rounded-2xl p-3 mb-2 flex flex-col items-center shadow-xl shrink-0 gap-2.5">
          {/* 4 Grocery Items Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 w-full">
            {GROCERY_ITEMS.map((item) => (
              <div
                key={item.name}
                className="bg-[#110828] border border-purple-400/25 rounded-xl p-2 flex flex-col items-center"
              >
                <span className="text-2xl">{item.icon}</span>
                <span className="text-xs font-extrabold text-white mt-0.5">{item.name}</span>
                <span className="text-xs font-mono font-black text-cyan-300">${item.exact.toFixed(2)}</span>
              </div>
            ))}
          </div>

          <div className="w-full bg-rose-950/50 border border-rose-400/40 rounded-xl px-3 py-1.5 text-xs sm:text-sm font-black text-rose-200 flex items-center justify-center gap-2">
            <span>🧾</span>
            <span>The checkout screen flashes <strong className="text-amber-300 font-mono">$92.19</strong>! Maya says: "Any random guess like $85 works for an estimate!"</span>
          </div>

          {/* Interactive Test Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 w-full">
            <button
              onClick={() => handleSelectChoice('guess')}
              className={`p-2.5 rounded-xl border-2 text-left text-xs transition cursor-pointer ${
                selectedChoice === 'guess'
                  ? 'bg-rose-950/80 border-rose-400 text-rose-100 ring-2 ring-rose-400/50'
                  : 'bg-white/5 hover:bg-white/10 border-white/15 text-slate-200'
              }`}
            >
              <span className="font-display font-black text-rose-300 block">Maya's Random Guess: ≈ $85</span>
              <span className="text-[11px] text-slate-300 font-bold">
                {selectedChoice === 'guess'
                  ? '✗ Oops! A wild guess agrees with $92.19 and misses the double-scan error!'
                  : 'Click to test Maya’s idea (no rounding rule)'}
              </span>
            </button>

            <button
              onClick={() => handleSelectChoice('rule')}
              className={`p-2.5 rounded-xl border-2 text-left text-xs transition cursor-pointer ${
                selectedChoice === 'rule'
                  ? 'bg-emerald-950/80 border-emerald-400 text-emerald-100 ring-2 ring-emerald-400/50'
                  : 'bg-white/5 hover:bg-white/10 border-white/15 text-slate-200'
              }`}
            >
              <span className="font-display font-black text-emerald-300 block">Rounding Rule: $5 + $11 + $8 + $14 = $38</span>
              <span className="text-[11px] text-slate-300 font-bold">
                {selectedChoice === 'rule'
                  ? '✓ Caught it! $92.19 is way above ~$38 — the cashier scanned an item extra!'
                  : 'Click to test rounding each price to the nearest $1'}
              </span>
            </button>
          </div>
        </div>

        {/* Mascot Thinking Bubble (Click to replay Alice narration) */}
        <div className="flex items-center gap-2.5 bg-[#14082c]/90 border border-purple-500/40 rounded-2xl px-3.5 py-2 mb-2.5 shrink-0 max-w-2xl shadow-md">
          <button
            onClick={() => {
              soundEngine.playClickSound();
              soundEngine.playText(narrationScript.wonder_prompt);
            }}
            title="Replay Alice narration"
            className="w-9 h-9 rounded-xl bg-purple-500/30 border border-purple-400/50 text-purple-200 flex items-center justify-center font-bold text-lg shrink-0 cursor-pointer hover:scale-105 transition"
          >
            🤖
          </button>
          <p className="text-slate-100 text-xs sm:text-sm font-bold text-left leading-snug">
            "A good estimate always follows rounding rules so it stays close to the true answer — and immediately spots mistakes!"
          </p>
        </div>

        <button
          onClick={() => {
            soundEngine.playClickSound();
            setStage('story');
          }}
          className="btn-gold text-xs sm:text-sm md:text-base font-black px-8 py-2.5 rounded-full flex items-center gap-2 cursor-pointer shadow-lg hover:scale-105 transition shrink-0"
        >
          <span>Discover the 3-Section Toolkit</span>
          <span>→</span>
        </button>
      </div>
    </div>
  );
};

export default WonderStage;
