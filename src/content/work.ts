/*
 * Professional work, written as redacted case files.
 *
 * A Segment is plain text, or { bar: n }: a solid black bar roughly n characters wide.
 * Bars hold NO text. What they cover is not in this file, in the page, or in the HTML,
 * so there is nothing to reveal by selecting text or opening the dev tools.
 *
 * Redacted: product and company names, what is generated, where it is sent, what the
 * results feed. Visible: the problem class, my part, the numbers, and general tools.
 * Do not add mechanisms or architecture here without Alon's say-so.
 */
export type Segment = string | { bar: number };
export type Line = Segment[];

export interface Note {
  title: string;
  body: Line;
}

export interface CaseFile {
  id: string;
  title: Line;
  intro: Line;
  notes: Note[];
  tools?: string;
}

export const CLEARANCE =
  'Partly redacted. Black bars hide names and outputs. Numbers and tools are shown as they were.';

export const CASES: CaseFile[] = [
  {
    id: 'FILE_A',
    title: [{ bar: 9 }, ' · distributed AI content generation'],
    intro: [
      'A production system that generates ',
      { bar: 11 },
      ' for ',
      { bar: 8 },
      ' at scale, and sends the results on to ',
      { bar: 10 },
      '.',
    ],
    notes: [
      {
        title: 'The problem',
        body: [
          'About 10,000 keywords became roughly 80,000 separate task instances. Calls to services someone else controls, with their rate limits, results that must not be lost, and a run that took over 24 hours.',
        ],
      },
      {
        title: 'My part',
        body: [
          'Architecture changes for a distributed workload: saving results in batches, staying inside external API rate limits, retries and failure handling, and the dashboards needed to see where the time went.',
        ],
      },
      {
        title: 'Trade-offs I weigh',
        body: [
          'More parallelism helps only until a shared limit takes over. Retries need a budget, or they turn a small failure into a large one.',
        ],
      },
      {
        title: 'The outcome',
        body: [
          'From over 24 hours to about 1.5 hours. How: ',
          { bar: 12 },
          ' ',
          { bar: 7 },
          ' ',
          { bar: 14 },
          '.',
        ],
      },
    ],
    tools: 'Node.js, TypeScript, AWS, SQS, Kubernetes, Argo Workflows, OpenAI integrations, Grafana',
  },
  {
    id: 'FILE_B',
    title: [{ bar: 10 }, ' · AI‑powered rule execution'],
    intro: [
      'A system that turns rules written in plain language into executable true-or-false checks, then runs them on a schedule against ',
      { bar: 9 },
      ' data, feeding ',
      { bar: 12 },
      '.',
    ],
    notes: [
      {
        title: 'The problem',
        body: [
          'People write rules in natural language. Software needs a precise yes or no. A language model drafts the check, so nothing it writes can be trusted until it has been tested.',
        ],
      },
      {
        title: 'My part',
        body: [
          'Validating generated checks against examples, scheduled evaluation, priority resolution, and idempotent execution, so a re-run never repeats an action.',
        ],
      },
      {
        title: 'Trade-offs I weigh',
        body: [
          'Every freedom given to a model is something to verify, so generated checks are tested before they are used.',
        ],
      },
      {
        title: 'The outcome',
        body: ['Connected to downstream ', { bar: 11 }, ' workflows.'],
      },
    ],
  },
];

export const ALSO_IN_ROLE = [
  'Owned development and maintenance of a production service supporting operational alerts.',
  'Led modernisation work that made parts of a large codebase substantially smaller and easier to change.',
];
