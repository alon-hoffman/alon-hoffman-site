import { CheckCircleIcon, CoinIcon, GearSixIcon, LightningIcon } from '@phosphor-icons/react';
import { useInView } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import {
  bottleneck,
  initialState,
  spike,
  step,
  SPIKE_JOBS,
  TICK_SECONDS,
  type Controls,
  type PipelineState,
} from '../sim/pipeline';
import { Slider } from './Slider';

const QUEUE_CAP = 120;

export function Simulator() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.2 });
  const [controls, setControls] = useState<Controls>({ workers: 8, ratePerSecond: 12 });
  const [state, setState] = useState<PipelineState>(initialState);
  // Nothing moves until asked, so reduced-motion visitors are never surprised.
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running || !inView) return;
    const id = setInterval(() => setState((s) => step(s, controls)), TICK_SECONDS * 1000);
    return () => clearInterval(id);
  }, [running, inView, controls]);

  const set = (patch: Partial<Controls>) => setControls((c) => ({ ...c, ...patch }));
  const limit = bottleneck(controls);
  const rate = limit.perSecond.toFixed(1);

  return (
    <div className="sim" ref={ref}>
      <div className="sim-head">
        <h3>A queue, some workers and a rate limit</h3>
        <p className="key">Illustrative demonstration running in your browser. It is not a representation of any production system.</p>
      </div>

      <div className="sim-controls">
        <button type="button" className="button" onClick={() => setRunning((r) => !r)}>
          {running ? 'Pause' : 'Start the run'}
        </button>
        <button
          type="button"
          className="button button-alt"
          onClick={() => {
            setState(spike);
            setRunning(true);
          }}
        >
          <LightningIcon weight="fill" aria-hidden="true" /> Send {SPIKE_JOBS} more jobs
        </button>
        <Slider label="Workers" min={1} max={32} value={controls.workers} onChange={(workers) => set({ workers })} />
        <Slider
          label="API calls per second"
          min={1}
          max={20}
          value={controls.ratePerSecond}
          onChange={(ratePerSecond) => set({ ratePerSecond })}
        />
      </div>

      <div className="stations">
        <section className="station">
          <h4>
            Queue <output>{state.queue}</output>
          </h4>
          <div className="jobs" aria-hidden="true">
            {Array.from({ length: Math.min(state.queue, QUEUE_CAP) }, (_, i) => (
              <i key={i} />
            ))}
          </div>
        </section>
        <section className="station">
          <h4>
            Workers busy <output>{`${Math.min(state.running.length, controls.workers)}/${controls.workers}`}</output>
          </h4>
          <div className="workers" aria-hidden="true">
            {Array.from({ length: controls.workers }, (_, i) => (
              <GearSixIcon key={i} weight="fill" data-busy={i < state.running.length} />
            ))}
          </div>
        </section>
        <section className="station">
          <h4>
            Rate limit <output>{Math.floor(state.tokens)} free</output>
          </h4>
          <div className="coins" aria-hidden="true">
            {Array.from({ length: controls.ratePerSecond }, (_, i) => (
              <CoinIcon key={i} weight="fill" data-busy={i < Math.floor(state.tokens)} />
            ))}
          </div>
        </section>
        <section className="station">
          <h4>
            Done <output>{state.completed}</output>
          </h4>
          <CheckCircleIcon className="db" weight="fill" aria-hidden="true" />
          <p>Retries after a failed call: {state.retries}.</p>
        </section>
      </div>

      <p className="verdict">
        {limit.limit === 'workers'
          ? `Workers are the limit: ${controls.workers} of them finish about ${rate} jobs a second. Add more and the queue drains faster.`
          : `The rate limit is the ceiling at ${rate} jobs a second. More workers would only stand and wait.`}
      </p>
    </div>
  );
}
