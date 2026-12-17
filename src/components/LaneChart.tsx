import { CheckSquareIcon, SquareIcon } from '@phosphor-icons/react';
import { useInView } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { useStill } from './useStill';

/** Textbook concurrency with made-up jobs: the numbers describe no real system. */
const JOBS = 24;
const MS_PER_ROUND = 260;

function Row({ label, lanes, round }: { label: string; lanes: number; round: number }) {
  const done = Math.min(JOBS, round * lanes);
  return (
    <div className="lane-row">
      <p className="lane-label">
        <b>{label}</b>
        <span>{done === JOBS ? 'all done' : `${done} done`}</span>
      </p>
      <div className="jobs-line" aria-hidden="true">
        {Array.from({ length: JOBS }, (_, i) => {
          const Figure = i < done ? CheckSquareIcon : SquareIcon;
          return <Figure key={i} weight="fill" data-done={i < done} />;
        })}
      </div>
    </div>
  );
}

export function LaneChart() {
  const ref = useRef<HTMLElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.4 });
  const still = useStill();
  // Starts finished, so the prerendered page is complete without JavaScript.
  const [round, setRound] = useState(JOBS);
  const [replay, setReplay] = useState(0);

  useEffect(() => {
    if (!seen || still) return;
    let n = 0;
    const id = setInterval(() => {
      setRound(n);
      if (n++ >= JOBS) clearInterval(id);
    }, MS_PER_ROUND);
    return () => clearInterval(id);
  }, [seen, still, replay]);

  const shown = still ? JOBS : round;
  return (
    <figure className="lanes" ref={ref}>
      <figcaption className="sr-only">
        Illustration: the same set of jobs finishes sooner with four workers than with one.
      </figcaption>
      <Row label="One worker" lanes={1} round={shown} />
      <Row label="Four workers" lanes={4} round={shown} />
      <p className="key">
        An illustration of concurrency with made-up jobs, not data from any system.
        {!still && (
          <button type="button" className="link-button" onClick={() => setReplay((r) => r + 1)}>
            Run it again
          </button>
        )}
      </p>
    </figure>
  );
}
