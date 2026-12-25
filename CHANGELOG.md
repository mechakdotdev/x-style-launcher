# Changelog

## 1.0.11

- Revealed the newly focused Home row immediately after custom Up/Down transitions using current scroller and section geometry.
- Preserved horizontal position, smooth scrolling, repeated row traversal and top-row/header edge behavior.

## 1.0.10

- Restored Home left/right D-pad and left-stick movement after the custom row handler was found to bypass Steam's native horizontal resolver.
- Added same-row nearest-neighbor focus only for valid horizontal targets; directions at row edges remain unconsumed, while repeated Up/Down row traversal is preserved.

## 1.0.9

- Fixed repeated Home Up/Down navigation by handling direction events on the currently focused tile or What's new card instead of only on the outer scroller.
- The row-aware handler now uses the event's current focus target after every move and consumes a direction only when the adjacent item actually receives focus.

## 1.0.8

- Fixed Home vertical navigation so D-pad and left-joystick movement traverses the visible carousel rows, Shortcuts and What's new in order instead of jumping to the visible header.
- Preserved horizontal position when entering the adjacent row and left edge navigation available above the first row or below the last rendered row.

## 1.0.7

- Coalesced rapid Steam focus mutations into one current-target update per animation frame, preventing stale rerenders and scroll work from interfering with D-pad navigation.
- Hardened focus-class handling for Steam and SVG class values and cleaned the package's stale source-map reference.
- Bound tile focus callbacks through a ref callback so remounted Steam focus nodes cannot lose their navigation state.
- Normalized persisted settings and mutation refreshes so malformed values cannot break Home, Apps or Favorites views.

## 1.0.6

- Removed the Home hero title and Steam display-name lookup entirely.
- Added a smooth 5vh top gap while the My games & apps or Store action tile is focused, while preserving the no-gap game-focused state.

## 1.0.5

- Switched the static Home hero heading to a Steam profile greeting, with a safe generic fallback when the client profile is unavailable.
- Cleared game focus and art when non-game Home actions are focused, restoring the configured default background until a game is focused again.
- Increased the greeting size and added a small top margin while keeping the fixed hero slot.

## 1.0.4

- Stabilized the Home hero geometry with a fixed **Jump back in** heading slot, so logo aspect ratios and missing logos no longer move the heading.
- Normalized Steam news results with the requested app ID, fixing valid news items being discarded when the public API omitted that field.
- Removed the external time-to-beat settings, UI, backend code, cache handling and module files.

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
