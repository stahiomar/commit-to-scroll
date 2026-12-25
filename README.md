# commit-to-scroll

A lightweight Chrome extension (Manifest V3) that blocks distracting websites until you push at least one commit to GitHub for the day.

## How it works

1. You set your GitHub username and a list of domains to block in the extension popup.
2. `background.js` queries the GitHub API to check if you have pushed any commits today.
3. If your commit count for the day is `0`, `content.js` blocks access to your listed sites.
4. Once you push a commit and refresh (or on the next check), the sites unlock automatically.

## Setup

1. Clone this repository:
   ```bash
   git clone https://github.com/stahiomar/commit-to-scroll.git
   ```
2. Open `chrome://extensions/` in Chrome.
3. Enable **Developer mode** (top right).
4. Click **Load unpacked** and select the `commit-to-scroll` folder.

## Usage

1. Click the extension icon in your Chrome toolbar.
2. Enter your **GitHub username** (and a personal access token if you want to count commits in private repos).
3. Add the domains you want to block (e.g., `youtube.com`, `x.com`, `instagram.com`, `reddit.com`).
4. Push a commit to unlock them for the rest of the day.

## Files

- `manifest.json` — Extension configuration and permissions (Manifest V3)
- `background.js` — Service worker for GitHub API checks and state storage
- `content.js` — Blocks page access on matched domains when locked
- `popup.html` / `popup.js` — Popup UI for configuration and status checks
