import { getCollection } from 'astro:content';
import { software } from './software';
import { talks } from './talks';

/* One list behind the home page and the index: projects with a page here,
   projects that live on GitHub, and recorded talks. */
export type Entry = { title: string; group: string; date: string; href: string; summary: string };

export const TALKS = 'Recorded on the Absolute Tech net';
export const groups = ['Radio', 'Systems', 'Software', TALKS];

const groupFor = {
  radio: 'Radio',
  homelab: 'Systems',
  'business-systems': 'Systems',
  'ai-tooling': 'Software',
  utilities: 'Software',
} as const;

export const iso = (d: Date) => d.toISOString().slice(0, 10);

export async function getEntries(): Promise<Entry[]> {
  // An archived project stays listed only if it has a page worth reading.
  const projects = await getCollection('projects', ({ data }) => data.caseStudy || data.status !== 'archived');
  const own = projects
    .sort((a, b) => a.data.order - b.data.order)
    .map(({ id, data }) => {
      const href = data.caseStudy ? `/projects/${id}/` : data.repo;
      if (!href) throw new Error(`${id} has no page and no repo, so there is nothing to link to`);
      return {
        title: data.title,
        group: groupFor[data.cluster],
        date: iso(data.updated),
        href,
        summary: data.summary + (data.status === 'archived' ? '. Archived' : ''),
      };
    });
  const recorded = talks.flatMap(({ title, date, summary, recordingUrl }) =>
    recordingUrl ? [{ title, group: TALKS, date, href: recordingUrl, summary }] : [],
  );
  return [...own, ...software, ...recorded].sort((a, b) => b.date.localeCompare(a.date));
}
