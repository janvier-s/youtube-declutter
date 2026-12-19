# YouTube Declutter

A personal YouTube cleanup and layout rule for the
[User JavaScript and CSS](https://chromewebstore.google.com/detail/user-javascript-and-css/nbhcbdghjpllgmfilhnhkllmkecfmpld)
browser extension (also on [Firefox](https://addons.mozilla.org/firefox/addon/user-js-and-css/)).

## What it does

- **Theater mode, full-window:** press `T` on a watch page to enter theater mode. The
  player expands to fill the viewport while YouTube's chrome gets out of the way — the
  masthead only appears on hover, and the sidebar/metadata no longer steal space from
  the video. The theater view is built to make the most of every available pixel of
  window real estate.
- **Decluttered pages:** hides the top masthead (search bar, profile icon, etc.) until
  you hover it, plus guide/sidebar extras, filter chips, ad/merch slots, and other
  distractions.
- **Fade-in content:** thumbnails and metadata fade in as they enter the viewport.
- **Tuned layout:** adjusts the watch page, player, comments, live chat, and playlist
  sizing.
- **No external scripts or libraries.**

Designed for YouTube's **dark theme**; the rule sets black page backgrounds.

## Screenshots

Captured at 1440×900 in dark theme from a logged-out session. The watch page is shown
in theater mode (`T`).

| Page | Before | After |
| --- | --- | --- |
| Home | ![Home before](screenshots/home-before.png) | ![Home after](screenshots/home-after.png) |
| Search | ![Search before](screenshots/search-before.png) | ![Search after](screenshots/search-after.png) |
| Watch (theater) | ![Watch before](screenshots/watch-before.png) | ![Watch after](screenshots/watch-after.png) |

## Install

1. Install the **User JavaScript and CSS** extension.
2. Open the extension's options page.
3. In **Storage**, use **Upload JSON** to import
   [`youtube-user-js-css.json`](youtube-user-js-css.json).
4. Add the rule and make sure its URL pattern is `https://www.youtube.com/*`.

On Chrome 138+, enable **Allow User Scripts** on the extension's details page so the
JavaScript part can run. The CSS works without it.

### Manual setup

Create a rule with URL pattern `https://www.youtube.com/*` and paste:

- [`youtube.js`](youtube.js) into the JavaScript panel
- [`youtube.css`](youtube.css) into the CSS/SCSS panel

## Using it

- Press `T` on a watch page for the full-window theater layout.
- Hover the top of the page to reveal the masthead/search bar.
- The rule is scoped to `https://www.youtube.com/*`.

## Files

- `youtube-user-js-css.json` — importable rule backup for the extension
- `youtube.js` — fade-in and lazy reveal logic
- `youtube.css` — styles

## Backups / undo

The JSON file is the full export produced by the extension. Keep a copy before
editing. To remove the rule, delete it in the extension, or import an older JSON
backup.
