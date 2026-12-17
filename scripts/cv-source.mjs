// Pure helpers for fetching the public CV from Google Docs.
const ID_PATTERN = /^[A-Za-z0-9_-]{20,}$/;

/** Accepts a bare document id or a docs.google.com URL and returns the id. */
export function parseDocId(input) {
  const value = String(input ?? '').trim();
  const fromUrl = /\/document\/d\/([A-Za-z0-9_-]+)/.exec(value);
  const id = fromUrl ? fromUrl[1] : value;
  if (!ID_PATTERN.test(id)) throw new Error('cv/source.json: "docId" is not a Google Doc id yet.');
  return id;
}

export function exportUrl(docId) {
  return `https://docs.google.com/document/d/${parseDocId(docId)}/export?format=pdf`;
}

/** Throws unless the bytes are a real PDF (a private Doc answers with an HTML sign-in page). */
export function assertPdf(bytes) {
  const head = Buffer.from(bytes.subarray(0, 5)).toString('latin1');
  if (head !== '%PDF-') {
    throw new Error('Google did not return a PDF. Share the public CV Doc as "Anyone with the link can view".');
  }
  if (bytes.length < 2000) throw new Error('The downloaded PDF is suspiciously small; refusing to use it.');
}
