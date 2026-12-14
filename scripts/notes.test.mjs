import test from 'node:test';
import assert from 'node:assert/strict';
import { archive } from './notes.mjs';

const release = {
  tag_name: 'v0.1.0-build98', published_at: '2026-12-13T17:00:00Z',
  body: '## 简体中文\r\n\r\n更新\r\n- feat: 新功能\n- fix: 问题\n\n安装说明\n## English\nChanges\n- feat: Added\n- fix: Fixed\n\nSetup',
};
test('publish, edit and retain removed releases, newest build first', () => {
  const initial = archive([], [release, { ...release, tag_name: 'v0.1.0-build99' }]);
  assert.deepEqual(initial.map(entry => entry.build), [99, 98]);
  const edited = archive(initial, [{ ...release, body: release.body.replace('Added', 'New') }]);
  assert.equal(edited.length, 2);
  assert.deepEqual(edited[1], { version: '0.1.0', build: 98, date: '2026-12-14', notes: {
    zh: { title: '更新', points: ['新增 · 新功能', '修复 · 问题'] },
    en: { title: 'Changes', points: ['New · New', 'Fixed · Fixed'] },
  } });
  assert.deepEqual(archive(edited, []), edited);
});
test('ignore draft, test and old releases, reject incomplete or inconsistent translations', () => {
  assert.deepEqual(archive([], [{...release,draft:true},{...release,prerelease:true},{tag_name:'test'},{tag_name:'v0.1.0-build97'}]), []);
  for (const body of ['', release.body.split('## English')[0], release.body.replace('fix: Fixed','perf: Fixed'), release.body.replace('feat: Added','feat: '), release.body.replace('## English','## 简体中文')]) {
    assert.throws(() => archive([], [{ ...release, body }]));
  }
});
