import { getCollection } from 'astro:content';

// Drafts show while you run `npm run dev` but never on the live site.
const visible = ({ data }: { data: { draft: boolean } }) => import.meta.env.DEV || !data.draft;

export async function getLabs() {
  return (await getCollection('labs', visible)).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}
export async function getPosts() {
  return (await getCollection('posts', visible)).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}
export async function getToolkit() {
  return (await getCollection('toolkit', visible)).sort((a, b) => a.data.order - b.data.order);
}
export function fmtDate(d: Date) {
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' });
}
export const pad = (n: number) => String(n).padStart(2, '0');
