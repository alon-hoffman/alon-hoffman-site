import type { Kind } from './literal.mjs';
export interface Mapping {
  start: number;
  end: number;
  text: string;
  before: string;
  after: string;
  line?: number;
}
export type Location =
  | { status: 'ok' | 'moved' | 'changed'; start: number; end: number; text: string }
  | { status: 'lost' | 'ambiguous' };
export function resolveHint(content: string, hint: { file: string; line: number; literal: string }): Mapping;
export function locate(content: string, mapping: Mapping, kind: Kind): Location;
export function anchorsAt(content: string, start: number, end: number): Mapping;
export function splice(content: string, start: number, end: number, text: string): string;
