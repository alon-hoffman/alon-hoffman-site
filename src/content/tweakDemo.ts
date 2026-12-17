import physics from '../vendor/lets-tweak/physics.js?raw';
import definition from '../vendor/lets-tweak/arcade.definition.json';
import type { ParamHint } from '../tweak/session';

const SHOWN = ['gravity', 'bounce', 'speed', 'trail', 'color'];

export const TWEAK_REQUEST = definition.scope;
export const TWEAK_FILES: Record<string, string> = { 'src/physics.js': physics.replace(/\r\n/g, '\n') };
export const TWEAK_HINTS: ParamHint[] = definition.params.filter((p) => SHOWN.includes(p.id));
