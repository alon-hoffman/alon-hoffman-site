import { useInView } from 'motion/react';
import { useEffect, useRef } from 'react';
import { useStill } from './useStill';

export interface BallSettings {
  gravity: number;
  bounce: number;
  speed: number;
  trail: boolean;
  color: string;
}

const W = 640;
const H = 300;

/** The tweak repo's bouncing-ball toy, driven by the values currently written in its source. */
export function BallStage({ settings }: { settings: BallSettings }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const visible = useInView(canvas);
  const still = useStill();
  const live = useRef(settings);
  const redraw = still ? settings.color : '';

  useEffect(() => {
    live.current = settings;
  }, [settings]);

  useEffect(() => {
    const ctx = canvas.current?.getContext('2d');
    if (!ctx || !visible) return;
    const ball = { x: 100, y: 60, dir: 1, vy: 0 };
    let last = performance.now();
    let frame = 0;
    const draw = (now: number) => {
      const s = live.current;
      const dt = Math.max(0, Math.min(0.033, (now - last) / 1000));
      last = now;
      ball.vy += s.gravity * dt;
      ball.y += ball.vy * dt;
      ball.x += ball.dir * s.speed * dt;
      if (ball.y > H - 20) {
        ball.y = H - 20;
        // Throw it again once it would otherwise settle.
        ball.vy = Math.abs(ball.vy) < 90 ? -Math.sqrt(2 * s.gravity * (H - 60)) : -ball.vy * s.bounce;
      }
      if (ball.x < 16) ball.dir = 1;
      if (ball.x > W - 16) ball.dir = -1;
      ctx.globalAlpha = s.trail && !still ? 0.2 : 1;
      ctx.fillStyle = '#0c1f1a';
      ctx.fillRect(0, 0, W, H);
      ctx.globalAlpha = 1;
      ctx.fillStyle = s.color;
      ctx.beginPath();
      ctx.arc(ball.x, ball.y, 16, 0, Math.PI * 2);
      ctx.fill();
      if (!still) frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [visible, still, redraw]);

  return <canvas ref={canvas} width={W} height={H} role="img" aria-label="A bouncing ball drawn from the values in the source file" />;
}
