# How to snap Mac windows and set up GesSnap gestures

[简体中文](guide.zh-CN.md) · [FAQ](faq.md) · [Feedback](../README.md)

This guide covers **GesSnap 0.1.0 (Build 149)**. Check **Settings → General → Updates** to find your build. Select **Release History** to browse past changes and see which version is installed. Earlier versions may show different gesture controls.

## Install GesSnap and enable Accessibility

1. [Download the latest DMG from GitHub](https://github.com/ByteFluffy/gessnap-feedback/releases/latest). GesSnap supports macOS 13 or later on Apple silicon and Intel. Open the disk image and drag GesSnap into **Applications**.
2. Open GesSnap from **Applications**. The public installer is signed with Developer ID and notarized by Apple. Choose **Open** if prompted.
3. In **System Settings → Privacy & Security → Accessibility**, enable GesSnap so it can move and resize windows. Relaunch GesSnap if the change does not take effect.
4. Click the GesSnap icon in the menu bar and open **Settings**. Choose **General → Welcome Guide** to revisit setup.

## Gesture Quick Reference

Switch to the app you want to check. Tap and release the same Command key twice, or select **Gesture Quick Reference** from the menu bar. Search for “Left half” to see the stroke, device and trigger conditions. Looking up a gesture never runs it. Press Esc or use the shortcut again to close the panel.

Under **Settings → General → Gesture Quick Reference**, record a key combination or function key, clear the shortcut or restore the default. The shortcut stays on this Mac.

## Set up snapping gestures in the Welcome Guide

In step three, choose a mouse, a trackpad, or both, then click **Enable Selected Gestures**. Skipping adds no gestures. Existing bindings stay intact. Try these actions in a resizable Finder window.

- Hold the right mouse button and draw ‹, ›, or ↑ to snap left, snap right, or maximize.
- With a trackpad, point to a blank area of the title bar, rest two fingers until dots appear, then swipe left, right, or up.

## Window workflows

1. Activate a Personal License and enable Accessibility. Put a browser on the left and a notes window on the right. Click GesSnap in the menu bar and choose **Create Workflow from Current Windows**.
2. Select both windows and click **Create Draft**. Under **Settings → Workflows**, drag one node onto another to swap their order. Check each display preview and the app that should receive focus.
3. Name and save the workflow, then assign a shortcut or gesture. Move the windows and run it to check the result. A test run performs the actions.
4. If a window is missing, reconnect its display, open the window and click **Refresh windows**. For a title mismatch or multiple matches, click **Choose for this retry**, pick a window from the same app and retry. Completed zones stay in place and the saved arrangement stays intact. Workflows do not back up document contents.

**Browser titles keep changing?** When capturing a single window from an app, select **Match by app**. GesSnap moves it automatically only when that app has exactly one visible window. Existing arrangements keep their matching rules.

**One gesture for your laptop and desk**. Save separate arrangements with and without the external display. In the step that restores windows, enable **By display** and select both arrangements. GesSnap matches the saved display combination or, if none was specified, the displays used in the arrangement. If both or neither match, choose the arrangements again.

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

- In **Shortcuts**, choose a target and record a key combination. To target a specific zone, assign a layout to your main display first.
- Use **Import/Export** to save a local backup. A full restore replaces the current configuration, so export the destination Mac’s settings first and review the import preview. Keep backups private because they can contain app names, paths, and window matching rules.

For workspace snapshots, license limits, and moving to another Mac, see the [FAQ](faq.md).
