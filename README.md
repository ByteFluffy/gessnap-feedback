# GesSnap Feedback

Welcome to the official public feedback repository for **GesSnap**, a native macOS window management and mouse/trackpad gesture utility. Use GitHub Issues to report bugs, share performance findings, or suggest new features.

> [!NOTE]
> GesSnap is closed-source software. This repository is used strictly for public releases, issue tracking, and user feedback.

## Quick Links

| Resource | Link |
| :--- | :--- |
| 🌐 **Official Website** | [gessnap.com](https://gessnap.com) |
| 📦 **Download & Releases** | [Download GesSnap](https://gessnap.com/en/download/) · [Latest GitHub Release](https://github.com/ByteFluffy/gessnap-feedback/releases/latest) |
| 📖 **Setup & Permissions** | [Setup & Permissions Guide](https://gessnap.com/en/guide/) |
| 📝 **Changelog** | [Release Notes](https://gessnap.com/en/changelog/) |
| 🐛 **Report a Bug** | [New Bug Report](https://github.com/ByteFluffy/gessnap-feedback/issues/new?template=bug_report.yml) |
| 💡 **Request a Feature** | [New Feature Request](https://github.com/ByteFluffy/gessnap-feedback/issues/new?template=feature_request.yml) |
| ❓ **Ask a Question** | [Usage Question](https://github.com/ByteFluffy/gessnap-feedback/issues/new?template=question.yml) |
| 📧 **Email Support** | [support@gessnap.com](mailto:support@gessnap.com) |

## Quick Troubleshooting

- **First launch ("damaged" or "unidentified developer")**: Early builds use ad-hoc signing (not notarized yet). Open GesSnap via **System Settings → Privacy & Security → Open Anyway**, or run `xattr -cr /Applications/GesSnap.app` in Terminal. See the [Setup & Permissions Guide](https://gessnap.com/en/guide/) for step-by-step instructions.
- **Gestures or snapping stop working after an update**: Remove or toggle off GesSnap in **System Settings → Privacy & Security → Accessibility**, re-add or re-enable it, and relaunch GesSnap.

## Before Opening an Issue

1. **Search existing issues first**: Check whether a similar bug or request has already been filed, and add a reaction (👍) or extra context there.
2. **Keep one topic per issue**: Avoid mixing unrelated bugs or feature requests in a single thread.
3. **Include basic environment details**:
   - GesSnap version and build number (for example, `0.1.0 (77)`, shown at the bottom of the Settings sidebar or in App Info)
   - macOS version and Mac chip (`Apple Silicon` / `Intel`)
   - Accessibility permission status and display setup (single built-in display / notch / multi-display)
   - Screenshots or a short screen recording for window snapping, workspace, or gesture issues (issues are public — please blur or remove sensitive information)

## Privacy, Terms & Security

- [Privacy Policy](https://gessnap.com/en/privacy/)
- [Terms of Use & Refunds](https://gessnap.com/en/terms/)
- [Security Policy](./SECURITY.md) — please report security or privacy vulnerabilities privately to [support@gessnap.com](mailto:support@gessnap.com) instead of opening a public issue.
