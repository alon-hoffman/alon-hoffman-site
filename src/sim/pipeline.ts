/**
 * A textbook queue / workers / rate limit / retry model for illustration.
 * It depicts no real system and none of its numbers are measurements.
 */
export const TICK_SECONDS = 0.1;
export const CALL_TICKS = 12;
export const ARRIVALS_PER_SECOND = 6;
export const SPIKE_JOBS = 240;
const FAIL_EVERY = 17;

export interface Controls {
  workers: number;
  ratePerSecond: number;
}

export interface PipelineState {
  queue: number;
  /** Remaining ticks per busy worker. */
  running: number[];
  tokens: number;
  arrivalCredit: number;
  attempts: number;
  completed: number;
  retries: number;
  accepted: number;
  /** Workers that had a job waiting but no rate-limit token on the last tick. */
  throttled: number;
}

export const initialState = (): PipelineState => ({
  queue: 40,
  running: [],
  tokens: 12,
  arrivalCredit: 0,
  attempts: 0,
  completed: 0,
  retries: 0,
  accepted: 40,
  throttled: 0,
});

export const spike = (s: PipelineState): PipelineState => ({
  ...s,
  queue: s.queue + SPIKE_JOBS,
  accepted: s.accepted + SPIKE_JOBS,
});

export function step(s: PipelineState, c: Controls): PipelineState {
  let { queue, attempts, completed, retries, accepted } = s;

  const arrivalCredit = s.arrivalCredit + ARRIVALS_PER_SECOND * TICK_SECONDS;
  const arrivals = Math.floor(arrivalCredit + 1e-9);
  queue += arrivals;
  accepted += arrivals;

  const running: number[] = [];
  for (const left of s.running) {
    if (left > 1) {
      running.push(left - 1);
      continue;
    }
    attempts += 1;
    if (attempts % FAIL_EVERY === 0) {
      queue += 1;
      retries += 1;
    } else {
      completed += 1;
    }
  }

  let tokens = Math.min(c.ratePerSecond, s.tokens + c.ratePerSecond * TICK_SECONDS);
  while (running.length < c.workers && queue > 0 && tokens >= 1 - 1e-9) {
    running.push(CALL_TICKS);
    queue -= 1;
    tokens -= 1;
  }
  const throttled = tokens < 1 ? Math.max(0, Math.min(queue, c.workers - running.length)) : 0;

  return {
    queue,
    running,
    tokens,
    arrivalCredit: arrivalCredit - arrivals,
    attempts,
    completed,
    retries,
    accepted,
    throttled,
  };
}

export function bottleneck(c: Controls): { limit: 'workers' | 'rate'; perSecond: number } {
  const byWorkers = c.workers / (CALL_TICKS * TICK_SECONDS);
  return byWorkers < c.ratePerSecond
    ? { limit: 'workers', perSecond: byWorkers }
    : { limit: 'rate', perSecond: c.ratePerSecond };
}
