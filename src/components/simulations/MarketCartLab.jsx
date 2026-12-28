import React, { useState } from 'react';
import soundEngine from '../../utils/audio';
import { narrationScript } from '../../data/narration';

const SHELF_ITEMS = [
  { id: 'sandwich', name: 'Sandwich Box', exact: 6.85, rounded: 7, row: 0, col: 0 },
  { id: 'juice', name: 'Orange Juice', exact: 2.15, rounded: 2, row: 0, col: 1 },
  { id: 'fruit', name: 'Berry Fruit Cup', exact: 3.9, rounded: 4, row: 0, col: 2 },
  { id: 'pasta', name: 'Pasta Bowl', exact: 8.45, rounded: 8, row: 1, col: 0 },
  { id: 'trailmix', name: 'Trail Mix', exact: 4.5, rounded: 5, row: 1, col: 1 },
  { id: 'muffin', name: 'Choco Muffin', exact: 3.25, rounded: 3, row: 1, col: 2 },
];

export function MarketCartLab({ onComplete, audioEnabled = true }) {
  const [selectedIds, setSelectedIds] = useState(['sandwich', 'juice', 'trailmix']);
  const [userRounds, setUserRounds] = useState({
    sandwich: 5,
    juice: 1,
    fruit: 2,
    pasta: 6,
    trailmix: 3,
    muffin: 2,
  });
  const [hasDoubleScanError, setHasDoubleScanError] = useState(true);
  const [auditChoice, setAuditChoice] = useState(null);
  const [isCompleted, setIsCompleted] = useState(false);

  const selectedItems = SHELF_ITEMS.filter((it) => selectedIds.includes(it.id));
  const exactTotal = Number(selectedItems.reduce((sum, it) => sum + it.exact, 0).toFixed(2));
  const expectedEstimate = selectedItems.reduce((sum, it) => sum + it.rounded, 0);
  const userEstimate = selectedItems.reduce((sum, it) => sum + (userRounds[it.id] ?? 0), 0);
  const allRoundedCorrect =
    selectedItems.length === 3 &&
    selectedItems.every((it) => (userRounds[it.id] ?? 0) === it.rounded);

  // Cashier screen either shows an erroneous extra $24.00 charge or the true exact total
  const registerTotal = hasDoubleScanError ? Number((exactTotal + 24).toFixed(2)) : exactTotal;

  const toggleItem = (item) => {
    soundEngine.playClickSound();
    setAuditChoice(null);
    setSelectedIds((prev) => {
      if (prev.includes(item.id)) {
        if (prev.length <= 1) return prev;
        return prev.filter((id) => id !== item.id);
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), item.id];
      }
      return [...prev, item.id];
    });
  };

  const adjustRound = (id, delta) => {
    soundEngine.playClickSound();
    setAuditChoice(null);
    setUserRounds((prev) => ({
      ...prev,
      [id]: Math.max(0, Math.min(20, (prev[id] ?? 0) + delta)),
    }));
  };

  const handleAudit = (choice) => {
    soundEngine.playClickSound();
    setAuditChoice(choice);
    const correctChoice = hasDoubleScanError ? 'error' : 'ok';
    if (choice === correctChoice && allRoundedCorrect) {
      soundEngine.playCorrectChime();
      setIsCompleted(true);
      if (audioEnabled) {
        soundEngine.playText(narrationScript.sim_a_complete);
      }
    }
  };

  const toggleScenario = () => {
    soundEngine.playClickSound();
    setHasDoubleScanError((v) => !v);
    setAuditChoice(null);
  };

  return (
    <div className="w-full h-full flex flex-col justify-between gap-2 text-white select-none overflow-hidden">
      {/* Top Grid: Left = Selectable High-Res Shelf Image, Right = Rounding Stepper Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-2.5 flex-1 min-h-0 overflow-hidden">
        {/* Left: Interactive Café Shelf Image (7 cols) */}
        <div className="lg:col-span-7 bg-[#120728]/95 border border-purple-400/30 rounded-2xl p-2 flex flex-col justify-between min-h-0 overflow-hidden">
          <div className="flex items-center justify-between mb-1 shrink-0">
            <span className="font-display font-black text-xs text-cyan-300">
              Step 1: Click 3 Items on the Café Shelf ({selectedItems.length}/3 picked)
            </span>
            <button
              onClick={toggleScenario}
              className="text-[10px] font-black bg-purple-900/70 hover:bg-purple-800 border border-purple-400/40 text-amber-300 px-2.5 py-0.5 rounded-full cursor-pointer"
            >
              {hasDoubleScanError ? 'Mode: Glitchy Register 🧾' : 'Mode: Accurate Register ✓'}
            </button>
          </div>

          {/* Image container with 3x2 clickable hotspot grid locked to 16:9 aspect */}
          <div className="flex-1 min-h-0 flex items-center justify-center">
            <div className="relative w-full max-h-full aspect-video rounded-xl overflow-hidden border-2 border-purple-500/40 bg-[#0b041c]">
              <img
                src="/assets/images/sim_market_shelf.jpg"
                alt="School Café Shelf with 6 selectable food items"
                className="w-full h-full object-fill"
              />
              <div className="absolute inset-0 grid grid-cols-3 grid-rows-2">
                {SHELF_ITEMS.map((item) => {
                  const isSelected = selectedIds.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      onClick={() => toggleItem(item)}
                      className={`relative flex flex-col justify-between p-1.5 transition-all cursor-pointer border ${
                        isSelected
                          ? 'border-amber-400 bg-amber-400/15 shadow-[inset_0_0_16px_rgba(250,204,21,0.45)]'
                          : 'border-white/10 hover:bg-cyan-400/10 hover:border-cyan-300/60'
                      }`}
                    >
                      <div className="flex items-center justify-between w-full">
                        <span className="bg-[#0e0622]/90 text-white text-[10px] font-black px-1.5 py-0.5 rounded-md border border-white/20 truncate max-w-[72%]">
                          {item.name}
                        </span>
                        {isSelected && (
                          <span className="w-4 h-4 rounded-full bg-amber-400 text-slate-950 text-[10px] font-black flex items-center justify-center shrink-0">
                            ✓
                          </span>
                        )}
                      </div>
                      <div className="flex justify-end w-full">
                        <span className="bg-[#0e0622]/95 text-amber-300 font-mono font-black text-[11px] px-2 py-0.5 rounded-md border border-amber-400/50 shadow">
                          ${item.exact.toFixed(2)}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Round Each Selected Item to Nearest $1 (5 cols) */}
        <div className="lg:col-span-5 bg-[#120728]/95 border border-purple-400/30 rounded-2xl p-2.5 flex flex-col justify-between min-h-0 overflow-hidden">
          <div className="flex items-center justify-between mb-1 shrink-0">
            <span className="font-display font-black text-xs text-amber-300">
              Step 2: Round Each Price to Nearest $1
            </span>
            <span className="text-[10px] text-slate-300 font-bold">.50 rounds UP</span>
          </div>

          <div className="flex flex-col gap-1.5 flex-1 justify-center">
            {selectedItems.map((item) => {
              const val = userRounds[item.id] ?? 0;
              const isItemRoundedOk = val === item.rounded;
              return (
                <div
                  key={item.id}
                  className={`rounded-xl px-2.5 py-1.5 border flex items-center justify-between gap-2 ${
                    isItemRoundedOk
                      ? 'bg-emerald-950/50 border-emerald-400/60'
                      : 'bg-[#0b041c] border-white/15'
                  }`}
                >
                  <div className="min-w-0">
                    <p className="text-xs font-black text-white truncate">{item.name}</p>
                    <p className="text-[11px] font-mono text-cyan-300 font-bold">
                      ${item.exact.toFixed(2)} → <span className={isItemRoundedOk ? 'text-emerald-300' : 'text-amber-300'}>≈ ${val}</span>
                    </p>
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      onClick={() => adjustRound(item.id, -1)}
                      className="w-6 h-6 rounded-lg bg-white/10 hover:bg-white/20 text-white font-black text-sm flex items-center justify-center cursor-pointer"
                    >
                      −
                    </button>
                    <span className="w-8 text-center font-mono font-black text-xs text-amber-300">
                      ${val}
                    </span>
                    <button
                      onClick={() => adjustRound(item.id, 1)}
                      className="w-6 h-6 rounded-lg bg-white/10 hover:bg-white/20 text-white font-black text-sm flex items-center justify-center cursor-pointer"
                    >
                      +
                    </button>
                    <span className="text-xs ml-0.5">{isItemRoundedOk ? '✅' : '🎯'}</span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="bg-[#0b041c] border border-amber-400/40 rounded-xl px-3 py-1.5 flex items-center justify-between mt-1 shrink-0">
            <span className="text-[11px] font-bold text-slate-300">Your Estimated Total:</span>
            <span className={`font-mono font-black text-sm ${allRoundedCorrect ? 'text-emerald-300' : 'text-amber-300'}`}>
              ≈ ${userEstimate} {allRoundedCorrect ? '✓' : ''}
            </span>
          </div>
        </div>
      </div>

      {/* Bottom: Cashier Verification & Completion */}
      <div className="bg-[#120728]/95 border border-purple-400/30 rounded-2xl p-2.5 shrink-0 flex flex-col gap-1.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-display font-black text-xs sm:text-sm text-amber-300">
            Step 3: Cashier screen reads <strong className="font-mono text-white bg-white/10 px-2 py-0.5 rounded">${registerTotal.toFixed(2)}</strong> — compare with your ≈${userEstimate} estimate!
          </span>
          {!allRoundedCorrect && (
            <span className="text-[11px] font-bold text-rose-300">
              Finish rounding all 3 items first (expected ≈ ${expectedEstimate})
            </span>
          )}
        </div>

        <div className="grid grid-cols-2 gap-2">
          <button
            disabled={!allRoundedCorrect}
            onClick={() => handleAudit('ok')}
            className={`p-2 rounded-xl border text-left text-xs font-bold transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
              auditChoice === 'ok'
                ? !hasDoubleScanError
                  ? 'bg-emerald-950/90 border-emerald-400 text-emerald-200 ring-2 ring-emerald-400'
                  : 'bg-rose-950/90 border-rose-400 text-rose-200 ring-2 ring-rose-400'
                : 'bg-white/5 hover:bg-white/10 border-white/15 text-slate-200'
            }`}
          >
            <span className="font-black block">✓ Reasonable — Pay Receipt</span>
            <span className="text-[10px] text-slate-300">Register total is close to ≈ ${userEstimate}</span>
          </button>

          <button
            disabled={!allRoundedCorrect}
            onClick={() => handleAudit('error')}
            className={`p-2 rounded-xl border text-left text-xs font-bold transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
              auditChoice === 'error'
                ? hasDoubleScanError
                  ? 'bg-emerald-950/90 border-emerald-400 text-emerald-200 ring-2 ring-emerald-400'
                  : 'bg-rose-950/90 border-rose-400 text-rose-200 ring-2 ring-rose-400'
                : 'bg-white/5 hover:bg-white/10 border-white/15 text-slate-200'
            }`}
          >
            <span className="font-black block">🚨 Overcharged — Recheck Scan!</span>
            <span className="text-[10px] text-slate-300">Gap from ≈ ${userEstimate} is way too huge</span>
          </button>
        </div>

        {isCompleted && (
          <div className="flex items-center justify-between bg-emerald-950/90 border border-emerald-400/60 rounded-xl px-3 py-1.5 fade-in-up">
            <span className="text-xs font-black text-emerald-300">
              Station A Complete! Rounding caught the checkout error before paying!
            </span>
            <button
              onClick={onComplete}
              className="btn-gold font-display font-black text-xs py-1 px-4 rounded-full shadow-lg hover:scale-105 transition cursor-pointer"
            >
              Complete Station A ✓
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default MarketCartLab;
