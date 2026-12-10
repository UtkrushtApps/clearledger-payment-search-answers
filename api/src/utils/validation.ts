import { HttpError } from './httpErrors.js';

export function requiredSingleText(value: unknown, name: string): string {
  if (typeof value !== 'string') {
    throw new HttpError(400, 'INVALID_QUERY', `${name} must be text`);
  }
  return value.trim();
}

export function limitedSingleText(value: unknown, name: string, maximumLength: number): string {
  const parsed = requiredSingleText(value, name);
  if (parsed.length > maximumLength) {
    throw new HttpError(
      400,
      'INVALID_QUERY',
      `${name} must contain at most ${maximumLength} characters`
    );
  }
  return parsed;
}

export function positiveInteger(value: unknown, name: string): number {
  if (typeof value !== 'string' || !/^[1-9]\d*$/.test(value)) {
    throw new HttpError(400, 'INVALID_QUERY', `${name} must be a positive whole number`);
  }

  const parsed = Number(value);
  if (!Number.isSafeInteger(parsed)) {
    throw new HttpError(400, 'INVALID_QUERY', `${name} must be a positive whole number`);
  }
  return parsed;
}

export function boundedPositiveInteger(value: unknown, name: string, maximum: number): number {
  const parsed = positiveInteger(value, name);
  if (parsed > maximum) {
    throw new HttpError(400, 'INVALID_QUERY', `${name} must not exceed ${maximum}`);
  }
  return parsed;
}
