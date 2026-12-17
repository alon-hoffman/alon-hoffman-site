import { describe, expect, it } from 'vitest';
import { assertPdf, exportUrl, parseDocId } from '../scripts/cv-source.mjs';

const id = '1Ug4iB99piv9MuTKwNZ_pxG0qOsXz05cJuNVfAxrNy4c';

describe('cv source', () => {
  it('accepts a bare id or a full Docs URL', () => {
    expect(parseDocId(id)).toBe(id);
    expect(parseDocId(`https://docs.google.com/document/d/${id}/edit?tab=t.0`)).toBe(id);
  });
  it('rejects the placeholder', () => {
    expect(() => parseDocId('paste the public CV Doc link here')).toThrow();
  });
  it('builds a PDF export url', () => {
    expect(exportUrl(id)).toBe(`https://docs.google.com/document/d/${id}/export?format=pdf`);
  });
  it('refuses an HTML sign-in page or a tiny file', () => {
    expect(() => assertPdf(new TextEncoder().encode('<!doctype html>'.padEnd(5000)))).toThrow(/PDF/);
    expect(() => assertPdf(new TextEncoder().encode('%PDF-1.4'))).toThrow(/small/);
  });
  it('accepts a real-looking PDF', () => {
    expect(() => assertPdf(new TextEncoder().encode('%PDF-1.7'.padEnd(5000)))).not.toThrow();
  });
});
