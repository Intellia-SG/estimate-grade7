import React, { useEffect, useState } from 'react';
import useAppStore from '../store/useAppStore';
import { narrationScript } from '../data/narration';
import soundEngine from '../utils/audio';
import { Star, Check, Globe, RotateCcw } from 'lucide-react';

export const ReflectStage = () => {
  const { progress, setStage } = useAppStore();
  const [selectedTopic, setSelectedTopic] = useState(0);

  const topics = [
    {
      id: 1,
      title: 'Topic 1 🔑',
      question: 'Tell me four strategies you can use to estimate an answer!',
      answer: 'Rounding, front-end estimation, compatible numbers, and clustering. Every strategy turns a tricky number into a friendly one first!',
    },
    {
      id: 2,
      title: 'Topic 2',
      question: 'What is the golden rule for verifying an exact answer?',
      answer: 'Compare your exact answer to your estimate. If they are close, your answer is reasonable. If they are far apart, recheck your work!',
    },
    {
      id: 3,
      title: 'Topic 3',
      question: 'How do you estimate a sum using rounding?',
      answer: 'Round each number to the nearest ten or hundred, then add the friendly numbers together!',
    },
    {
      id: 4,
      title: 'Topic 4',
      question: 'What should you do if your exact answer is very different from your estimate?',
      answer: 'Go back and check your calculation for a mistake, because a big gap usually means an error was made.',
    },
    {
      id: 5,
      title: 'Topic 5',
      question: 'Where can you use estimation in real life?',
      answer: 'Shopping bills, restaurant tips, road trip distances, recipe scaling, and building material orders!',
    },
    {
      id: 6,
      title: 'Topic 6',
      question: 'Why is front-end estimation useful for very large numbers?',
      answer: 'It only uses the leading digit, so it gives a fast, friendly estimate before you calculate the exact answer!',
    },
  ];

  const currentTopic = topics[selectedTopic];

  useEffect(() => {
    soundEngine.playText(narrationScript.reflect_intro);
    return () => soundEngine.stop();
  }, []);

  const handleTopicClick = (index) => {
    setSelectedTopic(index);
    const qKey = `reflect_q${index + 1}`;
    const aKey = `reflect_a${index + 1}`;
    const qText = narrationScript[qKey];
    const aText = narrationScript[aKey];
    soundEngine.playText(qText);
    soundEngine.enqueue(aText);
  };

  // 10 Worlds Icon Map
  const worldIcons = ['🎯', '🔢', '✖️', '➗', '📏', '⚡', '💯', '🧩', '🧮', '🏆'];

  return (
    <div className="relative w-full h-full flex flex-col justify-between items-center p-3 md:p-5 cosmic-bg overflow-hidden select-none">
      
      {/* Centered Main Workspace Grid matching SS with Scaled Grade 3 Typography & Icons */}
      <div className="my-auto w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-5 md:gap-8 items-center">
        
        {/* Left Column: Your Performance & Badges & Mascot CTA */}
        <div className="flex flex-col items-center text-center space-y-3.5">
          
          {/* Header Title (Enlarged) */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-amber-400 font-display">
            Your Performance!
          </h1>

          {/* 3 Performance Stat Cards Row (Enlarged Icons & Numbers) */}
          <div className="grid grid-cols-3 gap-2.5 md:gap-3.5 w-full max-w-md">
            
            {/* Card 1: Total Stars */}
            <div className="bg-[#130E26]/90 border border-purple-800/60 p-3.5 rounded-2xl flex flex-col items-center justify-center text-center shadow-lg">
              <span className="text-3xl md:text-4xl">⭐</span>
              <span className="text-3xl md:text-4xl font-black text-amber-400 my-1">
                {progress.totalStars || 0}
              </span>
              <span className="text-xs md:text-sm font-black text-purple-300 uppercase tracking-wider">
                TOTAL STARS
              </span>
            </div>

            {/* Card 2: Correct Answers */}
            <div className="bg-[#130E26]/90 border border-purple-800/60 p-3.5 rounded-2xl flex flex-col items-center justify-center text-center shadow-lg">
              <div className="w-8 h-8 md:w-10 md:h-10 rounded-xl bg-emerald-500 text-slate-950 flex items-center justify-center">
                <Check className="w-6 h-6 stroke-[3.5]" />
              </div>
              <span className="text-3xl md:text-4xl font-black text-emerald-400 my-1">
                {Object.keys(progress.worldStars || {}).length * 8}
              </span>
              <span className="text-xs md:text-sm font-black text-purple-300 uppercase tracking-wider leading-tight">
                CORRECT ANSWERS
              </span>
            </div>

            {/* Card 3: Worlds Done */}
            <div className="bg-[#130E26]/90 border border-purple-800/60 p-3.5 rounded-2xl flex flex-col items-center justify-center text-center shadow-lg">
              <span className="text-3xl md:text-4xl">🌍</span>
              <span className="text-3xl md:text-4xl font-black text-cyan-400 my-1">
                {Object.keys(progress.worldStars || {}).length}/10
              </span>
              <span className="text-xs md:text-sm font-black text-purple-300 uppercase tracking-wider leading-tight">
                WORLDS DONE
              </span>
            </div>

          </div>

          {/* Badges Earned Section */}
          <div className="w-full max-w-md space-y-2 pt-1">
            <h3 className="text-lg md:text-xl font-black text-white">
              Badges Earned
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-[#1A1333] border border-purple-800/60 p-3.5 rounded-2xl flex flex-col items-center justify-center gap-1 shadow-md">
                <span className="text-3xl text-amber-400">⭐</span>
                <span className="text-sm md:text-base font-black text-purple-200">
                  Badge Unlocked
                </span>
              </div>
              <div className="bg-[#1A1333] border border-purple-800/60 p-3.5 rounded-2xl flex flex-col items-center justify-center gap-1 shadow-md">
                <span className="text-3xl text-amber-400">⭐</span>
                <span className="text-sm md:text-base font-black text-purple-200">
                  Badge Unlocked
                </span>
              </div>
            </div>
          </div>

          {/* Mascot Speech Bubble Row */}
          <div className="flex items-center gap-3 pt-2 max-w-md w-full">
            <button
              onClick={() => soundEngine.playText(narrationScript.reflect_intro)}
              className="w-12 h-12 rounded-full bg-blue-600 border border-blue-400 flex items-center justify-center text-white text-2xl shrink-0 shadow-lg cursor-pointer hover:scale-105 transition-transform"
              title="Listen reflection intro"
            >
              🤖
            </button>
            <div className="bg-white text-slate-900 font-extrabold text-sm md:text-base px-4 py-3 rounded-2xl shadow-md text-left flex items-center gap-1.5 flex-1">
              <span>Amazing work! Let's reflect a little!</span>
              <span>📋</span>
            </div>
          </div>

          {/* Begin New Journey CTA Button */}
          <div className="pt-2">
            <button
              onClick={() => setStage('home')}
              className="bg-amber-400 hover:bg-amber-300 text-slate-950 font-black px-10 py-3.5 rounded-full text-lg md:text-xl shadow-[0_0_25px_rgba(255,184,0,0.6)] cursor-pointer font-display transition-transform hover:scale-105"
            >
              Begin New Journey
            </button>
          </div>

        </div>

        {/* Right Column: World Progress Grid & Time to Reflect Card */}
        <div className="flex flex-col space-y-3.5">
          
          {/* World Progress Box (2x5 Grid) */}
          <div className="bg-[#130E26]/90 border border-purple-800/60 p-4 md:p-5 rounded-3xl space-y-2.5 shadow-xl">
            <h2 className="text-xl md:text-2xl font-black text-white text-center font-display">
              World Progress
            </h2>

            {/* 10 Worlds Grid (5 columns x 2 rows with enlarged icons & stars) */}
            <div className="grid grid-cols-5 gap-2 md:gap-3">
              {worldIcons.map((icon, idx) => {
                const worldId = idx + 1;
                const stars = progress.worldStars[worldId] || 0;
                const isUnlocked = progress.unlockedWorlds.includes(worldId);

                return (
                  <div
                    key={idx}
                    className={`p-3 rounded-2xl border flex flex-col items-center justify-center gap-1 transition-all ${
                      isUnlocked
                        ? 'bg-[#1A1333] border-purple-700/60 text-white'
                        : 'bg-[#140F2A]/60 border-purple-900/40 opacity-50'
                    }`}
                  >
                    <span className="text-2xl md:text-3xl">{icon}</span>
                    <div className="flex items-center gap-0.5">
                      {[1, 2, 3].map((starNum) => (
                        <Star
                          key={starNum}
                          className={`w-3.5 h-3.5 ${
                            starNum <= stars
                              ? 'fill-amber-400 text-amber-400'
                              : 'text-purple-900/60'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Time to Reflect! Card */}
          <div className="bg-[#130E26]/90 border border-purple-800/60 p-4 md:p-5 rounded-3xl space-y-3 shadow-xl">
            <h2 className="text-2xl md:text-3xl font-black text-amber-400 text-center font-display">
              Time to Reflect!
            </h2>

            {/* 6 Topic Pills */}
            <div className="flex flex-wrap items-center justify-center gap-2">
              {topics.map((t, idx) => {
                const isSelected = selectedTopic === idx;
                return (
                  <button
                    key={t.id}
                    onClick={() => handleTopicClick(idx)}
                    className={`px-5 py-2 rounded-full text-sm md:text-base font-black transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-amber-400 text-slate-950 shadow-glow-gold'
                        : 'bg-[#1A1333] text-purple-300 hover:text-white border border-purple-800/60'
                    }`}
                  >
                    {t.title}
                  </button>
                );
              })}
            </div>

            {/* Selected Question */}
            <h3 className="text-base md:text-lg lg:text-xl font-black text-white text-center leading-snug px-2">
              {currentTopic.question}
            </h3>

            {/* Answer Card */}
            <div className="bg-[#0F0B1E] border border-purple-800/60 p-4 md:p-5 rounded-2xl text-purple-100 text-sm md:text-base font-extrabold leading-relaxed shadow-inner">
              {currentTopic.answer}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};

export default ReflectStage;
