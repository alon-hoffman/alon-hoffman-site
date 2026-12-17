import {
  ArrowSquareOutIcon,
  DownloadSimpleIcon,
  EnvelopeSimpleIcon,
  GithubLogoIcon,
  LinkedinLogoIcon,
} from '@phosphor-icons/react';
import { useInView } from 'motion/react';
import { useRef, useState, type ReactNode } from 'react';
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

function BroomWorkers() {
  const stage = useRef<HTMLDivElement>(null);
  const visible = useInView(stage, { once: true, amount: 0.35 });
  const [take, replay] = useState(0);
  return (
    <div className="spell" ref={stage}>
      <strong>{HERO.aside}</strong>
      <svg key={take} className={visible ? 'casting' : ''} viewBox="0 0 460 225" aria-hidden="true">
        <defs>
          <path id="spark" d="M0 -11 Q1 -1 9 0 Q1 1 0 11 Q-1 1 -9 0 Q-1 -1 0 -11" />
        </defs>
        <circle cx="87" cy="109" r="81" fill="none" stroke="#99a4bb" strokeDasharray="3 5" />
        <path d="M8 198H452" stroke="currentColor" strokeWidth="2" />
        {/* A little cloaked apprentice with a crooked hat and a conducting wand. */}
        <g fill="currentColor">
          <path d="M66 113Q57 160 18 187Q66 205 116 189L95 115Z" />
          <path d="M76 137L63 189L99 189L88 137Z" fill="var(--orange)" />
          <circle cx="82" cy="99" r="27" />
          <path d="M44 91Q60 58 39 27Q85 40 104 78Q153 75 110 89Q6 112 44 91" />
          <path d="M48 78L99 69L104 78L45 89Z" fill="var(--orange)" />
          <use href="#spark" x="66" y="56" fill="white" />
          <path stroke="white" strokeWidth="5" strokeLinecap="round" d="M84 100v5m12 -6v5" />
          <path d="M60 120Q82 133 103 114L106 125Q85 144 59 130Z" fill="var(--orange)" />
          <g className="wand">
            <path d="M90 133L126 110L137 136L101 151Z" />
            <path d="M129 121L167 61" stroke="currentColor" strokeWidth="6" />
            <circle cx="131" cy="119" r="9" fill="white" stroke="currentColor" strokeWidth="3" />
            <use href="#spark" x="167" y="61" fill="var(--orange)" />
          </g>
        </g>
        {[222, 312, 402].map((x, i) => (
          <g key={x} transform={`translate(${x} 132)`} className={`worker worker-${i}`}>
            <g className="arrive">
              <g className="sweep" stroke="currentColor" strokeWidth="4" strokeLinejoin="round">
                <path d="M-4 21L7 -63Q12 -73 16 -63L5 21Z" fill="white" />
                <path d="M-9 14Q-10 42 -29 56Q-7 69 22 59L10 14Z" fill="var(--orange)" />
                <path d="M-13 60L-5 40M5 62L4 45" fill="none" strokeWidth="2.5" />
                <path d="M-11 14H11V23H-11Z" />
              </g>
              <g className="dust" fill="var(--orange-text)">
                <use href="#spark" x="-30" y="36" />
                <circle cx="-19" cy="22" r="3" />
                <circle cx="-36" cy="15" r="2" />
              </g>
            </g>
          </g>
        ))}
      </svg>
      <div className="spell-caption">
        <span>{HERO.workers}</span>
        <button type="button" className="button" onClick={() => replay(n => n + 1)}>{HERO.replay}</button>
      </div>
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
            <div className="hero-actions">
              <a className="button" href="#work">
                View the files
              </a>
              <a className="button button-orange" href={`mailto:${PROFILE.email}`}>
                Email me
              </a>
            </div>
          </div>
          <BroomWorkers />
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
