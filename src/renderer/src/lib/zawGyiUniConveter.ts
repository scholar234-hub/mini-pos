// utils/myanmar.ts
import Rabbit from 'rabbit-node';

// Heuristic: Check for common Zawgyi-only patterns
// e.g. "ေ" (1031) followed by "ျ" (103B) or "ြ" (103C) is invalid in Unicode storage order
// but common in Zawgyi visual order.
const ZAWGYI_REGEX = /\u1031[\u103b\u103c]/;

export function normalizeSearch(search: string): string {
  if (!search) return search;
  
  if (ZAWGYI_REGEX.test(search)) {
    return Rabbit.zg2uni(search);
  }
  return search;
}
