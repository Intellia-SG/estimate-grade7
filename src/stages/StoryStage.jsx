import React, { useEffect, useState } from 'react';
import useAppStore from '../store/useAppStore';
import { FloatingSymbols } from '../components/FloatingSymbols';
import { storySlides } from '../data/storySlides';
import { narrationScript } from '../data/narration';
import soundEngine from '../utils/audio';

export const StoryStage = () => {
  const { storySlideIndex, setStorySlideIndex, setStage, audioEnabled } = useAppStore();
  const [imageError, setImageError] = useState(false);

  const slide = storySlides[storySlideIndex] || storySlides[0];

  useEffect(() => {
    if (audioEnabled) {
      const audioKey = `story_slide_${storySlideIndex + 1}`;
      const textToPlay = narrationScript[audioKey] || `${slide.title}. ${slide.narrative} ${slide.keyPoint}`;
      soundEngine.playText(textToPlay);
    }
    return () => soundEngine.stop();
  }, [storySlideIndex, audioEnabled, slide]);

  const handleReplay = () => {
    soundEngine.playClickSound();
    const audioKey = `story_slide_${storySlideIndex + 1}`;
    const textToPlay = narrationScript[audioKey] || `${slide.title}. ${slide.narrative} ${slide.keyPoint}`;
    soundEngine.playText(textToPlay);
  };

  const goNext = () => {
    soundEngine.playClickSound();
    if (storySlideIndex < storySlides.length - 1) {
      setImageError(false);
      setStorySlideIndex(storySlideIndex + 1);
    } else {
      setStage('simulate');
    }
  };

  const goPrev = () => {
    soundEngine.playClickSound();
    if (storySlideIndex > 0) {
      setImageError(false);
      setStorySlideIndex(storySlideIndex - 1);
    }
  };

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-2 sm:p-4 relative overflow-hidden select-none z-10">
      <FloatingSymbols />

      {/* Main Story Glass Card (Matches ref_zip StoryPhase layout, strictly scroll-free) */}
      <div className="w-full max-w-5xl max-h-[calc(100dvh-var(--header-h,56px)-18px)] h-full bg-[#160b36]/95 border-2 border-purple-400/40 rounded-3xl p-4 sm:p-6 shadow-2xl backdrop-blur-md flex flex-col justify-between fade-in-up z-20 my-auto overflow-hidden">
        {/* Top Header Row: Section Counter & 3 Slide Pills */}
        <div className="w-full flex items-center justify-between border-b border-white/15 pb-2.5 shrink-0">
          <div className="flex items-center gap-2.5">
            <span className="text-amber-400 text-sm sm:text-base font-black uppercase tracking-wider">
              {slide.badge}
            </span>
            <span className="text-white/30">•</span>
            <span className="text-purple-300 text-sm sm:text-base font-extrabold">
              Grade 7 Estimation Studio
            </span>
          </div>

          <div className="flex items-center gap-2">
            {storySlides.map((s, i) => (
              <button
                key={s.id}
                onClick={() => {
                  soundEngine.playClickSound();
                  setImageError(false);
                  setStorySlideIndex(i);
                }}
                className={`h-2.5 rounded-full transition-all cursor-pointer ${
                  i === storySlideIndex
                    ? 'bg-amber-400 w-8 shadow-[0_0_10px_rgba(250,204,21,0.7)]'
                    : 'bg-white/20 hover:bg-white/40 w-3'
                }`}
                title={`Section ${s.section}: Slide ${i + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Middle Two-Column Body Content */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6 items-stretch flex-1 min-h-0 py-2.5 overflow-hidden">
          {/* Left Column: High-Quality Illustration + Character Dialogue Bubble */}
          <div className="md:col-span-5 flex flex-col h-full justify-between gap-3 overflow-hidden">
            <div className="relative rounded-2xl overflow-hidden shadow-xl border-2 border-white/20 flex-1 w-full bg-black/40 flex items-center justify-center min-h-[160px]">
              {!imageError ? (
                <img
                  key={slide.image}
                  src={slide.image}
                  alt={slide.title}
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover rounded-2xl hover:scale-105 transition-transform duration-700 ease-out"
                />
              ) : (
                <div
                  style={{ backgroundColor: slide.imageBg || '#1e0e45' }}
                  className="w-full h-full flex flex-col items-center justify-center p-4 text-center select-none"
                >
                  <span className="text-5xl sm:text-6xl mb-2">{slide.imageEmoji}</span>
                  <span className="font-display font-black text-lg sm:text-xl text-amber-300">
                    {slide.title}
                  </span>
                </div>
              )}
            </div>

            {/* Character Dialogue Bubble */}
            <button
              onClick={handleReplay}
              title="Click to replay Alice narration"
              className="w-full bg-[#1e0e45]/95 hover:bg-[#271357] border-2 border-amber-400/50 rounded-2xl px-3.5 py-2.5 flex items-center gap-3 backdrop-blur-md shadow-lg shrink-0 text-left cursor-pointer transition"
            >
              <span className="text-2xl sm:text-3xl shrink-0">{slide.characterEmoji}</span>
              <div className="flex-1 min-w-0">
                <span className="text-xs font-mono font-black text-amber-400 block tracking-wider uppercase mb-0.5">
                  {slide.character} 🔊:
                </span>
                <span className="text-sm sm:text-base font-extrabold text-amber-100 leading-snug block">
                  "{slide.bubble}"
                </span>
              </div>
            </button>
          </div>

          {/* Right Column: Narrative Typography & Pull-Quote Sparkle Pill */}
          <div className="md:col-span-7 flex flex-col justify-between h-full gap-3 overflow-hidden">
            <div className="flex-1 flex flex-col justify-center overflow-y-auto pr-1">
              <h2 className="font-display font-black text-2xl sm:text-3xl md:text-4xl text-amber-300 leading-tight mb-3 drop-shadow-[0_2px_12px_rgba(250,204,21,0.3)]">
                {slide.title}
              </h2>

              <p className="text-slate-100 text-sm sm:text-base md:text-lg leading-relaxed sm:leading-loose font-bold tracking-normal">
                {slide.narrative}
              </p>
            </div>

            {/* Pull-Quote Sparkle Pill */}
            <div className="w-full bg-[#200f48]/90 border-2 border-amber-400/60 rounded-2xl px-4 py-3 text-center text-amber-300 font-display font-black text-sm sm:text-base md:text-lg flex items-center justify-center gap-2.5 shadow-xl shrink-0">
              <span className="text-lg">✨</span>
              <span className="leading-snug">{slide.keyPoint}</span>
              <span className="text-lg">✨</span>
            </div>
          </div>
        </div>

        {/* Bottom Navigation Buttons Row */}
        <div className="w-full flex items-center justify-between pt-2.5 border-t border-white/15 shrink-0">
          <button
            onClick={goPrev}
            disabled={storySlideIndex === 0}
            className="btn-secondary text-sm sm:text-base font-extrabold px-6 py-2.5 rounded-full cursor-pointer transition disabled:opacity-30 disabled:cursor-not-allowed shadow-md"
          >
            ← Back
          </button>

          <span className="text-xs sm:text-sm font-extrabold text-slate-300 hidden sm:inline">
            {slide.character}: <strong className="text-white">{slide.title}</strong>
          </span>

          <button
            onClick={goNext}
            className="btn-gold font-display font-black text-sm sm:text-base px-7 py-2.5 rounded-full shadow-[0_0_20px_rgba(250,204,21,0.6)] hover:scale-105 transition cursor-pointer flex items-center gap-2"
          >
            <span>
              {storySlideIndex === storySlides.length - 1 ? 'Enter Simulation Lab 🧪' : 'Next Slide'}
            </span>
            <span>→</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default StoryStage;
