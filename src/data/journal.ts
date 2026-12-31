import { getCollection } from 'astro:content';
import { showSamples } from './draft';

/* The character sheet. A blank line is left off the live page. */
export const character: { label: string; value: string }[] = [
  { label: 'Name', value: '' },
  { label: 'Race', value: '' },
  { label: 'Level', value: '' },
  { label: 'Mod list', value: '' },
];

/* Newest first, by the day it was played. */
export async function getJournal() {
  const entries = await getCollection('journal', ({ data }) => showSamples || !data.sample);
  return entries.sort((a, b) => b.data.played.valueOf() - a.data.played.valueOf());
}
