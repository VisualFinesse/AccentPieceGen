export interface Rng {
  next(): number;
  nextInt(maxExclusive: number): number;
}

export function seedToU32(seed: number | string): number {
  const source = String(seed);
  let hash = 2166136261;
  for (let i = 0; i < source.length; i += 1) {
    hash ^= source.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

export function createRng(seed: number | string): Rng {
  let state = seedToU32(seed) || 1;
  return {
    next() {
      state = (Math.imul(1664525, state) + 1013904223) >>> 0;
      return state / 0x100000000;
    },
    nextInt(maxExclusive: number) {
      if (maxExclusive <= 0) {
        return 0;
      }
      return Math.floor(this.next() * maxExclusive);
    },
  };
}
