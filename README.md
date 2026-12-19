# YouTube Declutter

A personal YouTube cleanup and layout rule for the
[User JavaScript and CSS](https://chromewebstore.google.com/detail/user-javascript-and-css/nbhcbdghjpllgmfilhnhkllmkecfmpld)
browser extension (also on [Firefox](https://addons.mozilla.org/firefox/addon/user-js-and-css/)).

## What it does

- Declutters YouTube: hides the top masthead (search bar, profile icon, etc) until hovered, guide/sidebar extras,
  chips, ads/merch slots, and other distractions.
- Fades thumbnails and metadata in as they enter the viewport.
- Adjusts the watch page layout, player, comments, live chat and playlist sizing.
- Uses no external scripts or libraries.

## Screenshots

Captured at 1440×900 in dark theme from a logged-out session. The watch page uses
theater mode (`T`).

| Page | Before | After |
| --- | --- | --- |
| Home | ![Home before](screenshots/home-before.png) | ![Home after](screenshots/home-after.png) |
| Search | ![Search before](screenshots/search-before.png) | ![Search after](screenshots/search-after.png) |
| Watch (theater) | ![Watch before](screenshots/watch-before.png) | ![Watch after](screenshots/watch-after.png) |

## Install

1. Install the **User JavaScript and CSS** extension.
2. Open the extension's options page.
3. Go to **Storage / Download JSON / Upload JSON** and import
   [`youtube-user-js-css.json`](youtube-user-js-css.json).
4. Add the rule and make sure its URL pattern is `https://www.youtube.com/*`.

On Chrome 138+, enable **Allow User Scripts** on the extension's details page
so the JavaScript part can run. The CSS works without it.

### Manual setup

Create a rule with URL pattern `https://www.youtube.com/*` and paste:

- [`youtube.js`](youtube.js) into the JavaScript panel
- [`youtube.css`](youtube.css) into the CSS/SCSS panel

## Files

- `youtube-user-js-css.json` — importable rule backup for the extension
- `youtube.js` — fade-in and lazy reveal logic
- `youtube.css` — styles

## Backups / undo

The JSON file is the full export produced by the extension. Keep a copy before
editing. To remove the rule, delete it in the extension, or import an older JSON
backup.
