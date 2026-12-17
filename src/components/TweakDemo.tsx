import { useState } from 'react';
import { TWEAK_FILES, TWEAK_HINTS, TWEAK_REQUEST } from '../content/tweakDemo';
import { editByHand, openSession, setValue, undo, type Param } from '../tweak/session';
import { BallStage, type BallSettings } from './BallStage';
import { Slider } from './Slider';

function Source({ source, params }: { source: string; params: Param[] }) {
  const marks = [...params].sort((a, b) => a.mapping.start - b.mapping.start);
  const end = source.indexOf('export function');
  return (
    <pre className="source">
      <code>
        {marks.map((p, i) => (
          <span key={p.id}>
            {source.slice(marks[i - 1]?.mapping.end ?? 0, p.mapping.start)}
            <mark>{source.slice(p.mapping.start, p.mapping.end)}</mark>
          </span>
        ))}
        {source.slice(marks.at(-1)?.mapping.end ?? 0, end).trimEnd()}
      </code>
    </pre>
  );
}

export function TweakDemo() {
  const [session, setSession] = useState(() => openSession(TWEAK_FILES, TWEAK_HINTS));
  const settings = Object.fromEntries(session.params.map((p) => [p.id, p.value])) as unknown as BallSettings;
  const set = (id: string, value: number | boolean | string) => setSession((s) => setValue(s, id, value));

  return (
    <div className="tweak">
      <div className="sim-head">
        <h3>Move a slider and watch the source change</h3>
        <p className="key">
          This runs Tweak’s own resolver and formatter on an in-memory copy of its demo file. Discovery for “
          {TWEAK_REQUEST}” was recorded once. Nothing here calls a model.
        </p>
      </div>
      <div className="tweak-grid">
        <div>
          <BallStage settings={settings} />
          <div className="tweak-controls">
            {session.params.map((p) =>
              p.kind === 'number' ? (
                <Slider
                  key={p.id}
                  label={p.label}
                  value={Number(p.value)}
                  min={p.min}
                  max={p.max}
                  step={p.step}
                  onChange={(v) => set(p.id, v)}
                />
              ) : (
                <label key={p.id} className="slider">
                  <span>
                    {p.label} <b aria-hidden="true">{String(p.value)}</b>
                  </span>
                  {p.kind === 'boolean' ? (
                    <input type="checkbox" checked={Boolean(p.value)} onChange={(e) => set(p.id, e.target.checked)} />
                  ) : (
                    <input type="color" value={String(p.value)} onChange={(e) => set(p.id, e.target.value)} />
                  )}
                </label>
              ),
            )}
          </div>
        </div>
        <div>
          <p className="file">src/physics.js</p>
          <Source source={session.files['src/physics.js'] ?? ''} params={session.params} />
          <p className="actions">
            <button type="button" className="button" onClick={() => setSession(undo)} disabled={!session.undo.length}>
              Undo
            </button>
            <button
              type="button"
              className="button button-alt"
              onClick={() => setSession((s) => editByHand(s, 'gravity', '2400'))}
            >
              Edit gravity by hand
            </button>
          </p>
          <p className="ledger">
            <span>
              Model calls <output>1</output>
            </span>
            <span>
              Writes by plain code <output>{session.writes}</output>
            </span>
          </p>
          <p className="notice" role="status">
            {session.notice}
          </p>
        </div>
      </div>
    </div>
  );
}
