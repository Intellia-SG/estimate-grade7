import React, { useState, useRef } from 'react';
import soundEngine from '../../utils/audio';
import { narrationScript } from '../../data/narration';

const AUDIT_CASES = [
  {
    id: 0,
    title: 'Hardware Tile Order',
    icon: '🧱',
    story: 'A builder orders 19 boxes of tiles at $21 per box. The invoice prints $3,990.',
    estimateOptions: [
      { label: '20 × $20 = $400', value: 400, correct: true },
      { label: '10 × $20 = $200', value: 200, correct: false },
      { label: '30 × $30 = $900', value: 900, correct: false },
    ],
    estimate: 400,
    exactShown: 3990,
    actualZone: 'Too High',
    diagnosis: 'Place-value error! 19 × $21 should be near $400 ($399), not $3,990.',
  },
  {
    id: 1,
    title: 'Road Trip Distance',
    icon: '🚗',
    story: 'Maya drives 396 km before lunch and 512 km after lunch. Her trip log says 908 km.',
    estimateOptions: [
      { label: '400 + 500 = 900 km', value: 900, correct: true },
      { label: '300 + 500 = 800 km', value: 800, correct: false },
      { label: '400 + 600 = 1,000 km', value: 1000, correct: false },
    ],
    estimate: 900,
    exactShown: 908,
    actualZone: 'Reasonable',
    diagnosis: 'Spot on! 908 km is within 1% of the 900 km estimate — completely reasonable.',
  },
  {
    id: 2,
    title: 'School Bake Sale',
    icon: '🧁',
    story: 'Students sold 48 boxes of cupcakes at $12 each. The cash box has only $192.',
    estimateOptions: [
      { label: '50 × $10 = $500', value: 500, correct: true },
      { label: '40 × $10 = $400', value: 400, correct: false },
      { label: '50 × $20 = $1,000', value: 1000, correct: false },
    ],
    estimate: 500,
    exactShown: 192,
    actualZone: 'Too Low',
    diagnosis: 'Cash is missing! 48 × $12 ≈ $500 ($576 exact), so $192 is way too low.',
  },
];

export function ReasonablenessLab({ onComplete, audioEnabled = true }) {
  const [caseIdx, setCaseIdx] = useState(0);
  const [pickedEst, setPickedEst] = useState(null);
  const [rotation, setRotation] = useState(-90); // Start on left so user must actively move needle
  const [hasMovedNeedle, setHasMovedNeedle] = useState(false);
  const [solvedCases, setSolvedCases] = useState({});
  const isDragging = useRef(false);
  const gaugeRef = useRef(null);

  const currentCase = AUDIT_CASES[caseIdx];
  const userZone = rotation < -25 ? 'Too Low' : rotation > 25 ? 'Too High' : 'Reasonable';
  const estCorrect = pickedEst === currentCase.estimate;
  const gaugeCorrect = hasMovedNeedle && userZone === currentCase.actualZone;
  const caseSolved = estCorrect && gaugeCorrect;
  const solvedCount = Object.keys({ ...solvedCases, ...(caseSolved ? { [currentCase.id]: true } : {}) }).length;

  const selectCase = (idx) => {
    soundEngine.playClickSound();
    if (caseSolved) {
      setSolvedCases((prev) => ({ ...prev, [currentCase.id]: true }));
    }
    setCaseIdx(idx);
    setPickedEst(null);
    setRotation(idx === 1 ? -75 : 0); // Never start on the answer!
    setHasMovedNeedle(false);
  };

  const updateFromPointer = (clientX, clientY) => {
    if (!gaugeRef.current) return;
    const rect = gaugeRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.bottom;
    const dx = clientX - cx;
    const dy = clientY - cy;
    let deg = Math.atan2(dx, -dy) * (180 / Math.PI);
    deg = Math.max(-90, Math.min(90, Math.round(deg / 5) * 5));
    soundEngine.playDragClick();
    setRotation(deg);
    setHasMovedNeedle(true);
  };

  const setZoneDirect = (deg) => {
    soundEngine.playClickSound();
    setRotation(deg);
    setHasMovedNeedle(true);
  };

  const handlePointerUp = () => {
    if (isDragging.current) {
      isDragging.current = false;
      if (estCorrect && userZone === currentCase.actualZone) {
        soundEngine.playCorrectChime();
        setSolvedCases((prev) => ({ ...prev, [currentCase.id]: true }));
      }
    }
  };

  const cx = 200;
  const cy = 200;
  const r = 148;
  const rad = (rotation - 90) * (Math.PI / 180);
  const nx = cx + r * 0.86 * Math.cos(rad);
  const ny = cy + r * 0.86 * Math.sin(rad);

  const handleCompleteStation = () => {
    soundEngine.playCorrectChime();
    if (audioEnabled) {
      soundEngine.playText(narrationScript.sim_b_complete);
    }
    if (onComplete) onComplete();
  };

  return (
    <div className="w-full h-full flex flex-col justify-between gap-2 text-white select-none overflow-hidden">
      {/* Case Switcher Tabs */}
      <div className="grid grid-cols-3 gap-2 shrink-0">
        {AUDIT_CASES.map((c, idx) => {
          const isActive = idx === caseIdx;
          const isDone = solvedCases[c.id] || (isActive && caseSolved);
          return (
            <button
              key={c.id}
              onClick={() => selectCase(idx)}
              className={`p-2 rounded-xl border text-left transition cursor-pointer flex items-center justify-between ${
                isActive
                  ? 'bg-cyan-500/20 border-cyan-400 text-white shadow'
                  : 'bg-[#120728]/90 border-white/15 text-slate-300 hover:border-cyan-400/50'
              }`}
            >
              <div className="flex items-center gap-1.5 min-w-0">
                <span className="text-base">{c.icon}</span>
                <span className="text-xs font-black truncate">{c.title}</span>
              </div>
              <span className="text-xs shrink-0 ml-1">{isDone ? '✅' : '🔍'}</span>
            </button>
          );
        })}
      </div>

      {/* Case Scenario Banner */}
      <div className="bg-[#120728]/95 border border-purple-400/30 rounded-2xl p-2.5 shrink-0 flex flex-col sm:flex-row items-center justify-between gap-2">
        <p className="text-xs sm:text-sm font-bold text-slate-100 leading-snug">
          <span className="text-amber-300 font-black">Audit Case {caseIdx + 1}:</span> {currentCase.story}
        </p>
        <div className="bg-[#0b041c] border border-amber-400/40 rounded-xl px-3 py-1 shrink-0 font-mono text-xs font-black text-amber-300">
          Reported: {currentCase.exactShown.toLocaleString()}
        </div>
      </div>

      {/* Interactive Workbench: Step 1 Estimate + Step 2 Gauge */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5 flex-1 min-h-0 overflow-hidden">
        {/* Left: Step 1 Estimate Selector (5 cols) */}
        <div className="md:col-span-5 bg-[#120728]/95 border border-purple-400/30 rounded-2xl p-2.5 flex flex-col justify-between">
          <span className="font-display font-black text-xs text-amber-300 uppercase">
            Step 1: Choose Friendly Estimate
          </span>
          <div className="flex flex-col gap-1.5 my-auto">
            {currentCase.estimateOptions.map((opt) => {
              const isSelected = pickedEst === opt.value;
              return (
                <button
                  key={opt.value}
                  onClick={() => {
                    soundEngine.playClickSound();
                    setPickedEst(opt.value);
                  }}
                  className={`py-2 px-3 rounded-xl border text-left text-xs font-black font-mono transition cursor-pointer ${
                    isSelected
                      ? opt.correct
                        ? 'bg-emerald-950/80 border-emerald-400 text-emerald-200 ring-2 ring-emerald-400'
                        : 'bg-rose-950/80 border-rose-400 text-rose-200 ring-2 ring-rose-400'
                      : 'bg-white/5 hover:bg-white/10 border-white/15 text-slate-200'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
          <p className="text-[11px] text-slate-300 font-bold">
            {estCorrect ? '✓ Good estimate! Now set the gauge.' : 'Pick the rounded estimate first.'}
          </p>
        </div>

        {/* Right: Step 2 Interactive Reasonableness Gauge (7 cols) */}
        <div className="md:col-span-7 bg-[#120728]/95 border border-purple-400/30 rounded-2xl p-2.5 flex flex-col items-center justify-between">
          <div className="w-full flex items-center justify-between">
            <span className="font-display font-black text-xs text-cyan-300 uppercase">
              Step 2: Drag Needle to Judge Exact Answer
            </span>
            <span className="text-[11px] font-mono font-bold text-slate-300">
              {hasMovedNeedle ? userZone : 'Drag or tap zone'}
            </span>
          </div>

          <div
            ref={gaugeRef}
            className="relative w-56 h-32 sm:w-64 sm:h-36 flex items-end justify-center cursor-grab active:cursor-grabbing touch-none"
            onPointerDown={(e) => {
              isDragging.current = true;
              gaugeRef.current?.setPointerCapture?.(e.pointerId);
              updateFromPointer(e.clientX, e.clientY);
            }}
            onPointerMove={(e) => {
              if (isDragging.current) updateFromPointer(e.clientX, e.clientY);
            }}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
          >
            <svg viewBox="0 0 400 220" className="w-full h-full pointer-events-none overflow-visible">
              <path d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx - r * 0.5} ${cy - r * 0.87}`} fill="none" stroke="#EF4444" strokeWidth="22" opacity="0.45" strokeLinecap="round" />
              <path d={`M ${cx - r * 0.5} ${cy - r * 0.87} A ${r} ${r} 0 0 1 ${cx + r * 0.5} ${cy - r * 0.87}`} fill="none" stroke="#10B981" strokeWidth="22" opacity="0.65" strokeLinecap="round" />
              <path d={`M ${cx + r * 0.5} ${cy - r * 0.87} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`} fill="none" stroke="#EF4444" strokeWidth="22" opacity="0.45" strokeLinecap="round" />
              <text x={cx - 125} y={cy - 12} fontSize="13" fontWeight="900" fill="#FCA5A5">TOO LOW</text>
              <text x={cx - 46} y={cy - 122} fontSize="13" fontWeight="900" fill="#6EE7B7">REASONABLE</text>
              <text x={cx + 58} y={cy - 12} fontSize="13" fontWeight="900" fill="#FCA5A5">TOO HIGH</text>
              <line x1={cx} y1={cy} x2={nx} y2={ny} stroke="#FACC15" strokeWidth="7" strokeLinecap="round" />
              <circle cx={cx} cy={cy} r="12" fill="#F3F4F6" stroke="#8B5CF6" strokeWidth="4" />
            </svg>
          </div>

          <div className="flex items-center gap-2">
            <button onClick={() => setZoneDirect(-60)} className="px-2.5 py-1 rounded-lg bg-rose-950/60 border border-rose-400/40 text-[11px] font-black text-rose-200 cursor-pointer hover:bg-rose-900/60">
              Too Low
            </button>
            <button onClick={() => setZoneDirect(0)} className="px-2.5 py-1 rounded-lg bg-emerald-950/60 border border-emerald-400/40 text-[11px] font-black text-emerald-200 cursor-pointer hover:bg-emerald-900/60">
              Reasonable
            </button>
            <button onClick={() => setZoneDirect(60)} className="px-2.5 py-1 rounded-lg bg-rose-950/60 border border-rose-400/40 text-[11px] font-black text-rose-200 cursor-pointer hover:bg-rose-900/60">
              Too High
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Audit Feedback & Complete Button */}
      <div className="bg-[#120728]/95 border border-purple-400/30 rounded-2xl px-3 py-2 shrink-0 flex items-center justify-between gap-2">
        <div className="text-xs font-bold">
          {caseSolved ? (
            <span className="text-emerald-300 font-black">✓ {currentCase.diagnosis}</span>
          ) : (
            <span className="text-slate-300">
              Solved {solvedCount}/3 audit cases — verify at least 2 cases to complete Station B!
            </span>
          )}
        </div>

        {solvedCount >= 2 ? (
          <button
            onClick={handleCompleteStation}
            className="btn-gold font-display font-black text-xs py-1.5 px-5 rounded-full shadow-lg hover:scale-105 transition cursor-pointer shrink-0"
          >
            Complete Station B ✓
          </button>
        ) : (
          caseSolved && (
            <button
              onClick={() => selectCase((caseIdx + 1) % AUDIT_CASES.length)}
              className="px-4 py-1.5 rounded-full bg-cyan-500 text-slate-950 font-black text-xs cursor-pointer hover:scale-105 transition shrink-0"
            >
              Next Audit Case →
            </button>
          )
        )}
      </div>
    </div>
  );
}

export default ReasonablenessLab;
