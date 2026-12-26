import { isValidCounts, type Subject } from './attendance';

export interface AppState {
  target: number;
  subjects: Subject[];
}

// The key predates the rename to guava. Changing it would orphan saved data.
export const STORAGE_KEY = 'bunkwise:v1';
export const DEFAULT_STATE: AppState = { target: 75, subjects: [] };

export function isValidTarget(t: unknown): t is number {
  return typeof t === 'number' && Number.isInteger(t) && t >= 1 && t <= 100;
}

/** Parses untrusted JSON (localStorage or an imported file). Throws on bad data. */
export function parseState(raw: string): AppState {
  const data = JSON.parse(raw);
  if (!data || typeof data !== 'object') throw new Error('Not a guava backup file.');
  if (!isValidTarget(data.target)) throw new Error('Target must be a whole number from 1 to 100.');
  if (!Array.isArray(data.subjects)) throw new Error('Missing subjects list.');
  // Edit and delete match on id, so every subject needs its own.
  const seen = new Set<string>();
  const subjects: Subject[] = data.subjects.map((s: unknown, i: number) => {
    const o = s as Record<string, unknown>;
    if (!o || typeof o.name !== 'string' || !o.name.trim())
      throw new Error(`Subject ${i + 1} has no name.`);
    const attended = o.attended as number;
    const total = o.total as number;
    if (!isValidCounts(attended, total))
      throw new Error(`Subject "${o.name}" has invalid counts.`);
    let id = typeof o.id === 'string' && o.id ? o.id : newId();
    while (seen.has(id)) id = newId();
    seen.add(id);
    return {
      id,
      name: o.name.trim().slice(0, 60),
      attended,
      total,
    };
  });
  return { target: data.target, subjects };
}

export function load(store?: Pick<Storage, 'getItem'>): AppState {
  try {
    const raw = (store ?? localStorage).getItem(STORAGE_KEY);
    return raw ? parseState(raw) : DEFAULT_STATE;
  } catch {
    return DEFAULT_STATE;
  }
}

/** Persists state. Returns false when storage is unavailable or full (private mode, quota). */
export function save(state: AppState, store?: Pick<Storage, 'setItem'>): boolean {
  try {
    (store ?? localStorage).setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

export function newId(): string {
  return Math.random().toString(36).slice(2, 10);
}
