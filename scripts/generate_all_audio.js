import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const API_KEYS = [
  process.env.VITE_ELEVENLABS_API_KEY,
  'sk_6e97c38c0116892c6308d73e4e92636009018a0a414d459e',
  'sk_1477a0b0a31e89b834b1e17ca4468c02a6e8bf554f621c5a',
].filter(Boolean);

const VOICE_ID = 'Xb7hH8MSUJpSbSDYk0k2'; // Alice

function sanitizePhonetics(text) {
  if (!text) return '';
  return text
    .replace(/≈/g, ' about ')
    .replace(/\$(\d+(?:\.\d+)?)/g, '$1 dollars')
    .replace(/%/g, ' percent')
    .replace(/ \+ /g, ' plus ')
    .replace(/ − /g, ' minus ')
    .replace(/ - /g, ' minus ')
    .replace(/ × /g, ' times ')
    .replace(/ ÷ /g, ' divided by ')
    .replace(/ = /g, ' equals ')
    .replace(/≤/g, ' less than or equal to ')
    .replace(/→/g, ' to ')
    .replace(/\s+/g, ' ')
    .trim();
}

const STYLE_SETTINGS = {
  statement: { stability: 0.40, similarity_boost: 0.75, style: 0.35, use_speaker_boost: true },
  question: { stability: 0.35, similarity_boost: 0.75, style: 0.40, use_speaker_boost: true },
  encouragement: { stability: 0.30, similarity_boost: 0.70, style: 0.50, use_speaker_boost: true },
  celebration: { stability: 0.25, similarity_boost: 0.70, style: 0.60, use_speaker_boost: true },
};

const coreScript = {
  home_intro:
    'Welcome to Estimate and Verify Answers! Ready to round tricky numbers into friendly ones and check if your exact answers make sense? Let us roll!',
  wonder_prompt:
    'Look at this grocery checkout! Four items cost about five, eleven, eight, and fourteen dollars, yet the screen flashes ninety-two dollars and nineteen cents. Maya thinks any random guess works for an estimate. Can any guess be an estimate, or do rounding rules catch mistakes?',
  wonder_guess_wrong:
    'Oops! A random guess like eighty-five dollars agrees with ninety-two dollars and nineteen cents and misses the double-scan error!',
  wonder_rule_right:
    'Caught it! Rounding each price to five, eleven, eight, and fourteen gives thirty-eight dollars, proving ninety-two dollars and nineteen cents is way too high!',
  story_slide_1:
    'Section A: The Estimation Toolkit! In Grade 7, we use four fast strategies before calculating: Rounding to the nearest dollar, ten, or hundred, where five or more rounds up; Front-End Estimation using leading digits; Compatible Numbers that divide or multiply cleanly; and Clustering near a shared value. Every strategy swaps tricky numbers for friendly ones first!',
  story_slide_2:
    'Section B: The Golden Verify Rule! Estimation is your built-in mistake detector. Suppose you estimate three hundred ninety-six plus five hundred twelve as about nine hundred. If your exact answer is nine hundred eight, that is reasonable. But if a typo gives one thousand nine hundred eight, the Reasonableness Gauge flashes Too High, telling you to recheck your work!',
  story_slide_3:
    'Section C: Real-World Budgets and Tips! Real life runs on multi-step estimates. When planning a three hundred dollar class party or checking a restaurant bill, round each cost to a friendly ten or dollar first, add the known items, and subtract from your budget. For a twenty percent tip on forty-seven dollars sixty, round to fifty dollars first to get ten dollars!',
  station_a_intro:
    'Welcome to Station A: The Café Cart Estimator! Pick three items from the shelf, round each price to the nearest dollar, and check if the cashier register matches your estimate!',
  sim_a_complete:
    'Station A complete! Rounding each price first caught the checkout error before paying!',
  station_b_intro:
    'Welcome to Station B: The Reasonableness Gauge! Choose the friendly estimate for each real-world bill, then drag the needle to judge whether the reported answer is Too Low, Reasonable, or Too High!',
  sim_b_complete:
    'Station B complete! You verified real-world totals and caught calculation errors with the gauge!',
  station_c_intro:
    'Welcome to Station C: Party Budget and Tip Audit! Estimate the twenty percent tip, find the remaining budget from three hundred dollars, and pick a prize bundle from the table that fits!',
  sim_c_complete:
    'Station C complete! Your party budget is audited and stays safely under three hundred dollars!',
  play_welcome:
    'Choose your Play world on the map! Pick Guided Play, Independent Play, Timed Challenge, or Boss Battle to earn stars and badges!',
  correct_cheer: 'Awesome job! You got it right!',
  incorrect_try_again:
    'Not quite. Remember, round each number first, then compare your exact answer to your estimate!',
  out_of_hearts:
    'Oh no! Out of hearts! No worries, review your rounding rules and try again!',
  world_complete:
    'Congratulations! You completed the world and earned new stars!',
  reflect_intro:
    'Estimation Debrief and Scorecard! Answer three quick recap questions, then review your stars and share your reflection with Robo!',
  mission_complete:
    'Congratulations! You are now a certified Grade 7 Chief Answer Verifier!',
};

async function generateAudio(text, filename, style = 'statement') {
  const outputDir = path.join(__dirname, '../public/assets/audio');
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  const outputPath = path.join(outputDir, filename);
  if (fs.existsSync(outputPath) && fs.statSync(outputPath).size > 1000) {
    return `/assets/audio/${filename}`;
  }

  const cleanText = sanitizePhonetics(text);
  const voiceSettings = STYLE_SETTINGS[style] || STYLE_SETTINGS.statement;

  for (const key of API_KEYS) {
    try {
      const response = await fetch(
        `https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`,
        {
          method: 'POST',
          headers: {
            Accept: 'audio/mpeg',
            'Content-Type': 'application/json',
            'xi-api-key': key,
          },
          body: JSON.stringify({
            text: cleanText,
            model_id: 'eleven_multilingual_v2',
            voice_settings: voiceSettings,
          }),
        }
      );

      if (response.ok) {
        const buffer = Buffer.from(await response.arrayBuffer());
        fs.writeFileSync(outputPath, buffer);
        console.log(`Saved Alice audio: ${filename} (${buffer.length} bytes)`);
        return `/assets/audio/${filename}`;
      }
      const errText = await response.text();
      console.warn(`Key failed (${response.status}): ${errText.slice(0, 120)}`);
    } catch (err) {
      console.warn(`Fetch error: ${err.message}`);
    }
  }
  return null;
}

async function run() {
  console.log(`Generating Alice (${VOICE_ID}) audio files...`);
  const questionBankModule = await import('../src/data/questionBank.js');
  const questionBank = questionBankModule.staticQuestionBank;

  // Load existing audioMap so unchanged question audio stays mapped
  const mapFilePath = path.join(__dirname, '../src/utils/audioMap.js');
  const existingMap = {};
  if (fs.existsSync(mapFilePath)) {
    try {
      const mod = await import('../src/utils/audioMap.js');
      Object.assign(existingMap, mod.audioMap || {});
    } catch {}
  }

  const audioMapData = {};
  const fullNarrationScript = { ...coreScript };
  const tasks = [];

  Object.entries(coreScript).forEach(([key, text]) => {
    const hash = crypto.createHash('md5').update(text).digest('hex').slice(0, 8);
    let style = 'statement';
    if (key.includes('prompt')) style = 'question';
    if (key.includes('cheer') || key.includes('complete') || key.includes('home')) style = 'celebration';
    if (key.includes('try_again') || key.includes('hearts') || key.includes('wrong')) style = 'encouragement';
    tasks.push({ key, text, filename: `${key}_${hash}.mp3`, style });
  });

  for (let worldId = 1; worldId <= 10; worldId++) {
    const questions = questionBank[worldId] || [];
    questions.forEach((q, idx) => {
      const qNum = idx + 1;
      const promptKey = `w${worldId}_q${qNum}_prompt`;
      fullNarrationScript[promptKey] = q.prompt;
      const pHash = crypto.createHash('md5').update(q.prompt).digest('hex').slice(0, 8);
      const legacyPromptPath = `/assets/audio/${promptKey}.mp3`;
      const canReuseLegacyPrompt =
        existingMap[q.prompt] === legacyPromptPath &&
        fs.existsSync(path.join(__dirname, '..', 'public', legacyPromptPath));
      tasks.push({
        key: promptKey,
        text: q.prompt,
        filename: canReuseLegacyPrompt ? `${promptKey}.mp3` : `${promptKey}_${pHash}.mp3`,
        style: 'question',
      });

      const hintKey = `w${worldId}_q${qNum}_hint`;
      fullNarrationScript[hintKey] = q.hint;
      const hHash = crypto.createHash('md5').update(q.hint).digest('hex').slice(0, 8);
      const legacyHintPath = `/assets/audio/${hintKey}.mp3`;
      const canReuseLegacyHint =
        existingMap[q.hint] === legacyHintPath &&
        fs.existsSync(path.join(__dirname, '..', 'public', legacyHintPath));
      tasks.push({
        key: hintKey,
        text: q.hint,
        filename: canReuseLegacyHint ? `${hintKey}.mp3` : `${hintKey}_${hHash}.mp3`,
        style: 'statement',
      });
    });
  }

  let successCount = 0;
  let cachedCount = 0;
  let failCount = 0;

  for (const task of tasks) {
    const targetFile = path.join(__dirname, '../public/assets/audio', task.filename);
    if (fs.existsSync(targetFile) && fs.statSync(targetFile).size > 1000) {
      const url = `/assets/audio/${task.filename}`;
      audioMapData[task.text] = url;
      audioMapData[`key:${task.key}`] = url;
      cachedCount++;
      continue;
    }

    const url = await generateAudio(task.text, task.filename, task.style);
    if (url) {
      audioMapData[task.text] = url;
      audioMapData[`key:${task.key}`] = url;
      successCount++;
    } else {
      failCount++;
    }
    await new Promise((r) => setTimeout(r, 150));
  }

  const narrationFilePath = path.join(__dirname, '../src/data/narration.js');
  fs.writeFileSync(
    narrationFilePath,
    `// Auto-generated Alice Narration Script Dictionary\nexport const narrationScript = ${JSON.stringify(fullNarrationScript, null, 2)};\nexport default narrationScript;\n`,
    'utf-8'
  );

  fs.writeFileSync(
    mapFilePath,
    `// Auto-generated Alice Audio Asset Map\nexport const audioMap = ${JSON.stringify(audioMapData, null, 2)};\nexport default audioMap;\n`,
    'utf-8'
  );

  console.log(`Done! Generated: ${successCount}, Cached: ${cachedCount}, Failed: ${failCount}, Total: ${tasks.length}`);
}

run();
