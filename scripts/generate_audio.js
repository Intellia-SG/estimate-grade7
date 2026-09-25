import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// SECURITY NOTE: This script runs locally with Node (never in the browser bundle).
// Prefer setting ELEVENLABS_API_KEY in a local .env.local / shell env instead of
// committing a real key to source control. The literal fallback below was provided
// by the project owner for local generation only — rotate it if this repo is ever
// made public.
const ELEVENLABS_API_KEY = process.env.ELEVENLABS_API_KEY || "sk_0af55b573c54fe31387443150c45624fed865ccc914cd486";
const VOICE_ID = "Xb7hH8MSUJpSbSDYk0k2"; // Alice voice ID (Clear, Engaging Educator)

function sanitizePhonetics(text) {
  if (!text) return "";
  return text
    .replace(/≈/g, " about ")
    .replace(/\$(\d)/g, "$1 dollars ".trim() + " ") // light touch; TTS handles "$47" fine too
    .replace(/%/g, " percent ")
    .replace(/\+/g, " plus ")
    .replace(/−/g, " minus ")
    .replace(/-/g, " minus ")
    .replace(/×/g, " times ")
    .replace(/÷/g, " divided by ")
    .replace(/=/g, " equals ")
    .replace(/\s+/g, " ")
    .trim();
}

// Voice settings by narration style (copied from the shared voice profile)
const STYLE_SETTINGS = {
  statement: { stability: 0.20, similarity_boost: 0.55, style: 0.50, use_speaker_boost: true },
  question: { stability: 0.20, similarity_boost: 0.55, style: 0.55, use_speaker_boost: true },
  encouragement: { stability: 0.16, similarity_boost: 0.50, style: 0.65, use_speaker_boost: true },
  celebration: { stability: 0.12, similarity_boost: 0.45, style: 0.75, use_speaker_boost: true },
  emphasis: { stability: 0.16, similarity_boost: 0.50, style: 0.60, use_speaker_boost: true },
};

const coreScript = {
  // Intro & Wonder Phase
  home_intro: "Welcome to Estimate and Verify Answers! Ready to round tricky numbers into friendly ones and check if your exact answers make sense? Let's roll!",
  wonder_prompt: "Robo estimates a shopping bill by rounding each price to the nearest dollar. Maya says: An estimate can be any number that feels close enough, it doesn't have to follow any rounding rule, so any guess works. Is that actually true? Remember, a good estimate always follows the rounding rules so it stays close to the exact answer!",
  wonder_teaser: "What if the exact answer came out way higher than your estimate? What would that tell you?",

  // Story Phase - 4 Slides
  story_slide_1: "Slide 1: Meet the Estimation Toolkit! There are several ways to estimate. Rounding, changing a number to the nearest ten or hundred. Front-End Estimation, using the leading digit. Compatible Numbers, swapping in nearby numbers that divide or multiply easily. And Clustering, when several numbers are all close to the same value. Every strategy turns a tricky number into a friendly one first!",
  story_slide_2: "Slide 2: The Golden Verify Rule! After you calculate an exact answer, always compare it to your estimate. If the exact answer is close to the estimate, your answer is reasonable. If it is way off, you probably made a mistake and should check your work!",
  story_slide_3: "Slide 3: Real World Estimation Powers! Look at shopping bills, road trip distances, restaurant tips, and building material orders! Rounding each price or distance to a friendly number lets you predict the total before you calculate exactly.",
  story_slide_4: "Slide 4: Catching the Calculation Error! Detective Time! Suppose you estimate three hundred ninety six plus five hundred twelve as about nine hundred. If your exact answer comes out to nine hundred eight, that is reasonable. But if your exact answer comes out to one thousand nine hundred eight, that is way too high, time to recheck your work!",

  // Simulate Phase Stations
  station_a_intro: "Welcome to the Rounding Lab! Drag each price tile along the number line to round it. Watch your estimated total update live and see how close it lands to the exact total!",
  station_b_intro: "Station B: Reasonableness Gauge! Drag the needle to judge whether the exact answer is Too Low, Reasonable, or Too High compared to the estimate.",
  station_c_intro: "Station C: Estimation Detective! Use the rounding and subtraction rule to solve for the missing budget category.",
  station_d_intro: "Station D: Real-World Estimation Lab! Explore how estimating helps with grocery runs, road trips, party planning, and building projects!",

  // Practice & Session Narrations
  practice_welcome: "Choose your world on the map! Beat each world to unlock the next. Earn stars and XP!",
  correct_cheer: "Awesome job! You got it right!",
  incorrect_try_again: "Not quite. Remember, round each number first, then compare your exact answer to your estimate!",
  out_of_hearts: "Oh no! Out of hearts! Don't worry, try again to master this world!",
  world_complete: "Congratulations! You completed the world and earned new stars!",

  // Reflect Phase Narrations
  reflect_intro: "Your Performance! Amazing work! Let's reflect on what you learned.",
  reflect_q1: "Tell me four strategies you can use to estimate an answer!",
  reflect_a1: "Rounding, front-end estimation, compatible numbers, and clustering. Every strategy turns a tricky number into a friendly one first!",
  reflect_q2: "What is the golden rule for verifying an exact answer?",
  reflect_a2: "Compare your exact answer to your estimate. If they are close, your answer is reasonable. If they are far apart, recheck your work!",
  reflect_q3: "How do you estimate a sum using rounding?",
  reflect_a3: "Round each number to the nearest ten or hundred, then add the friendly numbers together!",
  reflect_q4: "What should you do if your exact answer is very different from your estimate?",
  reflect_a4: "Go back and check your calculation for a mistake, because a big gap usually means an error was made.",
  reflect_a4_extra: "A big gap between the estimate and the exact answer usually means an error was made.",
  reflect_q5: "Where can you use estimation in real life?",
  reflect_a5: "Shopping bills, restaurant tips, road trip distances, recipe scaling, and building material orders!",
  reflect_q6: "Why is front-end estimation useful for very large numbers?",
  reflect_a6: "It only uses the leading digit, so it gives a fast, friendly estimate before you calculate the exact answer!"
};

// Which voice style to use per key (falls back to 'statement')
const KEY_STYLE = {
  home_intro: 'celebration',
  wonder_prompt: 'question',
  wonder_teaser: 'question',
  correct_cheer: 'celebration',
  incorrect_try_again: 'encouragement',
  out_of_hearts: 'encouragement',
  world_complete: 'celebration',
  reflect_intro: 'celebration',
};
Object.keys(coreScript).forEach((k) => {
  if (/_q\d+$/.test(k)) KEY_STYLE[k] = 'question';
});

async function generateAudio(text, filename, style) {
  const outputDir = path.join(__dirname, '../public/assets/audio');
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  const cleanText = sanitizePhonetics(text);
  const outputPath = path.join(outputDir, filename);
  const voiceSettings = STYLE_SETTINGS[style] || STYLE_SETTINGS.statement;

  console.log(`🗣️ Generating audio for ${filename}... ("${cleanText.substring(0, 60)}...")`);
  const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`, {
    method: 'POST',
    headers: {
      'Accept': 'audio/mpeg',
      'Content-Type': 'application/json',
      'xi-api-key': ELEVENLABS_API_KEY
    },
    body: JSON.stringify({
      text: cleanText,
      model_id: "eleven_multilingual_v2",
      voice_settings: voiceSettings
    })
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`ElevenLabs API Error (${response.status}): ${errText}`);
  }

  const arrayBuffer = await response.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);
  fs.writeFileSync(outputPath, buffer);
  console.log(`✅ Saved: ${filename} (${buffer.length} bytes)`);
  return `/assets/audio/${filename}`;
}

async function run() {
  console.log("🎙️ Generating Story Slides & Core Narration Audio for Estimate and Verify Answers...");
  const audioMapData = {};

  const outputDir = path.join(__dirname, '../public/assets/audio');
  const targetKeys = Object.keys(coreScript);

  if (fs.existsSync(outputDir)) {
    targetKeys.forEach(key => {
      const file = path.join(outputDir, `${key}.mp3`);
      if (fs.existsSync(file)) {
        fs.unlinkSync(file);
      }
    });
  }

  // Load existing audioMap if it exists so we preserve any other mp3 entries
  const mapFilePath = path.join(__dirname, '../src/utils/audioMap.js');
  if (fs.existsSync(mapFilePath)) {
    try {
      const content = fs.readFileSync(mapFilePath, 'utf-8');
      const jsonMatch = content.match(/export const audioMap = ({[\s\S]*?});/);
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[1]);
        Object.assign(audioMapData, parsed);
      }
    } catch (e) {
      console.warn("Could not parse existing audioMap:", e.message);
    }
  }

  const entries = Object.entries(coreScript);
  console.log(`📋 Total core audio assets to generate: ${entries.length}`);

  let successCount = 0;
  for (let i = 0; i < entries.length; i++) {
    const [key, text] = entries[i];
    const filename = `${key}.mp3`;
    const style = KEY_STYLE[key] || 'statement';
    try {
      const audioUrl = await generateAudio(text, filename, style);
      audioMapData[text] = audioUrl;
      audioMapData[`key:${key}`] = audioUrl;
      successCount++;
    } catch (e) {
      console.error(`❌ Failed to generate audio for key [${key}]:`, e.message);
    }
    // Rate-limit: 500ms between calls
    await new Promise((res) => setTimeout(res, 500));
  }

  // Save Audio Map to src/utils/audioMap.js
  const codeContent = `// Auto-generated Audio Asset Map\nexport const audioMap = ${JSON.stringify(audioMapData, null, 2)};\nexport default audioMap;\n`;
  fs.writeFileSync(mapFilePath, codeContent, 'utf-8');

  console.log(`🎉 Audio Generation Complete! Generated ${successCount}/${entries.length} assets.`);
}

run();
