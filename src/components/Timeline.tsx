import {
  ChalkboardTeacherIcon,
  CodeIcon,
  CrownIcon,
  EyeglassesIcon,
  FlaskIcon,
  GameControllerIcon,
  type Icon,
} from '@phosphor-icons/react';
import { TIMELINE, type Role } from '../content/about';
import { Redacted } from './Redacted';

const ICONS: Record<Role, Icon> = {
  army: EyeglassesIcon,
  study: FlaskIcon,
  chess: CrownIcon,
  teach: ChalkboardTeacherIcon,
  games: GameControllerIcon,
  software: CodeIcon,
};

export function Timeline() {
  return (
    <div className="timeline">
      <ul>
        {TIMELINE.map(({ role, label, from, to }) => {
          const Figure = ICONS[role];
          return (
            <li key={role}>
              <span>
                {from} to {to}
              </span>
              <span className="what">
                <Redacted line={label} />
              </span>
              <span className="years" aria-hidden="true">
                {Array.from({ length: to - from }, (_, i) => (
                  <Figure key={i} weight="fill" />
                ))}
              </span>
            </li>
          );
        })}
      </ul>
      <p className="key">One figure is a year.</p>
    </div>
  );
}
