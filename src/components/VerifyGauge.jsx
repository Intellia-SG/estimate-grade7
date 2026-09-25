import React, { useState, useRef } from 'react';
import { RefreshCw, CheckCircle2 } from 'lucide-react';
import soundEngine from '../utils/audio';
import { narrationScript } from '../data/narration';

const presets = [
  { estimate: 900, exact: 908, title: 'Setup 1: Two Trip Legs Added' },
  { estimate: 240, exact: 610, title: 'Setup 2: Grocery Total Check' },
  { estimate: 500, exact: 340, title: 'Setup 3: Fundraiser Total Check' },
  { estimate: 1200, exact: 1185, title: 'Setup 4: Building Materials Check' },
];

function zoneFor(estimate, exact) {
  const ratio = exact / estimate;
  if (ratio < 0.8) return 'Too Low';
  if (ratio > 1.2) return 'Too High';
  return 'Reasonable';
}

export const VerifyGauge = () => {
  const [rotation, setRotation] = useState(0); // -90 (too low) .. 0 (reasonable) .. 90 (too high)
  const [presetIndex, setPresetIndex] = useState(0);
  const isDragging = useRef(false);
  const containerRef = useRef(null);

  const preset = presets[presetIndex];
  const actualZone = zoneFor(preset.estimate, preset.exact);

  const userZone = rotation < -25 ? 'Too Low' : rotation > 25 ? 'Too High' : 'Reasonable';
  const isMatch = userZone === actualZone;

  const nextPreset = () => {
    setPresetIndex((p) => (p + 1) % presets.length);
    setRotation(0);
  };

  const updateFromPointer = (clientX, clientY) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.bottom;
    const dx = clientX - cx;
    const dy = clientY - cy;
    let deg = Math.atan2(dx, -dy) * (180 / Math.PI);
    deg = Math.max(-90, Math.min(90, deg));
    deg = Math.round(deg / 5) * 5;
    soundEngine.playDragClick();
    setRotation(deg);
  };

  const handlePointerDown = (e) => {
    isDragging.current = true;
    containerRef.current?.setPointerCapture?.(e.pointerId);
    updateFromPointer(e.clientX, e.clientY);
  };
  const handlePointerMove = (e) => {
    if (!isDragging.current) return;
    updateFromPointer(e.clientX, e.clientY);
  };
  const handlePointerUp = (e) => {
    if (isDragging.current) {
      isDragging.current = false;
      if (isMatch) soundEngine.playText(narrationScript.correct_cheer);
    }
  };

  const cx = 200, cy = 200, r = 155;
  const needleRad = (rotation - 90) * (Math.PI / 180);
  const nx = cx + r * 0.9 * Math.cos(needleRad);
  const ny = cy + r * 0.9 * Math.sin(needleRad);

  return (
    <div className="flex flex-col items-center justify-between w-full h-full space-y-2 overflow-hidden select-none">
      <div className="flex flex-wrap items-center justify-between w-full px-2 gap-2 shrink-0">
        <div className="text-xs md:text-sm font-black text-purple-300">
          Estimate: <span className="text-cyan-300">≈{preset.estimate}</span> &nbsp;|&nbsp; Exact: <span className="text-amber-300">{preset.exact}</span>
        </div>
        <button
          onClick={nextPreset}
          className="bg-purple-950 border border-purple-700 text-amber-400 hover:text-white px-3.5 py-1.5 rounded-xl text-xs md:text-sm font-black flex items-center gap-1.5 cursor-pointer shadow-md"
        >
          <RefreshCw className="w-4 h-4" />
          <span>New Setup 🔄</span>
        </button>
      </div>

      <div
        ref={containerRef}
        className="relative w-64 h-40 md:w-76 md:h-48 flex items-end justify-center shrink-0 my-1 cursor-grab active:cursor-grabbing touch-none"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        <svg viewBox="0 0 400 220" className="w-full h-full pointer-events-none overflow-visible">
          <path d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx - r * 0.5} ${cy - r * 0.87}`} fill="none" stroke="#EF4444" strokeWidth="22" opacity="0.4" strokeLinecap="round" />
          <path d={`M ${cx - r * 0.5} ${cy - r * 0.87} A ${r} ${r} 0 0 1 ${cx + r * 0.5} ${cy - r * 0.87}`} fill="none" stroke="#10B981" strokeWidth="22" opacity="0.6" strokeLinecap="round" />
          <path d={`M ${cx + r * 0.5} ${cy - r * 0.87} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`} fill="none" stroke="#EF4444" strokeWidth="22" opacity="0.4" strokeLinecap="round" />
          <text x={cx - 120} y={cy - 10} fontSize="13" fontWeight="900" fill="#EF4444">TOO LOW</text>
          <text x={cx - 44} y={cy - 130} fontSize="13" fontWeight="900" fill="#10B981">REASONABLE</text>
          <text x={cx + 62} y={cy - 10} fontSize="13" fontWeight="900" fill="#EF4444">TOO HIGH</text>
          <line x1={cx} y1={cy} x2={nx} y2={ny} stroke="#FFB800" strokeWidth="7" strokeLinecap="round" />
          <circle cx={cx} cy={cy} r="13" fill="#F3F4F6" stroke="#8B5CF6" strokeWidth="4" />
        </svg>
      </div>

      <div className={`px-4 py-1.5 rounded-2xl border font-black text-sm md:text-base flex items-center gap-2 shrink-0 ${
        isMatch ? 'bg-emerald-950/80 border-emerald-500 text-emerald-300 shadow-glow-green' : 'bg-purple-950/80 border-purple-600 text-amber-300'
      }`}>
        {isMatch && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
        <span>Your call: {userZone} {isMatch ? '— Correct!' : ''}</span>
      </div>
    </div>
  );
};

export default VerifyGauge;
