export const safeJson = (data: unknown): string =>
  JSON.stringify(data).replace(/</g, '\\u003c');
