export const TWEAK = {
  title: 'Let’s Tweak',
  repo: 'https://github.com/alon-hoffman/lets-unique-tweak',
  intro:
    'Tuning a game or a layout with an AI assistant usually means asking and waiting for every small change. Tweak asks once. The model finds the values worth changing, then sliders edit those exact characters in your source files.',
  points: [
    'The model only discovers. Plain code validates, formats and writes every change.',
    'Each value is pinned by the text around it. If the file moved, it is found again. If it cannot be found for certain, nothing is written.',
    'A hand edit is adopted, never overwritten.',
    'Atomic writes, one writer per file, undo and revert.',
    'An integration test applies 200+ adjustments and counts the model calls.',
  ],
  credit:
    'It runs on lets, an open-source host by offensiveadhd. I built Tweak with Claude Code, and the commit history says so.',
  lets: 'https://github.com/offensiveadhd/lets',
};

export const SKATER = {
  title: 'Ink Skater',
  repo: 'https://github.com/alon-hoffman/ink-skater',
  play: 'https://alon-hoffman.github.io/ink-skater/',
  intro:
    'A skateboarding game drawn like a doodle in the margin of a school notebook, with worlds of hand-built levels and a level editor.',
  points: [
    'The simulation is headless: no DOM, no React, a fixed 60 Hz step. The same code runs in the browser and in tests.',
    'Test bots play the levels, to catch physics changes that would strand a player.',
    'The terrain you see and the terrain you hit come from the same curve.',
    'Built-in and player-drawn levels share one validated, serialised format.',
  ],
  credit:
    'React, TypeScript and Matter.js (the physics library by liabru). I made the game design calls; much of the code was written with Claude.',
};

export const LEARNING = {
  title: 'Learning portfolio',
  url: 'https://alon-hoffman.github.io/learning-portfolio/',
  repo: 'https://github.com/alon-hoffman/learning-portfolio',
  intro:
    'Interactive science activities and their grading rubrics, in Hebrew. The part of teaching I kept: making something students can poke at.',
};

export const EARLIER_GAMES = [
  { name: 'True Recoil', url: 'https://alonmakegames.itch.io/true-recoil' },
  { name: 'Achilles', url: 'https://alonmakegames.itch.io/achilles' },
  { name: 'Amazon Crime', url: 'https://kobikoala1.itch.io/amazon-crime' },
];
