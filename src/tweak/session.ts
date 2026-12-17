import { formatValue, parseLiteral, type Kind, type Spec } from '../vendor/lets-tweak/literal.mjs';
import { anchorsAt, locate, resolveHint, splice, type Mapping } from '../vendor/lets-tweak/source.mjs';

export interface ParamHint {
  id: string;
  label: string;
  file: string;
  line: number;
  literal: string;
  min?: number;
  max?: number;
  step?: number;
}

export interface Param extends ParamHint {
  kind: Kind;
  spec: Spec;
  mapping: Mapping;
  value: number | boolean | string;
}

export interface Session {
  files: Record<string, string>;
  params: Param[];
  undo: { files: Record<string, string>; params: Param[]; id: string }[];
  writes: number;
  notice: string;
}

/** The in-memory counterpart of Let's Tweak's TweakSession: same resolver and splicer, no disk. */
export function openSession(files: Record<string, string>, hints: ParamHint[]): Session {
  const params = hints.map((hint): Param => {
    const content = files[hint.file];
    if (content === undefined) throw new Error(`no file ${hint.file}`);
    const mapping = resolveHint(content, hint);
    const literal = parseLiteral(mapping.text);
    if (!literal) throw new Error(`not a literal: ${mapping.text}`);
    const spec: Spec = { kind: literal.kind, min: hint.min, max: hint.max };
    if (literal.kind === 'number') {
      spec.decimals = literal.decimals;
      spec.integer = literal.decimals === 0 && !(hint.step !== undefined && hint.step % 1 !== 0);
    }
    return { ...hint, kind: literal.kind, spec, mapping, value: literal.value };
  });
  return { files, params, undo: [], writes: 0, notice: '' };
}

/** Replace one literal and re-anchor its neighbours in the same file. */
function write(session: Session, param: Param, start: number, end: number, text: string) {
  const content = session.files[param.file]!;
  const updated = splice(content, start, end, text);
  const delta = text.length - (end - start);
  const params = session.params.map((p): Param => {
    if (p.file !== param.file) return p;
    if (p.id === param.id) {
      return { ...p, mapping: anchorsAt(updated, start, start + text.length), value: parseLiteral(text)!.value };
    }
    const at = locate(content, p.mapping, p.kind);
    if (at.status !== 'ok' && at.status !== 'moved') return p;
    const moved = at.start >= end ? at.start + delta : at.start;
    return { ...p, mapping: anchorsAt(updated, moved, moved + at.text.length) };
  });
  return { files: { ...session.files, [param.file]: updated }, params };
}

export function setValue(session: Session, id: string, value: number | boolean | string): Session {
  const param = session.params.find((p) => p.id === id);
  if (!param) return { ...session, notice: `No parameter "${id}".` };
  const content = session.files[param.file]!;
  const at = locate(content, param.mapping, param.kind);
  if (!('text' in at)) {
    return { ...session, notice: `${param.label}: the code around it changed, so nothing was written.` };
  }
  if (at.status === 'changed') {
    // Someone else edited the literal: adopt their value and write nothing.
    const adopted = { ...param, mapping: anchorsAt(content, at.start, at.end), value: parseLiteral(at.text)!.value };
    return {
      ...session,
      params: session.params.map((p) => (p.id === id ? adopted : p)),
      undo: session.undo.filter((u) => u.id !== id),
      notice: `${param.label} was edited in the file to ${at.text}. Showing that value; nothing was overwritten.`,
    };
  }
  let text: string;
  try {
    text = formatValue(param.spec, parseLiteral(at.text)!, value);
  } catch (error) {
    return { ...session, notice: error instanceof Error ? error.message : String(error) };
  }
  if (text === at.text) return session;
  const next = write(session, param, at.start, at.end, text);
  // A whole drag of one control is a single undo step.
  const last = session.undo.at(-1);
  const undo =
    last?.id === id ? session.undo : [...session.undo, { id, files: session.files, params: session.params }];
  return { ...next, undo, writes: session.writes + 1, notice: '' };
}

export function undo(session: Session): Session {
  const last = session.undo.at(-1);
  if (!last) return session;
  return { ...session, files: last.files, params: last.params, undo: session.undo.slice(0, -1), notice: '' };
}

/** Simulate a person editing the file behind the inspector's back. */
export function editByHand(session: Session, id: string, text: string): Session {
  const param = session.params.find((p) => p.id === id);
  if (!param) return session;
  const content = session.files[param.file]!;
  const updated = splice(content, param.mapping.start, param.mapping.end, text);
  return {
    ...session,
    files: { ...session.files, [param.file]: updated },
    notice: `You edited ${param.file} by hand. Now move the ${param.label.toLowerCase()} control.`,
  };
}
