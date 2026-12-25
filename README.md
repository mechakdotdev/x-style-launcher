<p align="center">
  <img src="docs/banner.svg" alt="X-style Launcher for Steam Deck" width="100%">
</p>

<p align="center">
  <b><a href="https://github.com/SteamDeckHomebrew/decky-loader">Decky Loader</a> plugin that turns SteamOS Game Mode into an X-style Launcher dashboard.</b><br>
  A home screen built around the game's art, LB / RB tabs on top, “My games & apps”, Guide-style menus and Xbox colors across all of Steam.
</p>

<p align="center">
  <img alt="Decky Loader 3" src="https://img.shields.io/badge/Decky%20Loader-3.x-107C10?style=for-the-badge">
  <img alt="SteamOS" src="https://img.shields.io/badge/SteamOS-Game%20Mode-1a1a1a?style=for-the-badge&logo=steamdeck&logoColor=white">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-React-3178C6?style=for-the-badge&logo=typescript&logoColor=white">
  <img alt="MIT license" src="https://img.shields.io/badge/license-MIT-2a2a2a?style=for-the-badge">
</p>

---

## ✨ Preview

<p align="center">
  <img src="docs/screenshots/home.png" alt="Home: full-screen game art, tabs on top and the recent games row" width="100%">
</p>

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/mygames.png" alt="My games & apps: side menu and tile grid"></td>
    <td width="50%"><img src="docs/screenshots/system.png" alt="System tab with large cards"></td>
  </tr>
  <tr>
    <td align="center"><sub><b>My games & apps</b>: filters on the side, square tile grid</sub></td>
    <td align="center"><sub><b>System</b>: shortcuts as cards, like on Xbox</sub></td>
  </tr>
</table>

<p align="center">
  <img src="docs/screenshots/game.png" alt="Game page: full-screen art, Play button, badges, action cards and About panel" width="100%">
  <br><sub><b>Game page</b> (press <b>Y</b> on any tile): Play, pin, Deck compatibility, HowLongToBeat, achievements and shortcuts</sub>
</p>

<sub>Layout previews at the Steam Deck's resolution (1280×800), shown with Steam in Portuguese.</sub>

## 📦 Install

<p align="center">
  <a href="https://github.com/mechakdotdev/x-style-launcher/releases/download/v1.0.3/x-style-launcher.zip">
    <img src="https://img.shields.io/badge/Download-x--style--launcher.zip-107C10?style=for-the-badge&logo=steamdeck&logoColor=white" alt="Download x-style-launcher.zip" height="44">
  </a>
</p>

1. Download **[x-style-launcher.zip](https://github.com/mechakdotdev/x-style-launcher/releases/download/v1.0.3/x-style-launcher.zip)** on your Deck (save it in Downloads).
2. Open Quick Access (`…`) → **Decky** → ⚙️ → **General** and turn on **Developer mode**.
3. Under **Developer → Install Plugin from ZIP**, pick the file from Downloads. Done.

Enable only one X-style Launcher variant at a time because plugins that replace Steam's Home route can conflict.

> Requires [Decky Loader](https://github.com/SteamDeckHomebrew/decky-loader).

## 🎮 Features

| | |
|---|---|
| 🏠 **X-style home screen** | Replaces Steam's home. The focused game's art fills the screen, with a static **Jump back in** heading above its logo and “Played today · 42 h played”. The focused game tile is larger, and the row ends with **My games & apps** and **Store**. Below come **Pinned**, **Installed**, **Shortcuts** and plugin-owned **What's new** cards. |
| 🔀 **LB / RB tabs** | **Home · My games & apps · Store · Community · System** across the top. LB and RB switch tabs, **B** goes back to Home. |
| 🎯 **Game page** | Press **Y** on any tile for an Xbox-style game hub: full-screen art, logo, a big **Play** button (or **Install** / **Resume**), Steam Deck compatibility, Metacritic and size badges, an About panel, and cards for Achievements (with progress), Manage game, Controller, Store page and Steam's own page. |
| ⏱️ **HowLongToBeat** | Main story, main + extras and completionist times on the game page, with how far your playtime is into the story, and “≈ 20 h to beat” next to the focused game on Home. Looked up only when you look at a game and cached for a week. |
| 📌 **Pin to Home** | Press **X** on any tile (or the pin button on the game page) to pin or unpin it. Pinned games fill the **Pinned** row; until you pin something, your Steam Favorites stand in. |
| 🧱 **Your own Home rows** | Choose what fills the big first row (recently played, pinned, installed, favorites or any collection), turn Pinned, Installed and Shortcuts on or off, and add one of your collections as an extra row. |
| 🙈 **Customize Home games** | A page (plugin panel → **Customize Home games**) with every game that can show on Home: **A** hides or shows it, **X** pins or unpins it. One button brings all hidden games back. |
| 📚 **My games & apps** | A square tile grid with a side menu: Games, Apps, Installed, Favorites, Non-Steam and your own collections. Sort by Recent or A–Z. Use a tile's Options menu to **Add to apps** or **Remove from apps**; the Apps list persists across restarts. |
| 🎨 **Xbox colors everywhere** | Steam's blue becomes the accent color and its bluish greys become Xbox's neutral greys, in menus, buttons, toggles and pages, including the ones the plugin doesn't draw. |
| 🧭 **Guide-style menus** | The Steam menu, Quick Access and the power menu get a dark panel with an accent glow, an accent stripe and the focused item in white with black text (red for Shut down and other destructive actions). |
| ✨ **Menu effects** | Light animations: Steam menu items slide in one after another, the power menu pops in, Quick Access panels fade up. Transform and opacity only, so they stay smooth, and they follow the system's reduce-motion setting. |
| ⬜ **Series X\|S focus** | A white ring with a dark gap around the focused tile, and rounded corners. |
| 🌐 **English & Portuguese** | Follows Steam's language: Portuguese when Steam is in Portuguese, English otherwise. |

### Apps workflow

Steam does not expose a reliable native flag for placing an arbitrary game in the Apps view. On any game tile, press **SELECT** (View) to open Options, choose **Add to apps**, and the game appears under **My games & apps → Apps**. By default it is removed from X-style Launcher's **Games** view and Home's **Recently played** row, while remaining available in general Installed, Favorites, pinned and Steam recent data. Use **Remove from apps** to restore it to those filtered views. The list is stored in the plugin settings file and does not change Steam's own library collections. Enable **Show Apps in Home and Games** in the plugin settings to include flagged games in Home's Recently played row and Games/collection views.

### Controls

| Button | Action |
|---|---|
| **A** | Play the game (or open its page if it isn't installed) |
| **Y** | Open the game page |
| **X** | Pin to / unpin from Home |
| **SELECT** (View) | Game options: play, game info, change cover & artwork (with the SteamGridDB plugin), pin, hide, favorite, achievements, properties |
| **LB / RB** | Previous / next tab |
| **B** | Back to Home |

## ⚙️ Settings

Everything lives in the plugin's panel in Quick Access. Your choices are saved to
`~/homebrew/settings/x-style-launcher/settings.json`.

| Option | Default | What it does |
|---|---|---|
| Enable Xbox look | on | Turns everything on or off at once |
| Xbox home screen | on | Uses the plugin's home screen instead of Steam's |
| Xbox colors everywhere | on | Repaints all of Steam with the Xbox palette |
| Accent color | Xbox green | Xbox green, Series X\|S green, lime, blue, red, purple, orange, pink or white |
| Home background | Game art | Game art, an accent-color gradient or dark |
| Focus | White ring | White ring or accent-color ring |
| Xbox Guide-style menus | on | Guide-style Steam menu, Quick Access and power menu |
| Menu effects | on | Light animations in those menus |
| Clean home screen | off | Hides What's New, Friends and Recommended (on Steam's home) |
| Steam What's new | on | Fetches official Steam news for games in your library and shows it as navigable X-style cards below Shortcuts |
| Show Apps in Home and Games | off | Includes games marked as Apps in Home's Recently played row and My games & apps Games/collection views |
| Time to beat (HowLongToBeat) | on | Shows HowLongToBeat times on the game page and Home |
| Main row | Recently played | What fills Home's big first row |
| Home rows | Pinned, Installed, Shortcuts | Which rows Home shows, plus one extra collection |

> **Something looks off?** Turn off **Xbox colors everywhere** or **Xbox home screen**: Steam goes back to normal right away, no restart needed.

## 🛠️ How it works

- **No hard-coded class names.** Steam's CSS class names change with every update. The plugin finds class modules by their key names (`RecentGamesContainer`, `BasicGameCarouselItem`...) with `findClassModule` and builds its CSS at runtime.
- **Its own React screens.** Steam's `/library/home` route is swapped for the plugin's screen with `routerHook.addPatch`, and “My games & apps” gets an X-style Launcher route. If the plugin's screen ever crashes, Steam's shows up instead using the renderer-native Decky boundary.
- **Lightweight repaint.** Instead of copying Steam's CSS, the plugin swaps colors directly in Steam's own stylesheets, once per sheet. Turning it off puts the original colors back.
- **Every Game Mode window.** The theme covers the main window, Quick Access and the Steam menu, and is reapplied if Steam recreates any of them.
- **Your data stays on the Deck.** Games, collections and images come from Steam's internal stores. Outside requests are limited to the optional HowLongToBeat lookup and Steam's official news API; the plugin caches both results locally.
- **What's new uses Steam's official news API.** The plugin asks its Decky backend for `ISteamNews/GetNewsForApp` items for games in your library, caches them briefly on the Deck, and renders the cards itself; it does not mount Steam's blank Home news subtree.
- **Big libraries stay quick.** “My games & apps” draws tiles in batches as you scroll instead of all at once.

<details>
<summary><b>Project layout</b></summary>

```
dist/index.js       # compiled plugin bundle from the authoritative ZIP baseline
main.py              # saves settings, HowLongToBeat lookups
py_modules/
└── hltb_client.py   # HowLongToBeat search with a week-long cache
```

</details>

## 🧑‍💻 Development

```bash
node --check dist/index.js
python3 -m py_compile main.py py_modules/hltb_client.py
```

This repository intentionally contains the compiled Decky bundle from the authoritative ZIP
baseline. Validate it with `node --check dist/index.js` and package the plugin directory as
`x-style-launcher.zip` with `plugin.json`, `main.py`, `dist/` and `py_modules/`.
Release notes live in [CHANGELOG.md](CHANGELOG.md).

## ⚠️ Disclaimer

A fan project, not affiliated with Microsoft, Xbox or Valve. “Xbox” and “Xbox Series X|S” are trademarks of Microsoft.
“Steam” and “Steam Deck” are trademarks of Valve. This plugin only changes how the interface looks on your own device.

## 📝 Changelog

What changed in each version: [CHANGELOG.md](CHANGELOG.md).

## 📄 License

[MIT](LICENSE)
