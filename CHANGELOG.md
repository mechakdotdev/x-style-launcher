# Changelog

## 1.0.3

- Replaced the blank Steam Home news subtree with plugin-owned What's new cards backed by Steam's official `ISteamNews/GetNewsForApp` API and Decky-side caching.
- Made the first Home focus deterministic: it starts on the first top-row game, or the visible My games & apps tile when there are no games.
- Kept **Jump back in** as a static section heading outside the changing game logo and details.

## 1.0.2

- Fixed first-launch Home focus so it starts on a visible top-row control instead of an empty What's new target.
- Refreshed Home, Favorites and Apps views immediately after collection or Apps mutations.

## 1.0.1

- Restored visible focus styling for D-pad, controller and keyboard focus across Home tiles, buttons, My games & apps, and What's new.
- Kept Home navigation state when moving between sections and returning from My games & apps.

## 1.0.0

- Renamed the plugin to **X-style Launcher** and removed beta branding.
- Added **Jump back in**, no-focus Home spacing, the dark main-menu header, and Steam's original What's new section with a setting to show or hide it.
- Added persistent **Add to apps** and **Remove from apps** actions in game Options.
- Removed user settings for Buy Me a Coffee, Segoe-style font, art spacing, and tile corner radius; those values are fixed internally.
- Install with `x-style-launcher.zip` through Decky Loader's **Install Plugin from ZIP** action.
