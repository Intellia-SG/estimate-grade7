import React, { useEffect, useState } from 'react';
import useAppStore from '../store/useAppStore';
import RoundingRig from '../components/RoundingRig';
import VerifyGauge from '../components/VerifyGauge';
import { narrationScript } from '../data/narration';
import soundEngine from '../utils/audio';
import { ArrowRight, ArrowLeft, ShoppingCart, Car, PartyPopper, HardHat, Dices, CheckCircle } from 'lucide-react';

export const SimulateStage = () => {
  const { simulateStation, setSimulateStation, setStage } = useAppStore();
  const [stationDSkin, setStationDSkin] = useState('grocery');
  const [stationDItems, setStationDItems] = useState(3);

  // Section C Estimation Detective Puzzles with Randomized/Varied Option Placements
  const [detectivePuzzleIndex, setDetectivePuzzleIndex] = useState(0);
  const detectivePuzzles = [
    { target: 400, knownA: 90, knownB: 120, answer: 190, options: [170, 190, 210, 150] },
    { target: 600, knownA: 150, knownB: 210, answer: 240, options: [220, 260, 240, 200] },
    { target: 350, knownA: 70, knownB: 110, answer: 170, options: [150, 170, 190, 160] },
    { target: 500, knownA: 130, knownB: 160, answer: 210, options: [190, 210, 230, 200] },
    { target: 750, knownA: 220, knownB: 180, answer: 350, options: [330, 350, 370, 340] },
  ];

  const currentDetective = detectivePuzzles[detectivePuzzleIndex];
  const [detectiveUserAnswer, setDetectiveUserAnswer] = useState('');
  const [detectiveSuccess, setDetectiveSuccess] = useState(false);

  useEffect(() => {
    const wrongOpt = currentDetective.options.find(opt => opt !== currentDetective.answer);
    if (wrongOpt) {
      setDetectiveUserAnswer(wrongOpt.toString());
      setDetectiveSuccess(false);
    }
  }, [detectivePuzzleIndex]);

  const stationNarrationMap = {
    A: narrationScript.station_a_intro,
    B: narrationScript.station_b_intro,
    C: narrationScript.station_c_intro,
    D: narrationScript.station_d_intro,
  };

  useEffect(() => {
    soundEngine.playText(stationNarrationMap[simulateStation]);
    return () => soundEngine.stop();
  }, [simulateStation]);

  const handleMascotSpeak = () => {
    soundEngine.playText(stationNarrationMap[simulateStation]);
  };

  const handleDetectiveQuickChoice = (val) => {
    setDetectiveUserAnswer(val.toString());
    if (val === currentDetective.answer) {
      setDetectiveSuccess(true);
      soundEngine.playText(narrationScript.correct_cheer);
    } else {
      setDetectiveSuccess(false);
      soundEngine.playText(narrationScript.incorrect_try_again);
    }
  };

  const nextDetectivePuzzle = () => {
    setDetectivePuzzleIndex((prev) => (prev + 1) % detectivePuzzles.length);
  };

  const stations = [
    { id: 'A', name: 'Rounding Lab', badge: 'A' },
    { id: 'B', name: 'Reasonableness Gauge', badge: 'B' },
    { id: 'C', name: 'Estimation Detective', badge: 'C' },
    { id: 'D', name: 'Real-World Estimation Lab', badge: 'D' },
  ];

  const stationIndex = stations.findIndex(s => s.id === simulateStation);

  const handleNextStation = () => {
    if (stationIndex < stations.length - 1) {
      setSimulateStation(stations[stationIndex + 1].id);
    } else {
      setStage('practice');
    }
  };

  const handlePrevStation = () => {
    if (stationIndex > 0) {
      setSimulateStation(stations[stationIndex - 1].id);
    } else {
      setStage('story');
    }
  };

  return (
    <div className="relative w-full h-full flex flex-col justify-between items-center p-2.5 md:p-4 cosmic-bg overflow-hidden select-none">
      {/* Decorative Rotated Watermark Numbers in Background */}
      <div className="absolute top-8 left-8 text-7xl font-black text-purple-900/10 rotate-[-12deg] pointer-events-none font-display">
        ≈50
      </div>
      <div className="absolute top-6 right-12 text-7xl font-black text-purple-900/10 rotate-[15deg] pointer-events-none font-display">
        ✓
      </div>
      <div className="absolute bottom-10 right-10 text-7xl font-black text-purple-900/10 rotate-[-15deg] pointer-events-none font-display">
        ≈900
      </div>

      {/* 1. Main Header Title & Subtitle */}
      <div className="flex flex-col items-center text-center space-y-0.5 pt-0.5 shrink-0">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-black text-amber-400 font-display flex items-center gap-2">
          <span>✏️</span>
          <span>Simulate</span>
        </h1>
        <p className="text-sm md:text-base font-extrabold text-purple-200">
          Explore and discover — no wrong answers!
        </p>
      </div>

      {/* 2. Transparent 4 Lab Station Switcher Tab Bar */}
      <div className="flex items-center justify-center gap-3 md:gap-4 bg-transparent p-1.5 md:p-2 max-w-4xl w-full shrink-0 my-1">
        {stations.map((st) => {
          const isActive = simulateStation === st.id;
          return (
            <button
              key={st.id}
              onClick={() => setSimulateStation(st.id)}
              className={`flex-1 py-2 px-3 md:px-4 rounded-xl font-black text-xs md:text-sm lg:text-base transition-all flex items-center justify-center gap-2 cursor-pointer ${
                isActive
                  ? 'bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 text-slate-950 shadow-[0_0_20px_rgba(255,184,0,0.6)] scale-105'
                  : 'bg-purple-950/20 text-purple-200 hover:text-white hover:bg-purple-900/30'
              }`}
            >
              <span className={`w-5 h-5 md:w-6 md:h-6 rounded-full text-xs md:text-sm font-black flex items-center justify-center ${isActive ? 'bg-slate-950 text-amber-400' : 'bg-purple-900 text-amber-300'}`}>
                {st.badge}
              </span>
              <span className="truncate">{st.name}</span>
            </button>
          );
        })}
      </div>

      {/* 3. Main Active Station Content Workspace */}
      <div className="w-full max-w-3xl flex-1 flex flex-col items-center justify-center my-auto overflow-hidden px-2">

        {/* Station A: Rounding Lab */}
        {simulateStation === 'A' && (
          <div className="w-full flex flex-col items-center justify-center space-y-1.5 my-auto">
            <div className="text-center space-y-0.5">
              <h3 className="text-xl md:text-2xl lg:text-3xl font-black text-amber-400 flex items-center justify-center gap-2">
                <span>🔬</span>
                <span>Rounding Lab</span>
              </h3>
              <p className="text-sm md:text-base font-extrabold text-slate-200 max-w-xl">
                Drag each price tile along the number line — watch your estimated total build live!
              </p>
            </div>

            <div className="w-full flex items-center justify-center my-1">
              <RoundingRig skin="default" initialItemCount={3} editable={true} compact={true} largeCircle={true} />
            </div>
          </div>
        )}

        {/* Station B: Reasonableness Gauge */}
        {simulateStation === 'B' && (
          <div className="w-full flex flex-col items-center justify-center space-y-1.5 my-auto">
            <div className="text-center space-y-0.5">
              <h3 className="text-xl md:text-2xl lg:text-3xl font-black text-amber-400 flex items-center justify-center gap-2">
                <span>📏</span>
                <span>Reasonableness Gauge</span>
              </h3>
              <p className="text-sm md:text-base font-extrabold text-slate-200 max-w-xl">
                Drag the needle to judge if the exact answer is Too Low, Reasonable, or Too High!
              </p>
            </div>

            <div className="w-full flex items-center justify-center my-1">
              <VerifyGauge />
            </div>
          </div>
        )}

        {/* Station C: Estimation Detective */}
        {simulateStation === 'C' && (
          <div className="w-full flex flex-col items-center justify-center space-y-1.5 my-auto">
            <div className="text-center space-y-0.5">
              <h3 className="text-2xl md:text-3xl font-black text-amber-400 flex items-center justify-center gap-2 font-display">
                <span>🕵️</span>
                <span>Estimation Detective</span>
              </h3>
              <p className="text-xs md:text-sm font-extrabold text-slate-200 max-w-xl">
                Use the rounding + subtraction rule to find the missing budget category!
              </p>
            </div>

            <div className="w-full max-w-md bg-transparent p-1.5 md:p-2 flex flex-col items-center space-y-2">

              <div className="w-full flex items-center justify-between">
                <span className="text-xs md:text-sm font-black text-cyan-300">
                  Mystery #{detectivePuzzleIndex + 1}
                </span>
                <button
                  onClick={nextDetectivePuzzle}
                  className="bg-amber-400 hover:bg-amber-300 text-slate-950 px-3.5 py-1 rounded-xl text-xs font-black flex items-center gap-1 cursor-pointer shadow-glow-gold transition-transform hover:scale-105"
                >
                  <Dices className="w-4 h-4" />
                  <span>New Mystery 🎲</span>
                </button>
              </div>

              {/* Budget Diagram */}
              <div className="w-56 md:w-64 relative flex items-center justify-center">
                <svg viewBox="0 0 400 260" className="w-full h-full">
                  <rect x="30" y="30" width="340" height="46" rx="12" fill="#161129" stroke="#8B5CF6" strokeWidth="3" />
                  <text x="200" y="59" textAnchor="middle" fill="#F3F4F6" fontSize="20" fontWeight="900">Total Budget ≈ ${currentDetective.target}</text>

                  <rect x="30" y="110" width="105" height="70" rx="12" fill="#161129" stroke="#06B6D4" strokeWidth="3" />
                  <text x="82" y="152" textAnchor="middle" fill="#06B6D4" fontSize="20" fontWeight="900">${currentDetective.knownA}</text>

                  <rect x="147" y="110" width="105" height="70" rx="12" fill="#161129" stroke="#F59E0B" strokeWidth="3" />
                  <text x="199" y="152" textAnchor="middle" fill="#F59E0B" fontSize="20" fontWeight="900">${currentDetective.knownB}</text>

                  <rect x="264" y="110" width="105" height="70" rx="12" fill="#161129" stroke="#EC4899" strokeWidth="3.5" />
                  <text x="317" y="152" textAnchor="middle" fill="#EC4899" fontSize="26" fontWeight="900">?</text>

                  <text x="200" y="215" textAnchor="middle" fill="#A78BFA" fontSize="14" fontWeight="900">Category A + Category B + Category ? = Total</text>
                </svg>
              </div>

              <div className="bg-[#161129] border border-purple-700/60 px-4 py-1 rounded-2xl w-full text-center shadow-md">
                <p className="text-xs md:text-sm font-black text-emerald-400">
                  Missing Category ? = ${currentDetective.target} − (${currentDetective.knownA} + ${currentDetective.knownB})
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2 w-full pt-0.5">
                {currentDetective.options.map((choiceVal) => (
                  <button
                    key={choiceVal}
                    onClick={() => handleDetectiveQuickChoice(choiceVal)}
                    className={`px-5 py-2 rounded-2xl text-base md:text-lg font-black transition-all cursor-pointer ${
                      parseInt(detectiveUserAnswer, 10) === choiceVal
                        ? 'bg-amber-400 text-slate-950 shadow-glow-gold scale-105'
                        : 'bg-[#1A1333] text-purple-200 hover:text-white border border-purple-700/60'
                    }`}
                  >
                    ${choiceVal}
                  </button>
                ))}
              </div>

              {detectiveSuccess && (
                <div className="bg-emerald-950 border-2 border-emerald-500 text-emerald-300 px-4 py-1.5 rounded-2xl text-xs md:text-sm font-black shadow-glow-green animate-bounce flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-400" />
                  <span>Correct! Missing Category = ${currentDetective.answer}!</span>
                </div>
              )}

            </div>
          </div>
        )}

        {/* Station D: Real-World Estimation Lab */}
        {simulateStation === 'D' && (
          <div className="w-full flex flex-col items-center justify-center space-y-2.5 my-auto">
            <div className="text-center space-y-0.5">
              <h3 className="text-2xl md:text-3xl lg:text-4xl font-black text-amber-400 flex items-center justify-center gap-2 font-display">
                <span>🌍</span>
                <span>Real-World Estimation Lab</span>
              </h3>
              <p className="text-base md:text-lg font-extrabold text-slate-200 max-w-xl">
                Try grocery runs, road trips, party budgets & building projects!
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2">
              {[
                { id: 'grocery', name: 'Grocery Run 🛒', icon: ShoppingCart },
                { id: 'trip', name: 'Road Trip ⛽', icon: Car },
                { id: 'party', name: 'Party Budget 🎉', icon: PartyPopper },
                { id: 'materials', name: 'Building Project 🧱', icon: HardHat },
              ].map((skinItem) => {
                const isSelected = stationDSkin === skinItem.id;
                return (
                  <button
                    key={skinItem.id}
                    onClick={() => setStationDSkin(skinItem.id)}
                    className={`px-4 py-2 rounded-2xl font-black text-sm md:text-base flex items-center gap-1.5 transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-amber-400 text-slate-950 shadow-glow-gold scale-105'
                        : 'bg-[#130E26]/90 text-purple-200 hover:text-white border border-purple-800/60'
                    }`}
                  >
                    <span>{skinItem.name}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-3 bg-[#130E26]/90 border border-purple-800/60 px-5 py-2 rounded-2xl text-sm md:text-base font-black text-purple-200 shadow-md">
              <span>Change Items:</span>
              {[2, 3, 4, 5].map((cnt) => (
                <button
                  key={cnt}
                  onClick={() => setStationDItems(cnt)}
                  className={`w-9 h-9 rounded-xl font-black text-sm md:text-base transition-all cursor-pointer ${
                    stationDItems === cnt
                      ? 'bg-amber-400 text-slate-950 font-black scale-110 shadow-glow-gold'
                      : 'bg-[#1A1333] text-purple-300 hover:text-white border border-purple-700/60'
                  }`}
                >
                  {cnt}
                </button>
              ))}
            </div>

            <div className="w-full flex items-center justify-center my-1">
              <RoundingRig skin={stationDSkin} initialItemCount={stationDItems} editable={true} compact={true} largeCircle={true} />
            </div>
          </div>
        )}

      </div>

      {/* 4. Mascot Speech Bubble Footer */}
      <div className="flex items-center gap-3 max-w-xl w-full justify-center shrink-0 my-0.5">
        <button
          onClick={handleMascotSpeak}
          className="w-9 h-9 rounded-full bg-[#130E26] border-2 border-amber-400 flex items-center justify-center text-lg shadow-[0_0_12px_rgba(255,184,0,0.5)] shrink-0 hover:scale-105 transition-transform"
          title="Listen narration"
        >
          🤖
        </button>
        <div className="bg-white text-slate-900 rounded-full px-4 py-1.5 shadow-xl border border-slate-100 font-extrabold text-xs md:text-sm text-center flex-1">
          A gap of more than about 20% from your estimate usually means it's time to recheck!
        </div>
      </div>

      {/* 5. Bottom Station Navigation Buttons */}
      <div className="w-full max-w-xl flex items-center justify-between gap-4 pb-0.5 shrink-0">
        <button
          onClick={handlePrevStation}
          className="bg-[#130E26] hover:bg-[#1A1333] border border-purple-800/80 text-purple-200 hover:text-white px-7 py-2 rounded-full font-black text-xs md:text-sm cursor-pointer flex items-center gap-2 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Previous Station</span>
        </button>

        <button
          onClick={handleNextStation}
          className="bg-amber-400 hover:bg-amber-300 text-slate-950 px-7 py-2 rounded-full font-black text-xs md:text-sm cursor-pointer flex items-center gap-2 shadow-glow-gold transition-transform hover:scale-105"
        >
          <span>Next Station</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
};

export default SimulateStage;
