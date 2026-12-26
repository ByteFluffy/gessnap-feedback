# How to snap Mac windows and set up GesSnap gestures

[简体中文](guide.zh-CN.md) · [FAQ](faq.md) · [Feedback](../README.md)

This guide covers **GesSnap 0.1.0 (Build 162)**. Check **Settings → General → Updates** to find your build. Select **Release History** to browse past changes and see which version is installed. Earlier versions may show different gesture controls.

## Install GesSnap and enable Accessibility

1. [Download the latest DMG from GitHub](https://github.com/ByteFluffy/gessnap-feedback/releases/latest). GesSnap supports macOS 13 or later on Apple silicon and Intel. Open the disk image and drag GesSnap into **Applications**.
2. Open GesSnap from **Applications**. The public installer is signed with Developer ID and notarized by Apple. Choose **Open** if prompted.
3. In **System Settings → Privacy & Security → Accessibility**, enable GesSnap so it can move and resize windows. Relaunch GesSnap if the change does not take effect.
4. Click the GesSnap icon in the menu bar and open **Settings**. Choose **General → Welcome Guide** to revisit setup.

## Gesture Quick Reference

Switch to the app you want to check. Tap and release the same Command key twice, or select **Gesture Quick Reference** from the menu bar. Search for “Left half” to see the stroke, device and trigger conditions. Click the pencil to edit that rule for the matching device and app. Opening the editor never runs the gesture. Cancel to leave the rule unchanged. If no gestures appear, check the device or app exclusion settings suggested in the panel. Press Esc or use the shortcut again to close the panel.

Under **Settings → General → Gesture Quick Reference**, record a key combination or function key, clear the shortcut or restore the default. The shortcut stays on this Mac.

## Set up snapping gestures in the Welcome Guide

If your main display has no layout, choose **Use Recommended Layout** for two equal halves or **Set Up Later**. The guide saves your choice when you finish. Reopening the guide keeps your current layout unless you pick another.

In step three, choose a mouse, a trackpad, or both, then click **Enable Selected Gestures**. Skipping adds no gestures. Existing bindings stay intact. Try these actions in a resizable Finder window.

- Hold the right mouse button and draw ‹, ›, or ↑ to snap left, snap right, or maximize.
- With a trackpad, point to a blank area of the title bar, rest two fingers until dots appear, then swipe left, right, or up.

## Pick a second window

1. Open two resizable windows on the same display, for example a browser and Notes. In **Settings → General → Drag snapping**, turn on **Choose a second window after a split-screen gesture**. This free option is off by default and applies only to this Mac.
2. Snap the browser to the left half with a mouse or trackpad gesture. If the other half is free, click Notes in the list or press ↑ or ↓ and Return.
3. Press Esc to dismiss the list without moving a second window. After placing it, undo once to restore just that window.

## Save the current desktop layout

1. Activate a Personal License and allow Accessibility. Arrange windows on one display, for example a browser on the left and Notes on the right.
2. On that display, choose **GesSnap → Save Current Desktop Layout** in the menu bar. You can also select the display under **Settings → Layouts & Desktops** and save from there.
3. Select windows and name the layout. Optionally select **Add to the top Quick Strip** or **Enable Quick Strip and add layout**, then save.
4. Next time, click the layout in the Quick Strip or select it in **Layouts & Desktops** and click **Arrange Windows**. By default, only visible windows move. To open an app as needed, enable **Launch if not running** for its zone in the layout editor.

Each save counts as one custom layout. Each window becomes a zone with an app, relative position and size. Saving leaves windows and display assignments in place and creates no workflow or window arrangement.

Window titles are omitted, so two windows from the same app may swap places. To distinguish them, select a unique title in the layout editor’s **Window** menu. Keep **Auto** for frequently changing titles.

## Pin a window preview

In the layout editor, assign an app to a zone, click the pin in its upper-right corner, then save and manually apply the layout. Allow Screen Recording when prompted. Switch to another window to see a **read-only live preview** in the original position. The original window keeps its normal stacking order.

- Click the preview to return to the original window. Right-click to stop this session. The preview pauses when the window has focus, is hidden or minimized, or leaves the current desktop.
- Pin one zone per layout. Click the pin again and save to remove it, or click another pin to switch targets. Applying an unpinned layout keeps the active preview.
- Previews require macOS 13 or later, a Personal License, Accessibility and Screen Recording. GesSnap captures only the selected window, skips the rest of the screen and audio, and saves no footage.

## Window workflows

1. Activate a Personal License and allow Accessibility. Click **+** in **Settings → Workflows** and add steps to the blank canvas. Try opening a URL, moving an app window, then switching to another app. Drag one node onto another to swap their order.
2. Preview the positions on each display, name and save the workflow, then assign a gesture or shortcut. A test run performs real actions. If you have unsaved edits, **Run Saved Version** keeps your draft intact.
3. To run the workflow when you dock your Mac, enable **Run when this display combination reconnects** in its triggers. All steps run on this Mac when the displays change to a unique match. Launching GesSnap skips this trigger. Enable it again after editing and saving steps.

**Find an old arrangement**. Go to **Workflows → Arrangements** for window arrangements and display combinations from older workspaces. **Save Display Combination** records only the layout assigned to each display. **Update from current windows** replaces the arrangement for every workflow that uses it.

**Retry unfinished steps**. If a window no longer matches, click the workflow’s eye icon to open **Run Preview**, select a replacement from the same app and click **Retry Unfinished Steps**. The choice applies only to this retry. Completed steps stay complete. If no candidates appear, reopen the window and click **Refresh windows**.

## Snap one window or arrange an external display

1. Open **Layouts & Desktops**, select a display, and choose a two-column layout.
2. In **General → Drag snapping**, check whether you need to hold a trigger key and which key is set.
3. Open a Finder window. Hold the configured key if required, drag the title bar, and release when the intended zone lights up.

To move several existing windows, choose **Arrange Windows** for that display. Selecting a layout alone changes the assignment. Repeat the setup for each connected display. See [multi-display workflows](https://gessnap.com/en/workflows/).

## Set up a mouse gesture

Open **Gestures → Mouse** and enable the device. Try a gesture under **Presets** first. For a new rule, select **Custom → Global Rules → Add Rule**. Pick an unused stroke, assign **Left half**, check the target window, and save. Over a resizable Finder window, hold the mouse button shown in the rule, draw the stroke, then release.

## Move and resize from anywhere

1. Turn on **Settings → General → Drag snapping → Move and resize from anywhere**. It is free and off by default. Try a resizable Finder window.
2. Hold Option + Command and left-drag inside the window. Release the mouse first to keep the new position. To resize, right-drag near the corner you want to move.
3. While moving the front window, add Shift and release the mouse over a highlighted zone. Release just Shift to keep moving freely. Release a move or resize key first, or press Esc, to restore the original position and size.

Click a shortcut field to change it. Snapping needs at least one extra modifier. Resetting the three fields leaves the separate title-bar drag trigger alone. You can press and drag on a trackpad. Resizing needs a device that can sustain a secondary-button drag. For conflicts, change the keys, exclude the app from window snapping under App exclusions, or turn the feature off.

**Resize or swap adjacent windows**. Align two windows side by side or one above the other on the same display, up to 16 points apart. Start within 20 points of the shared edge, away from corners. Hold the default keys ⌥⌘ and right-drag to resize both windows. To swap positions, left-drag into the other window and release when you see **Release to swap windows**. Press Esc to cancel or use **Restore previous position** afterward to undo both moves.

## Adjust volume and brightness at screen edges

1. Go to **Settings → Gestures → Hot corners → Presets**. Turn on **Adjust volume**. The first preset you enable starts listening.
2. Switch to a different app. Move to the middle of the right screen edge. When the dots light up, scroll up or down. Enable **Toggle mute** to mute or unmute with the middle mouse button in the same spot.
3. Enable **Adjust brightness** for the middle of the left edge. Your display must support system brightness control.

Under **Dot grid and haptics**, both switches start on. Change the preview delay from 0 to 500 ms. It defaults to 60 ms and never delays the action. Haptics require a compatible trackpad.

**Custom** lets you assign a click, scroll or hover to a corner or one of three sections on each edge. Displays share the same rules. Keep shared edges clear for moving between displays. [Read the screen edge guide](https://gessnap.com/en/guide/mac-hot-corners/).

## Customize mouse wheel scrolling

1. Open **Settings → Scrolling** and turn on **Enable mouse wheel processing**. It is off by default. To reverse only up and down, turn on **Reverse vertical direction** and leave the horizontal direction unchanged.
2. Under **Defaults**, adjust speed from 0.2× to 5×. Turn on **Smooth scrolling** to choose Quick, Balanced, or Soft. Scroll over the scale to preview the result. Trackpad and continuous scrolling keep their system behavior.
3. By default, hold any of ⌘, ⌥, ⌃, or ⇧ to pause and release to resume. Click **Pause keys** to record a different shortcut.

Global settings are free. With a Personal License, choose **Add app** at the bottom of the list to customize speed, direction, and smoothness. For example, enable smooth scrolling in your browser and turn off **Enable for this app** in your editor to keep system scrolling there. GesSnap uses the window under the pointer and falls back to the frontmost app.

## Use the trackpad dot grid

In **Gestures → Trackpad**, enable the device and pick a swipe or drawing rule. Place the specified number of fingers on the trackpad and pause. **Wait for the dots**, swipe or draw, then lift your fingers. In the trackpad controls, you can set the hold time from 150 to 1,000 ms in 50 ms increments and adjust swipe sensitivity.

To move a window, point at a movable window first. To open an app, try a global rule on an empty desktop. If macOS also switches desktops, see [trackpad conflicts](faq.md#why-does-a-trackpad-gesture-also-switch-desktops).

## Add a shortcut or back up your setup

- In **Settings → Shortcuts**, click an action icon. Choose **Apply layout** and a layout thumbnail to arrange several windows, or **Pick zone** and a zone on the main display to move one window. If no zones appear, assign a layout to the main display first.
- Click **Record Shortcut** and press a key combination. Press Esc or click again to cancel. Before trying **Move right** or another direction, use a shortcut to move the window to a specific zone.
- You can also click **Add recommended shortcuts**. If you already have shortcuts, click **View recommended set** to preview the list. Confirming replaces all existing shortcuts.
- Choose **Backup & Restore → Export Settings** to save a local backup. Use **Import Settings** to restore it. A full restore replaces the current configuration, so export the destination Mac’s settings first and review the import preview. Keep backups private because they can contain app names, paths, and window matching rules.

## Back up and restore with iCloud

1. Open **Settings → Backup & Restore**. For a first try, select only **General Preferences**. This covers gesture hints, action hints and overlay animations. You can also choose themes, layouts and arrangements, gestures and shortcuts, or workflows. Display assignments stay on the original Mac.
2. Click **Preview Upload** to compare counts on this Mac and in your private iCloud account. **Upload to iCloud** replaces only the selected categories. Cancel to leave the backup unchanged. Choosing categories does not turn on automatic sync.
3. On another Mac signed in to the same iCloud account, click **Preview Restore**. Select the categories to restore. Review additions, replacements and skipped items. Match displays and windows on this Mac if prompted, then click **Confirm restore**.
4. GesSnap backs up your local configuration before applying changes. Selected colors and preferences replace current values. Items with matching IDs keep their local version. Review new gesture rules and shortcuts before enabling them.

Review layout and workflow names for personal details before uploading. Custom strokes, scripts, menu actions and workflows that depend on URLs, file paths or window titles are skipped. Keep a separate local backup for a full configuration restore.

For saved arrangements, license limits, and moving to another Mac, see the [FAQ](faq.md).
