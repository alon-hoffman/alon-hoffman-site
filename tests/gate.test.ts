import { describe, expect, it } from 'vitest';
import { SCENARIOS } from '../src/content/validationDemo';
import { check, gate, MAX_ATTEMPTS } from '../src/validation/gate';

const good = '{"title":"Soup","servings":2,"minutes":10}';

describe('validation gate', () => {
  it('accepts only replies that satisfy the schema', () => {
    expect(check(good)).toBe('');
    expect(check('hello')).toBe('not valid JSON');
    expect(check('{"title":"Soup","servings":2.5,"minutes":10}')).toMatch(/^servings/);
    expect(check('null')).toMatch(/^reply/);
  });

  it('stops at the first good reply', () => {
    expect(gate(['x', good, 'y']).attempts).toHaveLength(2);
  });

  it('gives up after the attempt budget, even if a later reply would pass', () => {
    const result = gate(['x', 'x', 'x', good]);
    expect(result.attempts).toHaveLength(MAX_ATTEMPTS);
    expect(result.outcome).toBe('sent to a person');
  });

  it('plays the three scenarios as labelled', () => {
    expect(SCENARIOS.map((s) => gate(s.replies).outcome)).toEqual(['accepted', 'accepted', 'sent to a person']);
  });
});
