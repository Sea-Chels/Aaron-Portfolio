export class MissingValueError extends Error {
  constructor(what) {
    super(`Missing ${what}`);
    this.name = 'MissingValueError';
  }
}

export function must(value, what) {
  if (value === undefined || value === null) throw new MissingValueError(what);
  return value;
}
