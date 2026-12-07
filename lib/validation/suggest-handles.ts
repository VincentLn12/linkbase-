import { handleSchema } from './handle';

const MAX_BASE_LENGTH = 20;

/**
 * Up to three handle ideas built from what the user typed or their name. Each one
 * passes handleSchema; availability is checked when the user picks one.
 */
export function suggestHandles(seed: string): string[] {
  const base = seed
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^a-z0-9]/g, '')
    .slice(0, MAX_BASE_LENGTH);

  if (base.length < 2) {
    return [];
  }

  const ideas = [`${base}-creates`, `${base}_studio`, `its${base}`];
  return ideas.filter((idea) => handleSchema.safeParse(idea).success);
}
