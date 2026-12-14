# Publishing GesSnap release notes

Starting with Build 98, use a tag like `v0.1.0-build98`. Check the Markdown file with
`node scripts/notes.mjs --check notes.md` before publishing. Use one plain-text title
and matching categories in the same order. Put installation instructions after
the list, separated by a blank line. Only the title and list are syndicated.

```markdown
## 简体中文

版本记录
- feat: 在「设置 → 通用」查看版本记录。

## English

Release history
- feat: View release history in Settings → General.
```

Use `feat`, `perf` and `fix` for new features, improvements and fixes. Publishing
or editing a stable Release refreshes `releases.json` on main. Removing a Release
retains its notes. For older tags or a failed sync, fix the Release body and run
**Actions → Release notes → Run workflow** on main. The website and app use this
archive. Downloads and signed updates are published separately.
