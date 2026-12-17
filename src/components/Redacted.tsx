import { Fragment } from 'react';
import type { Line } from '../content/work';

/** Plain text, with { bar } segments drawn as solid black bars that contain no text. */
export function Redacted({ line }: { line: Line }) {
  return (
    <>
      {line.map((part, i) =>
        typeof part === 'string' ? (
          <Fragment key={i}>{part}</Fragment>
        ) : (
          <span
            key={i}
            className="redact"
            role="img"
            aria-label="redacted"
            style={{ width: `${part.bar}ch` }}
          />
        ),
      )}
    </>
  );
}
