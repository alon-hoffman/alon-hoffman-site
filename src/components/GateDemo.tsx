import { CheckCircleIcon, UserIcon, XCircleIcon } from '@phosphor-icons/react';
import { useState } from 'react';
import { SCENARIOS } from '../content/validationDemo';
import { gate } from '../validation/gate';

export function GateDemo() {
  const [picked, setPicked] = useState(1);
  const { attempts, outcome } = gate(SCENARIOS[picked]!.replies);

  return (
    <div className="lab">
      <div className="sim-head">
        <h3>Do not trust a model’s reply until it passes</h3>
        <p className="key">
          Illustrative demonstration with scripted replies for an invented recipe importer. It is not a representation
          of any production system.
        </p>
      </div>
      <p className="actions" role="group" aria-label="Choose what the model sends back">
        {SCENARIOS.map((s, i) => (
          <button
            key={s.label}
            type="button"
            className={i === picked ? 'button' : 'button button-alt'}
            aria-pressed={i === picked}
            onClick={() => setPicked(i)}
          >
            {s.label}
          </button>
        ))}
      </p>
      <ol className="attempts" aria-live="polite">
        {attempts.map((a, i) => (
          <li key={i} data-ok={!a.problem}>
            {a.problem ? <XCircleIcon weight="fill" aria-hidden="true" /> : <CheckCircleIcon weight="fill" aria-hidden="true" />}
            <code>{a.reply}</code>
            <span>{a.problem ? `Rejected. ${a.problem}` : 'Accepted'}</span>
          </li>
        ))}
        {outcome === 'sent to a person' && (
          <li data-ok="false">
            <UserIcon weight="fill" aria-hidden="true" />
            <span>Attempts used up. Sent to a person, and nothing was saved.</span>
          </li>
        )}
      </ol>
    </div>
  );
}
