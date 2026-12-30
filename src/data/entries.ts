import {usePluginData} from '@docusaurus/useGlobalData';
import {areas, engine, type Feature} from './status';

// What an entry changed, from "changes" in its front matter. The worklog list, the front page, the entry and Status all read it.
// area: an area id from status.ts, or "behind" for things a player never sees.
// text: what is so after the entry, in the words of a player. was: how it was before, only if the entry says so.
// rows: the rows of Status it is about, word for word. The build fails if a row has been renamed.
export type Change = {area: string; text: string; was?: string; rows?: string[]};
export type Entry = {title: string; description: string; slug: string; date: string; changes: Change[]};

export const parts = [...areas.map((a) => ({id: a.id, title: a.title})), {id: 'behind', title: 'Behind the scenes'}];

const features = new Map([...areas.flatMap((a) => a.features), ...engine].map((f) => [f.text, f]));

export function rowsOf(change: Change): Feature[] {
  if (!parts.some((p) => p.id === change.area)) throw new Error(`Worklog: no area "${change.area}" in src/data/status.ts`);
  return (change.rows ?? []).map((text) => {
    const row = features.get(text);
    if (!row) throw new Error(`Worklog: no row "${text}" in src/data/status.ts`);
    return row;
  });
}

// The weakest row decides, so a line never looks better than Status does.
export function levelOf(change: Change): Feature['level'] | undefined {
  const levels = rowsOf(change).map((r) => r.level);
  return (['not', 'fake', 'game'] as const).find((l) => levels.includes(l));
}

// Newest first.
export function useEntries(): Entry[] {
  const {posts} = usePluginData('latest-posts') as {posts: Entry[]};
  return [...posts].sort((a, b) => b.date.localeCompare(a.date));
}

export const monthOf = (iso: string) => iso.slice(0, 7);

export const date = (iso: string, options: Intl.DateTimeFormatOptions) =>
  new Date(iso).toLocaleDateString('en-GB', {...options, timeZone: 'UTC'});
