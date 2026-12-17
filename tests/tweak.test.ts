import { describe, expect, it } from 'vitest';
import { TWEAK_FILES, TWEAK_HINTS } from '../src/content/tweakDemo';
import { editByHand, openSession, setValue, undo } from '../src/tweak/session';

const open = () => openSession(TWEAK_FILES, TWEAK_HINTS);
const physics = (s: ReturnType<typeof open>) => s.files['src/physics.js']!;
const value = (s: ReturnType<typeof open>, id: string) => s.params.find((p) => p.id === id)!.value;

describe('tweak demo session', () => {
  it('rewrites only the literal it was asked to', () => {
    const before = open();
    const after = setValue(before, 'gravity', 1500);
    expect(physics(after)).toBe(physics(before).replace('GRAVITY = 900;', 'GRAVITY = 1500;'));
  });

  it('keeps other mappings correct after a literal changes length', () => {
    let s = setValue(open(), 'gravity', 1500);
    s = setValue(s, 'bounce', 0.5);
    s = setValue(s, 'color', '#ff0000');
    expect(physics(s)).toContain('BOUNCE = 0.50;');
    expect(physics(s)).toContain("BALL_COLOR = '#ff0000';");
    expect(value(s, 'gravity')).toBe(1500);
  });

  it('treats a whole drag as one undo step', () => {
    let s = open();
    for (const g of [950, 1000, 1050]) s = setValue(s, 'gravity', g);
    expect(physics(undo(s))).toBe(physics(open()));
  });

  it('adopts a hand edit instead of overwriting it', () => {
    let s = editByHand(open(), 'gravity', '2400');
    s = setValue(s, 'gravity', 1000);
    expect(physics(s)).toContain('GRAVITY = 2400;');
    expect(value(s, 'gravity')).toBe(2400);
    expect(s.notice).toMatch(/nothing was overwritten/);
  });

  it('refuses a value outside the discovered range', () => {
    const s = setValue(open(), 'bounce', 4);
    expect(physics(s)).toBe(physics(open()));
    expect(s.notice).toMatch(/above the maximum/);
  });
});
