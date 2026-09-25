import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ELEVENLABS_API_KEY = "sk_1477a0b0a31e89b834b1e17ca4468c02a6e8bf554f621c5a";
const VOICE_ID = "Xb7hH8MSUJpSbSDYk0k2";

function sanitizePhonetics(text) {
  if (!text) return "";
  return text
    .replace(/≈/g, " is about ")
    .replace(/\$(\d+(?:\.\d+)?)/g, "$1 dollars")
    .replace(/%/g, " percent")
    .replace(/ \+ /g, " plus ")
    .replace(/ − /g, " minus ")
    .replace(/ - /g, " minus ")
    .replace(/ × /g, " times ")
    .replace(/ ÷ /g, " divided by ")
    .replace(/ = /g, " equals ")
    .replace(/\s+/g, " ")
    .trim();
}

const STYLE_SETTINGS = {
  statement: { stability: 0.35, similarity_boost: 0.75, style: 0.40, use_speaker_boost: true },
  question: { stability: 0.30, similarity_boost: 0.75, style: 0.45, use_speaker_boost: true },
  encouragement: { stability: 0.25, similarity_boost: 0.70, style: 0.55, use_speaker_boost: true },
  celebration: { stability: 0.20, similarity_boost: 0.65, style: 0.70, use_speaker_boost: true },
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

async function generateAudio(text, filename, style = 'statement', retries = 3) {
  const outputDir = path.join(__dirname, '../public/assets/audio');
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  const outputPath = path.join(outputDir, filename);
  if (fs.existsSync(outputPath) && fs.statSync(outputPath).size > 1000) {
    // Already exists and valid
    return `/assets/audio/${filename}`;
  }

  const cleanText = sanitizePhonetics(text);
  const voiceSettings = STYLE_SETTINGS[style] || STYLE_SETTINGS.statement;

  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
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
        if (response.status === 429) {
          console.warn(` Rate limited (429) on ${filename}, waiting 3s before retry (Attempt ${attempt}/${retries})...`);
          await new Promise(res => setTimeout(res, 3000));
          continue;
        }
        throw new Error(`ElevenLabs API Error (${response.status}): ${errText}`);
      }

      const arrayBuffer = await response.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      fs.writeFileSync(outputPath, buffer);
      console.log(` Saved: ${filename} (${buffer.length} bytes)`);
      return `/assets/audio/${filename}`;
    } catch (err) {
      if (attempt === retries) throw err;
      console.warn(` Retry ${attempt} for ${filename} failed: ${err.message}. Retrying in 2s...`);
      await new Promise(res => setTimeout(res, 2000));
    }
  }
}

async function run() {
  console.log("🎙️ Generating ALL Narration & Practice Questions Audio Files with ElevenLabs...");

  // Import staticQuestionBank
  const questionBankModule = await import('../src/data/questionBank.js');
  const questionBank = questionBankModule.staticQuestionBank;

  const audioMapData = {};
  const fullNarrationScript = { ...coreScript };

  // Collect all tasks to generate
  const tasks = [];

  // Core narrations
  Object.entries(coreScript).forEach(([key, text]) => {
    let style = 'statement';
    if (key.includes('prompt') || key.includes('_q')) style = 'question';
    if (key.includes('cheer') || key.includes('complete') || key.includes('home')) style = 'celebration';
    if (key.includes('try_again') || key.includes('hearts')) style = 'encouragement';
    tasks.push({ key, text, filename: `${key}.mp3`, style });
  });

  // Practice questions narrations (10 worlds x 10 questions = 100 prompts + 100 hints)
  for (let worldId = 1; worldId <= 10; worldId++) {
    const questions = questionBank[worldId] || [];
    questions.forEach((q, idx) => {
      const qNum = idx + 1;
      
      const promptKey = `w${worldId}_q${qNum}_prompt`;
      fullNarrationScript[promptKey] = q.prompt;
      tasks.push({
        key: promptKey,
        text: q.prompt,
        filename: `${promptKey}.mp3`,
        style: 'question'
      });

      const hintKey = `w${worldId}_q${qNum}_hint`;
      fullNarrationScript[hintKey] = q.hint;
      tasks.push({
        key: hintKey,
        text: q.hint,
        filename: `${hintKey}.mp3`,
        style: 'statement'
      });
    });
  }

  console.log(` Total audio files to process: ${tasks.length}`);

  let successCount = 0;
  let skipCount = 0;
  let failCount = 0;

  for (let i = 0; i < tasks.length; i++) {
    const task = tasks[i];
    const outputDir = path.join(__dirname, '../public/assets/audio');
    const targetFile = path.join(outputDir, task.filename);

    if (fs.existsSync(targetFile) && fs.statSync(targetFile).size > 1000) {
      const audioUrl = `/assets/audio/${task.filename}`;
      audioMapData[task.text] = audioUrl;
      audioMapData[`key:${task.key}`] = audioUrl;
      skipCount++;
      continue;
    }

    console.log(`[${i + 1}/${tasks.length}] Generating ${task.filename}...`);
    try {
      const audioUrl = await generateAudio(task.text, task.filename, task.style);
      audioMapData[task.text] = audioUrl;
      audioMapData[`key:${task.key}`] = audioUrl;
      successCount++;
    } catch (e) {
      console.error(` Failed [${task.filename}]: ${e.message}`);
      failCount++;
    }

    // Rate-limit throttle: 200ms
    await new Promise((res) => setTimeout(res, 200));
  }

  // Update narrationScript in src/data/narration.js
  const narrationFilePath = path.join(__dirname, '../src/data/narration.js');
  const narrationCode = `// Auto-generated Narration Script Dictionary\nexport const narrationScript = ${JSON.stringify(fullNarrationScript, null, 2)};\nexport default narrationScript;\n`;
  fs.writeFileSync(narrationFilePath, narrationCode, 'utf-8');
  console.log(` Updated src/data/narration.js with ${Object.keys(fullNarrationScript).length} entries.`);

  // Save Audio Map to src/utils/audioMap.js
  const mapFilePath = path.join(__dirname, '../src/utils/audioMap.js');
  const mapCode = `// Auto-generated Audio Asset Map\nexport const audioMap = ${JSON.stringify(audioMapData, null, 2)};\nexport default audioMap;\n`;
  fs.writeFileSync(mapFilePath, mapCode, 'utf-8');
  console.log(` Updated src/utils/audioMap.js with ${Object.keys(audioMapData).length} mapped keys.`);

  console.log(`\n Audio Generation Finished! Success: ${successCount}, Skipped (Already existed): ${skipCount}, Failed: ${failCount}, Total: ${tasks.length}`);
}

run();
