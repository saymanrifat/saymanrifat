import { getCollection } from 'astro:content';
export async function posts() {
  return (await getCollection('writing')).sort((a, b) => b.data.date.localeCompare(a.data.date));
}
export function dateLabel(date: string, full = false) {
  return new Date(date).toLocaleDateString('en-US', {
    timeZone: 'UTC',
    month: full ? 'long' : 'short',
    day: full ? 'numeric' : undefined,
    year: 'numeric',
  });
}
export async function projects() {
  return (await getCollection('work')).sort((a, b) => a.data.order - b.data.order);
}
export function minutes(body = '') {
  return Math.max(1, Math.ceil(body.trim().split(/\s+/).length / 220));
}
