import { describe, expect, it } from 'vitest';
import { bottleneck, initialState, spike, step, type Controls, type PipelineState } from '../src/sim/pipeline';

const run = (c: Controls, ticks: number, from: PipelineState = initialState()) => {
  let s = from;
  for (let i = 0; i < ticks; i++) s = step(s, c);
  return s;
};
const base: Controls = { workers: 12, ratePerSecond: 10 };

describe('pipeline model', () => {
  it('never loses or duplicates a job', () => {
    const s = run(base, 500, spike(initialState()));
    expect(s.queue + s.running.length + s.completed).toBe(s.accepted);
  });

  it('never runs more jobs than there are workers', () => {
    let s = spike(initialState());
    for (let i = 0; i < 200; i++) {
      s = step(s, { ...base, workers: 3 });
      expect(s.running.length).toBeLessThanOrEqual(3);
    }
  });

  it('cannot beat the rate limit by adding workers', () => {
    const few = run({ ...base, workers: 20, ratePerSecond: 5 }, 600, spike(initialState()));
    const many = run({ ...base, workers: 40, ratePerSecond: 5 }, 600, spike(initialState()));
    expect(many.completed).toBe(few.completed);
    expect(many.throttled).toBeGreaterThan(0);
  });

  it('names the current limit', () => {
    expect(bottleneck({ ...base, workers: 6 }).limit).toBe('workers');
    expect(bottleneck({ ...base, workers: 30 }).limit).toBe('rate');
  });
});
