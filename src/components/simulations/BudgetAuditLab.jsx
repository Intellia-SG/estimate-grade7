import React, { useState } from 'react';
import soundEngine from '../../utils/audio';
import { narrationScript } from '../../data/narration';

const PRIZE_BUNDLES = [
  { id: 'boardgame', name: 'Board Game Set', exact: 46.95, rounded: 47, fits: true },
  { id: 'artkit', name: 'Art & Sketch Kit', exact: 64.5, rounded: 65, fits: false },
  { id: 'basketball', name: 'Basketball & Pump', exact: 38.2, rounded: 38, fits: true },
  { id: 'science', name: 'Science Lab Kit', exact: 79.9, rounded: 80, fits: false },
];

export function BudgetAuditLab({ onComplete, audioEnabled = true }) {
  const [tipGuess, setTipGuess] = useState(null); // Correct: 30 (20% of $150)
  const [remainingGuess, setRemainingGuess] = useState(null); // Correct: 50 ($300 - ($150 + $30 + $40 + $30))
  const [pickedBundleId, setPickedBundleId] = useState(null);
  const [isCompleted, setIsCompleted] = useState(false);

  const tipCorrect = tipGuess === 30;
  const remainingCorrect = remainingGuess === 50;
  const pickedBundle = PRIZE_BUNDLES.find((b) => b.id === pickedBundleId);
  const bundleFits = Boolean(pickedBundle && pickedBundle.fits);
  const readyToFinish = tipCorrect && remainingCorrect && bundleFits;

  const handlePickBundle = (bundle) => {
    soundEngine.playClickSound();
    setPickedBundleId(bundle.id);
    if (tipCorrect && remainingCorrect && bundle.fits) {
      soundEngine.playCorrectChime();
      setIsCompleted(true);
      if (audioEnabled) {
        soundEngine.playText(narrationScript.sim_c_complete);
      }
    }
  };

  return (
    <div className="w-full h-full flex flex-col justify-between gap-2 text-white select-none overflow-hidden">
      {/* Top Row: Party Budget Breakdown + Steps 1 & 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-2.5 flex-1 min-h-0 overflow-hidden">
        {/* Left: Budget & Multi-Step Estimation Questions (6 cols) */}
        <div className="lg:col-span-6 bg-[#120728]/95 border border-purple-400/30 rounded-2xl p-2.5 flex flex-col justify-between gap-1.5 overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="font-display font-black text-xs text-amber-300">
              Class Party Budget Cap: <span className="text-emerald-300 font-mono">$300</span>
            </span>
            <span className="text-[10px] font-bold text-slate-300">Round each to nearest $10</span>
          </div>

          {/* Itemized Expenses */}
          <div className="grid grid-cols-3 gap-1.5 text-center">
            <div className="bg-[#0b041c] border border-white/15 rounded-xl p-1.5">
              <p className="text-[10px] text-slate-300 font-bold">🍕 Pizza</p>
              <p className="text-xs font-mono font-black text-white">$148.50</p>
              <p className="text-[11px] font-mono font-black text-cyan-300">≈ $150</p>
            </div>
            <div className="bg-[#0b041c] border border-white/15 rounded-xl p-1.5">
              <p className="text-[10px] text-slate-300 font-bold">🥤 Drinks</p>
              <p className="text-xs font-mono font-black text-white">$43.20</p>
              <p className="text-[11px] font-mono font-black text-cyan-300">≈ $40</p>
            </div>
            <div className="bg-[#0b041c] border border-white/15 rounded-xl p-1.5">
              <p className="text-[10px] text-slate-300 font-bold">🎈 Decor</p>
              <p className="text-xs font-mono font-black text-white">$28.90</p>
              <p className="text-[11px] font-mono font-black text-cyan-300">≈ $30</p>
            </div>
          </div>

          {/* Step 1: 20% Delivery Tip */}
          <div className="bg-[#0b041c] border border-white/15 rounded-xl p-2">
            <p className="text-[11px] font-black text-amber-300 mb-1">
              Step 1: Estimate a 20% tip on the rounded $150 pizza bill:
            </p>
            <div className="grid grid-cols-3 gap-1.5">
              {[20, 30, 45].map((val) => (
                <button
                  key={val}
                  onClick={() => {
                    soundEngine.playClickSound();
                    setTipGuess(val);
                  }}
                  className={`py-1 rounded-lg font-mono font-black text-xs border transition cursor-pointer ${
                    tipGuess === val
                      ? val === 30
                        ? 'bg-emerald-950 border-emerald-400 text-emerald-300'
                        : 'bg-rose-950 border-rose-400 text-rose-300'
                      : 'bg-white/5 hover:bg-white/10 border-white/15 text-slate-200'
                  }`}
                >
                  ${val}
                </button>
              ))}
            </div>
          </div>

          {/* Step 2: Remaining Budget */}
          <div className="bg-[#0b041c] border border-white/15 rounded-xl p-2">
            <p className="text-[11px] font-black text-amber-300 mb-1">
              Step 2: Leftover from $300? ($300 − ($150 + $30 tip + $40 + $30))
            </p>
            <div className="grid grid-cols-3 gap-1.5">
              {[40, 50, 80].map((val) => (
                <button
                  key={val}
                  onClick={() => {
                    soundEngine.playClickSound();
                    setRemainingGuess(val);
                  }}
                  className={`py-1 rounded-lg font-mono font-black text-xs border transition cursor-pointer ${
                    remainingGuess === val
                      ? val === 50
                        ? 'bg-emerald-950 border-emerald-400 text-emerald-300'
                        : 'bg-rose-950 border-rose-400 text-rose-300'
                      : 'bg-white/5 hover:bg-white/10 border-white/15 text-slate-200'
                  }`}
                >
                  ${val}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Interactive Party Prize Catalog Image (6 cols) */}
        <div className="lg:col-span-6 bg-[#120728]/95 border border-purple-400/30 rounded-2xl p-2 flex flex-col justify-between min-h-0 overflow-hidden">
          <div className="flex items-center justify-between mb-1 shrink-0">
            <span className="font-display font-black text-xs text-cyan-300">
              Step 3: Click a Prize Bundle That Fits ≤ $50!
            </span>
            {pickedBundle && (
              <span className={`text-[11px] font-mono font-black px-2 py-0.5 rounded-full ${
                pickedBundle.fits ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'
              }`}>
                {pickedBundle.fits ? '✓ Fits Budget!' : '⚠️ Over $50!'}
              </span>
            )}
          </div>

          <div className="flex-1 min-h-0 flex items-center justify-center">
            <div className="relative w-full max-h-full aspect-video rounded-xl overflow-hidden border-2 border-purple-500/40 bg-[#0b041c]">
              <img
                src="/assets/images/sim_party_catalog.jpg"
                alt="Party Prize Bundles Table with 4 selectable bundles"
                className="w-full h-full object-fill"
              />
              <div className="absolute inset-0 grid grid-cols-2 grid-rows-2">
                {PRIZE_BUNDLES.map((b) => {
                  const isSelected = pickedBundleId === b.id;
                  return (
                    <button
                      key={b.id}
                      onClick={() => handlePickBundle(b)}
                      className={`relative flex flex-col justify-between p-2 transition-all cursor-pointer border ${
                        isSelected
                          ? b.fits
                            ? 'border-emerald-400 bg-emerald-400/15 shadow-[inset_0_0_16px_rgba(52,211,153,0.45)]'
                            : 'border-rose-400 bg-rose-400/15 shadow-[inset_0_0_16px_rgba(244,63,94,0.45)]'
                          : 'border-white/10 hover:bg-amber-400/10 hover:border-amber-300/60'
                      }`}
                    >
                      <span className="self-start bg-[#0e0622]/90 text-white text-[10px] sm:text-[11px] font-black px-2 py-0.5 rounded-md border border-white/20">
                        {b.name}
                      </span>
                      <span className="self-end bg-[#0e0622]/95 text-amber-300 font-mono font-black text-xs px-2 py-0.5 rounded-md border border-amber-400/50">
                        ${b.exact.toFixed(2)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Audit Bar */}
      <div className="bg-[#120728]/95 border border-purple-400/30 rounded-2xl px-3 py-2 shrink-0 flex items-center justify-between gap-2">
        <span className="text-xs font-bold">
          {readyToFinish ? (
            <span className="text-emerald-300 font-black">
              ✓ Budget Audited! $250 + ≈${pickedBundle.rounded} = ≈${250 + pickedBundle.rounded} (Under $300 cap!)
            </span>
          ) : (
            <span className="text-slate-300">
              Solve Steps 1 &amp; 2, then select an affordable prize bundle from the image.
            </span>
          )}
        </span>

        {readyToFinish && (
          <button
            onClick={() => {
              if (!isCompleted) {
                setIsCompleted(true);
                if (audioEnabled) soundEngine.playText(narrationScript.sim_c_complete);
              }
              if (onComplete) onComplete();
            }}
            className="btn-gold font-display font-black text-xs py-1.5 px-5 rounded-full shadow-lg hover:scale-105 transition cursor-pointer shrink-0"
          >
            Complete Station C ✓
          </button>
        )}
      </div>
    </div>
  );
}

export default BudgetAuditLab;
