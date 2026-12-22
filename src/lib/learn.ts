// Learn: the published cases in their order, and the features each one uses.
import { getCollection, type CollectionEntry } from 'astro:content';
import { GROUPS } from './features';

export type Case = CollectionEntry<'learn'>;
export const cases = async () => (await getCollection('learn')).sort((a, b) => a.data.order - b.data.order);
export const caseHref = (c: Case) => `/learn/${c.id}/`;

const features = new Map(GROUPS.flatMap((g) => g.features).map((f) => [f.id, f]));
export const featuresOf = (c: Case) => c.data.features.map((id) => {
  const f = features.get(id);
  if (!f) throw new Error(`learn/${c.id}: no feature "${id}" in src/lib/features.ts`);
  return f;
});
