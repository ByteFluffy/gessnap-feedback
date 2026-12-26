# GesSnap FAQ — Mac window snapping, gestures, and licenses

[简体中文](faq.zh-CN.md) · [User guide](guide.md) · [Feedback](../README.md)

These answers cover GesSnap 0.1.0 (Build 162). If the controls look different, check **Settings → General → Updates** and compare your build with the [latest GitHub release](https://github.com/ByteFluffy/gessnap-feedback/releases/latest).

## Why does double-tapping Command do nothing?

Press and release the same Command key twice without typing, clicking or scrolling in between. Check Accessibility and the shortcut in **Settings → General → Gesture Quick Reference**. You can also use the [menu bar](guide.md#gesture-quick-reference). For missing gestures, check the device switch and app exclusions.

## Why is there no second-window suggestion?

Enable [second-window suggestions](guide.md#pick-a-second-window), then use a mouse or trackpad gesture to snap left or right. Keyboard shortcuts, title-bar drags and workflows skip this prompt. It also stays hidden when another window fits the opposite half or no eligible window is available on that display. Windows from the same app with identical titles are omitted. If a candidate moves, closes or changes title, repeat the gesture.

## Why is a workflow unavailable or only partly complete?

Workflows require a Personal License and Accessibility. Hover over a disabled Run button to see why. Check that the target display is connected, the file still exists and the app is installed. An Open App step can launch an app that is not running.

Global actions run without pop-up reports. In **Settings → Workflows**, click the eye icon and hover over **Incomplete** for details. If a window in an older arrangement no longer matches, [choose a replacement and retry](guide.md#window-workflows).

## Why does the window return to its original position?

Hold the modifiers until you release the mouse. Releasing a shortcut key first cancels the move or resize. If the window never moves, check the switch under General, Accessibility access and app exclusions. Try a regular Finder window outside full screen. Some windows have a fixed size. A two-finger tap cannot sustain a drag, so try a mouse for resizing.

## Why is drag snapping not working on my Mac?

Try a resizable Finder window first. Check **General → Drag snapping** for a required trigger key and **Layouts & Desktops** for the layout assigned to that screen. Drag the title bar until a zone lights up, then release.

If no app responds, check GesSnap under **System Settings → Privacy & Security → Accessibility**. After an update, make sure access is enabled for the copy you launched, then reopen GesSnap. If only one app fails, check **App Exclusions**. Some windows enforce a minimum size or block resizing. See [setup and permissions](https://gessnap.com/en/guide/).

## Why does a trackpad gesture also switch desktops?

macOS and GesSnap can both respond to the same swipe. Compare your rule with **System Settings → Trackpad → More Gestures**. Try another finger count or direction in GesSnap, and wait for the dots before swiping. See the [Mac trackpad gesture guide](https://gessnap.com/en/guide/mac-trackpad-gestures/).

## Why do the dots appear but the volume stays the same?

Faint dots preview a nearby rule. Switch away from GesSnap, then move to the middle of the right edge until the dots light up. Check **Adjust volume**, Accessibility permission, app exclusions and any per-app rules. Try an outside edge, away from the boundary between screens.

## Why does the preview work but scrolling in an app stays the same?

The preview works independently. Check **Enable mouse wheel processing** and Accessibility access, release any pause keys, then check app exclusions and settings for the app under the pointer. Some mouse drivers send continuous scrolling events, which GesSnap passes through unchanged. When reporting an issue, include the mouse model, affected app, and how scrolling differs from the preview.

## Why does my mouse gesture work in only one app?

In **Gestures → Mouse**, check the button, modifiers, and whether the rule is global or app-specific. Check **App Exclusions** and the rule’s target window. A gesture can act on the window under the pointer even when another app is active. See [how to set up a mouse gesture](guide.md#set-up-a-mouse-gesture).

## Why did my external display layout change without moving windows?

Selecting a layout assigns zones to that screen. Click **Arrange Windows** to move existing windows. After reconnecting a display, check the selected screen and its layout before arranging again. A Mac with two monitors still uses just one activation. See [multi-display workflows](https://gessnap.com/en/workflows/).

## Should I save a layout, a display combination or a workflow?

- To put your browser and Notes back side by side, [save the current desktop layout](guide.md#save-the-current-desktop-layout). This remembers app zones on one display. It cannot restore web pages or documents.
- To remember which layout belongs on each display, save a display combination under **Workflows → Arrangements**. Window arrangements from older workspaces also live here. Open matching windows before restoring them.
- To open a URL, move a window and switch apps in order, [create a workflow](guide.md#window-workflows).

## Why is my saved layout disabled?

Show the apps on the current desktop and restore minimized windows. If no bound app has a usable window and none can launch automatically, Arrange Windows and that Quick Strip item are disabled. You can still arrange a subset of available windows. Automatic launch only applies to apps that are not running.

## Why doesn't the pin keep the original window on top?

The pin shows a [read-only live preview](guide.md#pin-a-window-preview). Assign the app, save the layout, make all bound windows available, then manually arrange them and switch to another window. If the preview is missing, check GesSnap’s Accessibility and Screen Recording permissions in **System Settings → Privacy & Security**. Reopen GesSnap if prompted and apply the layout again. Ordinary snapping needs no Screen Recording permission.

## Why did iCloud skip some settings?

Check that both Macs use the same iCloud account. [Preview Upload](guide.md#back-up-and-restore-with-icloud) shows what can move. When a category has no transferable items on this Mac but has data in iCloud, **Keep in iCloud** protects that copy. If your account, backup or local settings change, open a fresh preview. Device-specific shortcuts and the second-window suggestion switch stay on this Mac.

## Which features are free?

| Task | Free | Personal License adds |
| --- | --- | --- |
| Arrange windows | Second-window suggestions, seven editable built-in layouts, one additional custom layout, and unlimited displays | Unlimited custom layouts, saving the current desktop layout, app and window-title bindings, and pinned read-only previews |
| Move and resize from anywhere | Move, resize, swap adjacent windows, snap and customize keys | Same as Free |
| Hot corners and screen edges | Global rules, app exclusions, dot grid and haptics | Different actions for each app |
| Mouse wheel | Global speed, smoothness, direction, pause keys, and preview | Per-app speed, direction, and smoothing |
| Use gestures | Unlimited global mouse and trackpad rules, including opening multiple apps, files, or URLs in one action | Per-app rules, restoring arrangements, and visual workflows |
| Manage multiple screens | Assign layouts per display and arrange open windows | Saving display combinations, updating arrangements, running workflows on display changes, and workspace package import/export |

You can also send shortcuts, choose menu items, and set a custom window position with a free gesture rule. Global shortcuts, app exclusions, appearance settings, the notch quick strip, manual empty-desktop cleanup, and full local backup and restore are free. A shortcut still needs access to the action it calls. Adding layouts through a separate import or merge counts toward the free limit. Manual iCloud backup and restore are also free. The same layout limits and Personal License requirements apply after restoring. Backups do not transfer licenses or sync changes automatically.

## What happens when I click a lock?

You can view prices, enter an existing key, or cancel. Viewing prices opens the website. After activation, return to the draft and repeat the action when ready.

## Which Personal License do I need?

Choose the number of Macs you personally use at the same time. The one-, two-, and three-Mac options include the same features. The one-time purchase includes 1.x updates. See [prices by Mac count](https://gessnap.com/en/pricing/) and [purchase terms](https://gessnap.com/en/terms/).

## How do I unlink my old Mac and activate a new one?

On the old Mac, open **Settings → General → GesSnap Personal License → Unlink This Mac**. After confirmation, use **Activate License** in the menu bar on the new Mac. If you need the key again, check your Creem purchase email or Afdian private messages.

If the old Mac is inaccessible or you need more activations, use [license recovery](https://gessnap.com/en/pricing/#license-recovery) or email [support@gessnap.com](mailto:support@gessnap.com) with your order ID. Buying again creates a separate license. Never post your key, receipt, or order details in a public issue.
