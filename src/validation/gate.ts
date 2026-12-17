/**
 * A widely documented pattern: never act on model output that has not passed a
 * schema; ask again a limited number of times; then hand it to a person.
 */
import { z } from 'zod';

export const Recipe = z.object({
  title: z.string().min(1),
  servings: z.number().int().positive(),
  minutes: z.number().positive(),
});

export const MAX_ATTEMPTS = 3;

export interface Attempt {
  reply: string;
  /** Empty when the reply was accepted. */
  problem: string;
}

export interface GateResult {
  attempts: Attempt[];
  outcome: 'accepted' | 'sent to a person';
}

export function check(reply: string): string {
  let data: unknown;
  try {
    data = JSON.parse(reply);
  } catch {
    return 'not valid JSON';
  }
  const parsed = Recipe.safeParse(data);
  if (parsed.success) return '';
  const issue = parsed.error.issues[0]!;
  return `${issue.path.join('.') || 'reply'}: ${issue.message}`;
}

/** `replies` stands in for the model: one scripted answer per attempt. */
export function gate(replies: readonly string[]): GateResult {
  const attempts: Attempt[] = [];
  for (const reply of replies.slice(0, MAX_ATTEMPTS)) {
    const problem = check(reply);
    attempts.push({ reply, problem });
    if (!problem) return { attempts, outcome: 'accepted' };
  }
  return { attempts, outcome: 'sent to a person' };
}
