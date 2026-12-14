import { readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const labels = {
  zh: { feat: '新增', perf: '优化', fix: '修复' },
  en: { feat: 'New', perf: 'Improved', fix: 'Fixed' },
};

function parseNotes(body) {
  const notes = {};
  let categories;
  for (const section of body.split(/^##\s+/m).slice(1)) {
    const [heading, title, ...lines] = section.split(/\r?\n/).map(s => s.trim()).filter(Boolean);
    const locale = { '简体中文': 'zh', English: 'en' }[heading];
    if (!Object.hasOwn(labels, locale)) continue;
    if (notes[locale] || !title || title.startsWith('-')) throw Error('Expected one title per language');
    const kinds = [];
    const points = [];
    for (const line of lines) {
      if (!line.startsWith('-')) break;
      const match = /^- (feat|perf|fix):\s*(.+)$/.exec(line);
      if (!match) throw Error('Use - feat: …, - perf: … or - fix: …');
      kinds.push(match[1]);
      points.push(labels[locale][match[1]] + ' · ' + match[2]);
    }
    if (!points.length || (categories && categories !== kinds.join())) throw Error('Match categories and order in both languages');
    categories = kinds.join();
    notes[locale] = { title, points };
  }
  if (!notes.zh || !notes.en) throw Error('Both ## 简体中文 and ## English are required');
  return notes;
}

export function archive(previous, releases) {
  const index = new Map(previous.map(entry => [entry.build, entry]));
  for (const release of releases) {
    const match = /^v(\d+\.\d+\.\d+)-build([1-9]\d*)$/.exec(release.tag_name);
    // Older builds predate the bilingual template and live in the website archive.
    if (!match || release.draft || release.prerelease || Number(match[2]) < 98) continue;
    const build = Number(match[2]);
    const date = new Date(Date.parse(release.published_at) + 8 * 3600000).toISOString().slice(0, 10);
    if (index.has(build) && index.get(build).version !== match[1]) throw Error('Duplicate build ' + build);
    index.set(build, { version: match[1], build, date, notes: parseNotes(release.body) });
  }
  return [...index.values()].sort((a, b) => b.build - a.build);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  if (process.argv[2] === '--check') {
    parseNotes(readFileSync(process.argv[3], 'utf8'));
  } else {
    const previous = JSON.parse(readFileSync('releases.json', 'utf8'));
    const releases = JSON.parse(readFileSync(0, 'utf8')).flat();
    writeFileSync('releases.json', JSON.stringify(archive(previous, releases), null, 2) + '\n');
  }
}
