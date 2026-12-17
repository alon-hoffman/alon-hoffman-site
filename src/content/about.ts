export const ABOUT = {
  title: 'A science degree, a classroom, a game studio, then production systems',
  magic: {
    intro: 'I used to be a professional magician. For once, I’ll show you how the trick works.',
    explanation: 'Each card is a job. Each hat is a worker that can make one card disappear at a time.',
    solo: 'One hat takes six rounds.',
    trio: 'Three hats finish in two rounds.',
    one: 'Try one hat',
    three: 'Conjure three hats',
  },
  body: [
    'I studied life sciences and public health at the Hebrew University, then spent five years teaching physics, chemistry, biology and technology, including classes of gifted students.',
    'A classroom tells you quickly whether an explanation works. I hold designs to the same test: if I cannot draw it for someone new, I do not understand it yet.',
    'On the side I made games and taught chess. Then came a job building physiotherapy games in Unity, and after that backend and full-stack work on AI-powered production systems.',
  ],
};

import type { Line } from './work';

export type Role = 'army' | 'study' | 'teach' | 'chess' | 'games' | 'software';

export const TIMELINE: { role: Role; label: Line; from: number; to: number }[] = [
  { role: 'army', label: ['Army, optics unit'], from: 2006, to: 2009 },
  { role: 'study', label: ['B.Sc. life sciences, then MPH'], from: 2010, to: 2017 },
  { role: 'chess', label: ['Chess and strategy instructor'], from: 2015, to: 2019 },
  { role: 'teach', label: ['Science teacher'], from: 2017, to: 2022 },
  { role: 'games', label: ['Game developer, Double Jump JLM'], from: 2022, to: 2023 },
  { role: 'software', label: ['Full stack developer, ', { bar: 9 }], from: 2023, to: 2026 },
];
