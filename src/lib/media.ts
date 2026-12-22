// The promo videos of Learn and the blog, one folder each: public/media/learn/<slug>/ with <slug>.mp4 (and .webm),
// <slug>-poster.jpg, <slug>.en.vtt and <slug>.media.json, which the recorder writes. The files carry ?v=<hash>.
import fs from 'node:fs';
import path from 'node:path';
import { SITE } from './site';

interface File { name: string; bytes: number; sha256: string; duration?: number; transcript?: string }
interface Manifest { release: string; recordedOn: string; files: File[] }

export function videoOf(slug: string) {
  const manifest = path.resolve('public/media/learn', slug, `${slug}.media.json`);
  if (!fs.existsSync(manifest)) return undefined;
  const m = JSON.parse(fs.readFileSync(manifest, 'utf8')) as Manifest;
  const find = (name: string) => m.files.find((f) => f.name === name);
  const need = (name: string) => {
    const f = find(name);
    if (!f) throw new Error(`${manifest}: no ${name}`);
    return f;
  };
  const href = (f: File) => `/media/learn/${slug}/${f.name}?v=${f.sha256.slice(0, 12)}`;
  const mp4 = need(`${slug}.mp4`);
  const webm = find(`${slug}.webm`);
  if (!mp4.duration || !mp4.transcript) throw new Error(`${manifest}: ${mp4.name} needs a duration and a transcript`);
  return {
    mp4: href(mp4), webm: webm && href(webm), poster: href(need(`${slug}-poster.jpg`)), captions: href(need(`${slug}.en.vtt`)),
    duration: mp4.duration, transcript: mp4.transcript, release: m.release, recordedOn: m.recordedOn,
  };
}

/** What search engines read about a page's video (schema.org). */
export function videoObject(slug: string, name: string, description: string) {
  const v = videoOf(slug);
  return v && { '@type': 'VideoObject', name, description, thumbnailUrl: `${SITE.url}${v.poster}`, contentUrl: `${SITE.url}${v.mp4}`, uploadDate: `${v.recordedOn}T00:00:00Z`, duration: `PT${Math.round(v.duration)}S`, transcript: v.transcript };
}
