import { useInView } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { useStill } from './useStill';

export function Broom() {
  return (
    <g className="sweep" stroke="currentColor" strokeWidth="4" strokeLinejoin="round">
      <path d="M-4 21L7 -63Q12 -73 16 -63L5 21Z" fill="white" />
      <path d="M-9 14Q-10 42 -29 56Q-7 69 22 59L10 14Z" fill="var(--orange)" />
      <path d="M-13 60L-5 40M5 62L4 45" fill="none" strokeWidth="2.5" />
      <path d="M-11 14H11V23H-11Z" />
    </g>
  );
}

const JOBS = 12;
const MS_PER_ROUND = 520;

function Row({ lanes, round }: { lanes: 1 | 3; round: number }) {
  // Each broom owns an equal, contiguous strip of floor.
  const strip = JOBS / lanes;
  const swept = Math.min(strip, round);
  const finished = swept === strip;
  return (
    <div className="lane-row">
      <p className="lane-label">
        <b>{lanes === 1 ? 'One worker' : 'Three workers'}</b>
        <span>{finished ? `all done in ${strip} rounds` : `${swept * lanes} / ${JOBS} swept`}</span>
      </p>
      <div className="jobs-line" aria-hidden="true">
        {Array.from({ length: JOBS }, (_, i) => {
          const position = i % strip;
          const here = position === Math.min(swept, strip - 1);
          return (
            <svg key={i} viewBox="0 0 84 160" data-done={position < swept}>
              <path d="M2 135H82V153H2Z" fill="currentColor" />
              {position >= swept && (
                <g fill="var(--muted)">
                  <circle cx="17" cy="124" r="5" />
                  <circle cx="38" cy="115" r="4" />
                  <circle cx="57" cy="125" r="6" />
                </g>
              )}
              {here && (
                <g transform="translate(44 72)" className={finished ? 'parked' : 'sweeping'}>
                  <Broom />
                </g>
              )}
            </svg>
          );
        })}
      </div>
    </div>
  );
}

export function LaneChart({ replay, onReplay }: { replay: number; onReplay: () => void }) {
  const ref = useRef<HTMLElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.4 });
  const still = useStill();
  // Starts finished, so the prerendered page is complete without JavaScript.
  const [round, setRound] = useState(JOBS);

  useEffect(() => {
    if (!seen || still) return;
    let timer: number;
    function tick(n: number) {
      setRound(n);
      if (n < JOBS) timer = window.setTimeout(() => tick(n + 1), MS_PER_ROUND);
    }
    timer = window.setTimeout(() => tick(0), 0);
    return () => window.clearTimeout(timer);
  }, [seen, still, replay]);

  const shown = still ? JOBS : round;
  return (
    <figure className="lanes" ref={ref}>
      <figcaption className="floor-title">
        Same 12 tiles. One broom or three?
      </figcaption>
      <Row lanes={1} round={shown} />
      <Row lanes={3} round={shown} />
      <p className="key">
        Each broom sweeps one tile per round. Three workers split the floor and work in parallel.
        {!still && (
          <button type="button" className="link-button" onClick={onReplay}>
            Run it again
          </button>
        )}
      </p>
    </figure>
  );
}
