import React, { useState, useRef, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Plus, Minus, RotateCcw, CheckCircle2 } from 'lucide-react';
import soundEngine from '../utils/audio';

const SKIN_ITEMS = {
  default: [
    { label: 'Item A', exact: 47 },
    { label: 'Item B', exact: 83 },
    { label: 'Item C', exact: 129 },
  ],
  grocery: [
    { label: 'Bread 🍞', exact: 38 },
    { label: 'Milk 🥛', exact: 62 },
    { label: 'Veggies 🥦', exact: 91 },
    { label: 'Snacks 🍪', exact: 47 },
    { label: 'Juice 🧃', exact: 55 },
  ],
  trip: [
    { label: 'Leg 1 🚗', exact: 118 },
    { label: 'Leg 2 🚗', exact: 76 },
    { label: 'Leg 3 🚗', exact: 154 },
    { label: 'Leg 4 🚗', exact: 43 },
    { label: 'Leg 5 🚗', exact: 97 },
  ],
  party: [
    { label: 'Decor 🎈', exact: 65 },
    { label: 'Food 🍕', exact: 142 },
    { label: 'Games 🎮', exact: 58 },
    { label: 'Prizes 🏅', exact: 34 },
    { label: 'Music 🎵', exact: 89 },
  ],
  materials: [
    { label: 'Bricks 🧱', exact: 216 },
    { label: 'Paint 🎨', exact: 74 },
    { label: 'Wood 🪵', exact: 138 },
    { label: 'Nails 🔩', exact: 19 },
    { label: 'Tiles 🀫', exact: 167 },
  ],
};

function roundToTen(n) {
  return Math.round(n / 10) * 10;
}

export const RoundingRig = ({
  skin = 'default',
  initialItemCount = 3,
  editable = true,
  compact = false,
  largeCircle = false,
}) => {
  const items = SKIN_ITEMS[skin] || SKIN_ITEMS.default;
  const [count, setCount] = useState(Math.min(initialItemCount, items.length));
  const [guesses, setGuesses] = useState(() =>
    items.slice(0, count).map((it) => roundToTen(it.exact))
  );
  const trackRefs = useRef([]);
  const dragIndex = useRef(null);

  useEffect(() => {
    const c = Math.min(initialItemCount, items.length);
    setCount(c);
    setGuesses(items.slice(0, c).map((it) => roundToTen(it.exact)));
  }, [skin, initialItemCount]);

  const activeItems = items.slice(0, count);
  const exactSum = activeItems.reduce((a, it) => a + it.exact, 0);
  const estimateSum = guesses.slice(0, count).reduce((a, v) => a + v, 0);
  const diff = Math.abs(exactSum - estimateSum);
  const isGreatEstimate = diff <= Math.max(10, exactSum * 0.05);

  const triggerConfetti = () => {
    confetti({ particleCount: 40, spread: 60, origin: { y: 0.6 } });
  };

  const rangeFor = (exact) => {
    const lo = Math.max(0, roundToTen(exact) - 60);
    const hi = roundToTen(exact) + 60;
    return [lo, hi];
  };

  const updateFromPointer = (index, clientX) => {
    const track = trackRefs.current[index];
    if (!track) return;
    const rect = track.getBoundingClientRect();
    const [lo, hi] = rangeFor(activeItems[index].exact);
    let pct = (clientX - rect.left) / rect.width;
    pct = Math.max(0, Math.min(1, pct));
    let val = lo + pct * (hi - lo);
    val = roundToTen(val);
    soundEngine.playDragClick();
    setGuesses((prev) => {
      const next = [...prev];
      next[index] = val;
      return next;
    });
  };

  const handlePointerDown = (index, e) => {
    if (!editable) return;
    dragIndex.current = index;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    updateFromPointer(index, e.clientX);
  };

  const handlePointerMove = (e) => {
    if (dragIndex.current === null) return;
    updateFromPointer(dragIndex.current, e.clientX);
  };

  const handlePointerUp = () => {
    if (dragIndex.current !== null) {
      dragIndex.current = null;
      if (isGreatEstimate) triggerConfetti();
    }
  };

  const addItem = () => {
    if (count >= items.length) return;
    setCount((c) => c + 1);
    setGuesses((prev) => {
      const next = [...prev];
      next[count] = roundToTen(items[count].exact);
      return next;
    });
  };

  const removeItem = () => {
    if (count <= 2) return;
    setCount((c) => c - 1);
  };

  const resetRig = () => {
    setGuesses(items.slice(0, count).map((it) => roundToTen(it.exact)));
  };

  const cardSizeClass = largeCircle
    ? 'max-w-xl'
    : compact
    ? 'max-w-md'
    : 'max-w-lg';

  return (
    <div
      className="flex flex-col items-center justify-center w-full space-y-2 select-none"
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
    >
      {!compact && (
        <div className="flex items-center justify-between w-full max-w-xl px-2">
          {editable && (
            <div className="flex items-center gap-1 bg-[#161129] p-1 rounded-xl border border-[#3B2D6B]">
              <button onClick={removeItem} disabled={count <= 2} className="p-1 rounded-lg bg-purple-950/60 hover:bg-purple-900 text-purple-200 disabled:opacity-40">
                <Minus className="w-4 h-4" />
              </button>
              <span className="text-xs font-extrabold text-amber-400 px-1.5">{count} Items</span>
              <button onClick={addItem} disabled={count >= items.length} className="p-1 rounded-lg bg-purple-950/60 hover:bg-purple-900 text-purple-200 disabled:opacity-40">
                <Plus className="w-4 h-4" />
              </button>
            </div>
          )}

          <div className={`px-3 py-1 rounded-xl border flex items-center gap-1.5 font-black text-sm transition-all ${
            isGreatEstimate ? 'bg-emerald-950/80 border-emerald-500 text-emerald-400 shadow-glow-green' : 'bg-purple-950/80 border-purple-600 text-amber-400'
          }`}>
            {isGreatEstimate && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
            <span>Estimate: {estimateSum} (Exact: {exactSum})</span>
          </div>

          {editable && (
            <button onClick={resetRig} className="p-1 rounded-lg bg-purple-950/60 hover:bg-purple-900 border border-[#3B2D6B] text-slate-300" title="Reset">
              <RotateCcw className="w-4 h-4" />
            </button>
          )}
        </div>
      )}

      <div className={`w-full ${cardSizeClass} space-y-3 py-1`}>
        {activeItems.map((it, i) => {
          const [lo, hi] = rangeFor(it.exact);
          const val = guesses[i] ?? roundToTen(it.exact);
          const pctVal = ((val - lo) / (hi - lo)) * 100;
          const pctExact = ((it.exact - lo) / (hi - lo)) * 100;
          const colors = ['#06B6D4', '#F59E0B', '#EC4899', '#10B981', '#8B5CF6'];
          const color = colors[i % colors.length];

          return (
            <div key={i} className="bg-[#130E26]/90 border border-purple-800/60 rounded-2xl px-4 py-2.5">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs md:text-sm font-black text-slate-200">{it.label}</span>
                <span className="text-xs md:text-sm font-black" style={{ color }}>
                  exact {it.exact} → est. {val}
                </span>
              </div>
              <div
                ref={(el) => (trackRefs.current[i] = el)}
                className="relative h-8 rounded-full bg-[#0F0B1E] border border-purple-900/60 touch-none cursor-pointer"
                onPointerDown={(e) => handlePointerDown(i, e)}
              >
                {/* Exact marker (reference) */}
                <div
                  className="absolute top-0 bottom-0 w-0.5 bg-slate-500/70"
                  style={{ left: `${pctExact}%` }}
                  title={`Exact: ${it.exact}`}
                />
                {/* Tick marks every 10 */}
                {Array.from({ length: Math.round((hi - lo) / 10) + 1 }).map((_, t) => (
                  <div key={t} className="absolute top-1/2 -translate-y-1/2 w-px h-2.5 bg-purple-800/70" style={{ left: `${(t * 10 / (hi - lo)) * 100}%` }} />
                ))}
                {/* Draggable handle */}
                {editable && (
                  <div
                    className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-7 h-7 rounded-full shadow-glow-gold cursor-grab active:cursor-grabbing flex items-center justify-center border-2 border-[#161129]"
                    style={{ left: `${pctVal}%`, background: color }}
                  />
                )}
              </div>
            </div>
          );
        })}
      </div>

      {compact && (
        <div className="bg-[#161129] border-2 border-amber-400/80 px-5 py-1.5 rounded-full text-amber-400 font-black text-sm md:text-base shadow-glow-gold mt-1 z-10 shrink-0">
          Estimated Total: {estimateSum} {isGreatEstimate ? `✨ (Exact: ${exactSum})` : `(Exact: ${exactSum})`}
        </div>
      )}
    </div>
  );
};

export default RoundingRig;
