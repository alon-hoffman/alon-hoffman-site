export type Kind = 'number' | 'boolean' | 'string' | 'color';
export interface Literal {
  kind: Kind;
  value: number | boolean | string;
  unit?: string;
  decimals?: number;
  quote?: string;
  upper?: boolean;
}
export interface Spec {
  kind: Kind;
  min?: number;
  max?: number;
  integer?: boolean;
  decimals?: number;
}
export function parseLiteral(text: string): Literal | null;
export function formatValue(spec: Spec, current: Literal, value: number | boolean | string): string;
export class TweakError extends Error {
  code: string;
}
