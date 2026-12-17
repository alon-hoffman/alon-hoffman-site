import {
  ArrowSquareOutIcon,
  DownloadSimpleIcon,
  EnvelopeSimpleIcon,
  GithubLogoIcon,
  LinkedinLogoIcon,
} from '@phosphor-icons/react';
import { useState, type CSSProperties, type ReactNode } from 'react';
import { GateDemo } from './components/GateDemo';
import { LaneChart } from './components/LaneChart';
import { Redacted } from './components/Redacted';
import { Simulator } from './components/Simulator';
import { SkaterPlayer } from './components/SkaterPlayer';
import { Timeline } from './components/Timeline';
import { TweakDemo } from './components/TweakDemo';
import { ABOUT } from './content/about';
import { EARLIER_GAMES, LEARNING, SKATER, TWEAK } from './content/projects';
import { HERO, PROFILE, SHEET, STACK } from './content/site';
import { ALSO_IN_ROLE, CASES, CLEARANCE } from './content/work';

function External({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noreferrer">
      {children}
      <ArrowSquareOutIcon aria-hidden="true" />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

function CardTrick() {
  const [count, setCount] = useState(0);
  const copy = ABOUT.magic;
  return (
    <div className="trick">
      <p><strong>{copy.intro}</strong></p>
      <p>{copy.explanation}</p>
      <svg viewBox="0 0 300 128" aria-hidden="true" key={count}>
        {(count === 3 ? [60, 150, 240] : [150]).map((x) => (
          <g key={x} transform={`translate(${x} 82)`}>
            <g className="trick-hat">
              <path fill="currentColor" d="M-25 0H25L21 34Q0 41 -21 34Z" />
              <path fill="var(--orange)" d="M-24 6H24L23 14H-23Z" />
              <ellipse rx="34" ry="6" fill="currentColor" />
              <ellipse rx="25" ry="3" fill="var(--muted)" />
            </g>
          </g>
        ))}
        {Array.from({ length: 6 }, (_, i) => {
          const x = 45 + i * 42;
          const target = count === 3 ? 60 + (i % 3) * 90 : 150;
          return (
            <g key={i} transform={`translate(${x} 24)`}>
              <g className={count ? 'trick-card' : undefined}
                style={{ '--flight': `${target - x}px, 58px`, animationDelay: `${0.3 + Math.floor(i / (count || 1)) * 0.65}s` } as CSSProperties}>
                <rect x="-13" y="-18" width="26" height="36" fill="white" stroke="currentColor" strokeWidth="1.5" />
                <path fill={i % 2 ? 'currentColor' : 'var(--orange-text)'} d="M0 -9L6 0 0 9 -6 0Z" />
              </g>
            </g>
          );
        })}
      </svg>
      <button className="button" type="button" onClick={() => setCount(count === 3 ? 1 : 3)}>
        {count === 3 ? copy.one : copy.three}
      </button>
      <p aria-live="polite">{count === 3 ? copy.trio : copy.solo}</p>
    </div>
  );
}

function Contacts() {
  return (
    <ul className="contacts">
      <li>
        <a className="button" href={`mailto:${PROFILE.email}`}>
          <EnvelopeSimpleIcon weight="fill" aria-hidden="true" /> Email me
        </a>
      </li>
      <li>
        <a className="button button-alt" href={PROFILE.cv} download>
          <DownloadSimpleIcon weight="bold" aria-hidden="true" /> Download CV
        </a>
      </li>
      <li className="profiles">
        <a className="icon-link" href={PROFILE.github}>
          <GithubLogoIcon weight="fill" aria-hidden="true" /> GitHub
        </a>
        <a className="icon-link" href={PROFILE.linkedin}>
          <LinkedinLogoIcon weight="fill" aria-hidden="true" /> LinkedIn
        </a>
      </li>
    </ul>
  );
}

function Schematic() {
  return (
    <div className="schematic" aria-hidden="true">
      <svg viewBox="0 0 440 440" focusable="false">
        <circle className="ring ring-outer" cx="220" cy="220" r="210" />
        <circle className="ring ring-dash" cx="220" cy="220" r="172" />
        <circle className="ring ring-inner" cx="220" cy="220" r="118" />
        <circle className="core" cx="220" cy="220" r="4" />
        <rect className="mark" x="78" y="64" width="12" height="12" />
        <rect className="mark" x="338" y="330" width="12" height="12" />
        <rect className="mark-orange" x="382" y="214" width="14" height="14" transform="rotate(45 389 221)" />
      </svg>
      <dl className="spec">
        <div><dt>SHEET:</dt><dd>01/04</dd></div>
        <div><dt>SCALE:</dt><dd>1:1</dd></div>
        <div><dt>MATERIAL:</dt><dd>LOGIC</dd></div>
      </dl>
    </div>
  );
}

export function App() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="bar">
        <a className="bar-name" href="#top">
          <span className="logo" aria-hidden="true">
            A
          </span>
          <span>
            <b>ALON_HOFFMAN</b>
            <small>{SHEET.rev}</small>
          </span>
          <span className="sr-only">{PROFILE.name}, home</span>
        </a>
        <nav aria-label="Main">
          <a href="#work">Work</a>
          <a href="#projects">Projects</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="main">
        <section className="hero" id="top">
          <div className="hero-copy">
            <p className="label">
              <span className="corner" aria-hidden="true" />
              {HERO.label}
            </p>
            <h1>
              <span className="solid">ALON</span>{' '}
              <span className="outline">HOFFMAN</span>
            </h1>
            <p className="hero-claim">{HERO.claim}</p>
            <p>{HERO.role}</p>
            <p>{HERO.aside}</p>
            <div className="hero-actions">
              <a className="button" href="#work">
                View the files
              </a>
              <a className="button button-orange" href={`mailto:${PROFILE.email}`}>
                Email me
              </a>
            </div>
          </div>
          <Schematic />
        </section>

        <LaneChart />

        <h2 className="band" id="work">
          <span>PART 01</span>
          <span>{SHEET.bands[0]}</span>
        </h2>
        <section className="part" aria-label="Professional work">
          <p className="disclosure">{CLEARANCE}</p>
          <div className="files">
            {CASES.map((study) => (
              <article className="file-card" key={study.id}>
                <p className="meta">
                  <span>{study.id}</span>
                  <span className="stamp">{SHEET.stamp}</span>
                </p>
                <h3>
                  <Redacted line={study.title} />
                </h3>
                <p className="file-intro">
                  <Redacted line={study.intro} />
                </p>
                <dl className="notes">
                  {study.notes.map((note) => (
                    <div key={note.title} className="note">
                      <dt>{note.title}</dt>
                      <dd>
                        <Redacted line={note.body} />
                      </dd>
                    </div>
                  ))}
                </dl>
                {study.tools && <p className="tools">TOOLS // {study.tools}</p>}
              </article>
            ))}
          </div>
          <div className="also">
            <h3>Also in that role</h3>
            {ALSO_IN_ROLE.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        </section>

        <h2 className="band">
          <span>PART 02</span>
          <span>{SHEET.bands[1]}</span>
        </h2>
        <section className="part" aria-label="Public patterns">
          <div className="part-head">
            <p>
              Built for this site from textbook ideas and synthetic data. Neither one depicts a system I have worked on.
            </p>
          </div>
          <Simulator />
          <GateDemo />
        </section>

        <h2 className="band" id="projects">
          <span>PART 03</span>
          <span>{SHEET.bands[2]}</span>
        </h2>
        <section className="part" aria-labelledby="tweak-title">
          <div className="part-head">
            <h3 id="tweak-title">{TWEAK.title}</h3>
            <p>{TWEAK.intro}</p>
          </div>
          <TweakDemo />
          <ul className="points">
            {TWEAK.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          <p>{TWEAK.credit}</p>
          <p className="links">
            <External href={TWEAK.repo}>Read the source</External>
            <External href={TWEAK.lets}>lets, the host</External>
          </p>
        </section>

        <section className="part part-rule" aria-labelledby="skater-title">
          <div className="part-head">
            <h3 id="skater-title">{SKATER.title}</h3>
            <p>{SKATER.intro}</p>
          </div>
          <SkaterPlayer />
          <ul className="points">
            {SKATER.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          <p>{SKATER.credit}</p>
          <p className="links">
            <External href={SKATER.repo}>Read the source</External>
          </p>

          <div className="smaller">
            <article>
              <img
                src="shots/learning-portfolio.jpg"
                alt="Home page of the Hebrew learning portfolio"
                loading="lazy"
                width="1280"
                height="800"
              />
              <div>
                <h3>{LEARNING.title}</h3>
                <p>{LEARNING.intro}</p>
                <p className="links">
                  <External href={LEARNING.url}>Visit</External>
                  <External href={LEARNING.repo}>Source</External>
                </p>
              </div>
            </article>
            <article>
              <h3>Earlier games</h3>
              <p>Made before I wrote software for a living, and still up on itch.io.</p>
              <p className="links">
                {EARLIER_GAMES.map((g) => (
                  <External key={g.name} href={g.url}>
                    {g.name}
                  </External>
                ))}
              </p>
            </article>
          </div>
        </section>

        <h2 className="band" id="about">
          <span>PART 04</span>
          <span>{SHEET.bands[3]}</span>
        </h2>
        <section className="part" aria-labelledby="about-title">
          <div className="part-head">
            <h3 id="about-title">{ABOUT.title}</h3>
          </div>
          <div className="about">
            <div className="prose">
              {ABOUT.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
              <CardTrick />
            </div>
            <Timeline />
          </div>
        </section>
      </main>

      <footer id="contact">
        <div className="contact-band">
          <h2>If your system is slow, or hard to explain, write to me.</h2>
          <Contacts />
          <p className="stack">{STACK}</p>
        </div>
        <div className="title-block">
          <p>
            <b>TITLE BLOCK</b>
          </p>
          <p>
            <b>{SHEET.title}</b>
            <small>Pictograms from Phosphor. Type set in Jost, Atkinson Hyperlegible Next and JetBrains Mono. Built with React, Vite and Motion. <a href="third-party-notices.txt">Licences</a>.</small>
          </p>
          <a href={PROFILE.github}>
            <GithubLogoIcon weight="fill" aria-hidden="true" /> GITHUB
          </a>
          <a href={PROFILE.linkedin}>
            <LinkedinLogoIcon weight="fill" aria-hidden="true" /> LINKEDIN
          </a>
          <a href={PROFILE.cv} download>
            <DownloadSimpleIcon weight="bold" aria-hidden="true" /> CV
          </a>
        </div>
      </footer>
    </>
  );
}
