import { PlayIcon } from '@phosphor-icons/react';
import { useState } from 'react';
import { SKATER } from '../content/projects';

/** The real game, loaded from its own deployment only when the visitor asks for it. */
export function SkaterPlayer() {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="player">
      {playing ? (
        <iframe src={SKATER.play} title="Ink Skater, playable" allow="fullscreen; autoplay" ref={(f) => f?.focus()} />
      ) : (
        <button type="button" className="poster" onClick={() => setPlaying(true)}>
          <img src="shots/ink-skater.jpg" alt="Ink Skater: a pen-drawn skater on lined notebook paper." loading="lazy" width="1280" height="720" />
          <span className="poster-play">
            <PlayIcon weight="fill" aria-hidden="true" /> Play it here
          </span>
        </button>
      )}
      <p className="player-help">
        Tilt with the arrow keys or A and D. Hold Space and release to jump. On a phone,{' '}
        <a href={SKATER.play}>open the game full screen</a> and turn it sideways.
      </p>
    </div>
  );
}
