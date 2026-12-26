# yt-sticky-player

A lightweight **Manifest V3 Chrome extension** that keeps the YouTube video player pinned to the screen while you scroll through suggested videos, descriptions, and comments.

## Features
- **Sticky Watch Player:** Pins the video player below the top navigation bar on desktop layouts while leaving the right-hand recommendations scrollable.
- **Scroll-Triggered Drop Shadow:** Dynamically fades in a subtle shadow behind the player once you scroll past the top of the page.
- **Ambient Mode Bleed Prevention:** Keeps YouTube's ambient glow contained so it doesn't spill over the suggested videos sidebar.
- **Mode-Aware Rules:** Scoped to avoid interfering with theater mode and fullscreen playback.
- **Zero Dependencies:** Built with plain CSS and a lightweight content script.

## Installation (Unpacked / Developer Mode)
1. Clone this repository:
   ```bash
   git clone [https://github.com/Arpan-Saha-25/yt-sticky-player.git](https://github.com/Arpan-Saha-25/yt-sticky-player.git)
   ```
2. Open `chrome://extensions/` in Chrome (or any Chromium-based browser) and enable Developer mode in the top-right corner.

3. Click Load unpacked and select the `yt-sticky-player` folder.

4. Refresh any open `youtube.com/watch` tab.

## Project Structure
```
yt-sticky-player/
├── manifest.json      # Manifest V3 configuration and content script registration
├── styles.css         # Sticky layout rules, Ambient Mode containment, and shadow styling
├── scroll-shadow.js   # Lightweight scroll listener that toggles the shadow state
└── README.md
```

## Status & Known Limitations
YouTube frequently updates its watch-page DOM and Polymer layout containers, so sticky positioning and ambient-mode selectors may occasionally need adjustments.

## Author
- **Arpan Saha** -> [@Arpan-Saha-25](https://github.com/Arpan-Saha-25)