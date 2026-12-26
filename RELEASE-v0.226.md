# BRICKWAY v0.226 — Tigger 95

**FLIP IT OPEN. CALL YOUR PARTNER. RUN THE CITY.**

[v0.225 | The Long Way](https://github.com/Ryan-Khan/BRICKWAY/releases/tag/v0.225) gave Emette and Eliza the 110.5-second Midtown opening, voiced curbside reunions, and the Triple Crown rivalry. **v0.226 | Tigger 95** replaces the flat phone menu with a **3D-unfolding clamshell flip phone** branded individually for both leads, adds **Messages**, a **T9 Speed Dial** keypad, **BRICKWAY Motors** roadside repair, **Director Mode (`F6`)** with **BrickGram** & **BRICKWAY LIVE** TV feeds, custom wallpapers and ringtones, and persistent companion routines.

![BRICKWAY v0.226 Tigger 95 preview](https://raw.githubusercontent.com/Ryan-Khan/BRICKWAY/v0.226/tigger-95/images/Tigger-95-Preview.jpg)

## WHAT CHANGED SINCE v0.225

| Feature | v0.225 · The Long Way | v0.226 · Tigger 95 |
| --- | --- | --- |
| Phone shell | Flat slide-in menu | Clamshell **Tigger 95** cover screen with dual camera lenses, LED flash, pixel-art **`Tigger Ka LiMac`**, live clock, `0 / 19 ★ · Clear`, **`▲ FLIP OPEN`**, and 3D hinge unfold animation |
| Lead branding | Shared palette | **Emette: `Tigger ka fone`** (classic teal-blue `95` shell) · **Eliza: `Eliza ka fone`** (rose-plum `95` shell) |
| Home widgets & taskbar | Icon grid only | Live ticking **analog clock + date**, pixel-art Tigger card, 4×4 app grid, quick `Dial` / `FUNLUND` / `⇄ Eliza` bar, and classic banana **`Start`** taskbar (`Settings`, `Lock`, `Clear`) |
| Messaging | Calls only | New **`Messages`** app with live distance/status (`Riding shotgun · Enjoying the view`), **`Show location`** live pin, **`Invite to Pixel Arcade`**, and custom SMS threads |
| Dialing | Contact list | Full **T9 `Dial` keypad** (`1–9` `ABC–WXYZ`, `*`, `0 +`, `#`) with speed dial **`19`** (partner), **`11`** (Pit Stop), **`77`** (FUNLUND) |
| Car help | Drive to Pit Stop | **`BRICKWAY Motors` (`Garage19`)** with live car health and **`Roadside repair · 10 studs`** |
| Personalization | Fixed look | **`Settings`** with **5 wallpapers** (`Midtown blue`, `Pink horizon`, `Amber skyline`, `Tigger ka fone`, `Tigger rose`) and **3 ringtones** (`Pit lane`, `Starlight`, `M1`) |
| Media & city life | Basic photo list | **Director Mode (`F6`)** (`Photo`, `Build`, `Selfie`, `Filter`, `Lens`, `Scope`, `Colour`, `Undo`) feeding **`BrickGram`** and **`BRICKWAY LIVE`** TV channels, plus persistent companion mood/energy/errand routines |

## CLAMSHELL FLIP PHONE & NEW APPS

- **Boot Cover Screen:** Launches directly onto the closed **`TIGGER 95`** cover screen beside `BW 19` in Midtown with live time, star count, weather, dual camera lenses, and **`▲ FLIP OPEN`**. Close or unfold anytime with `Lock` / `P` / `Esc`.
- **Classic 95 Taskbar & `Start` Menu:** Quick access to `Messages`, `BrickGram`, `BRICKWAY Motors`, `Calls`, `The 19th`, and `Settings` from the pixel-banana **`Start`** button.
- **`Messages` & Live Pin Sharing:** Text back and forth with typing indicators, see your partner's live distance and activity, drop a live map pin (`Show location`), or send an **`Invite to Pixel Arcade`**.
- **T9 Speed `Dial`:** Classic keypad with instant speed dial: **`19`** for Emette/Eliza, **`11`** for Pit Stop, and **`77`** for FUNLUND.
- **`BRICKWAY Motors` (`Garage19`):** Check current vehicle health, call the mechanic, route to Pit Stop, or trigger a **Roadside repair (`10 studs`, 2.6s)** whenever stopped outside a pursuit.
- **Responsive Short-Screen Layouts:** Dedicated breakpoints (`max-height: 670px`, `500px`, `465px`) keep widgets, keypad, and icons accessible on phone viewports.

## DIRECTOR MODE, BRICKGRAM & LIVING ROUTINES

- **Director Mode (`F6`):** Letterboxed cinema viewfinder with **`Photo`**, **`Build`**, **`Selfie`**, **`Filter`**, **`Lens`**, **`Scope`**, **`Colour`**, and **`Undo`** controls plus on-screen pan/zoom buttons.
- **In-Home TV Feeds:** Captured shots appear inside **`BrickGram`** and play on home TVs via **`BRICKWAY LIVE`** alongside city news headlines and `Our photos`.
- **Persistent Companion State:** Saves each lead's mood, energy, active errand/destination, and recent activity across sessions, and logs per-lead **`Passport`** arrests, rides tried, reputation, jobs, and discovered stamps.

## EVERYTHING CARRIED OVER FROM v0.225

- All **223 embedded offline MP3 voices** and decoded-buffer audio-clock lip-sync (zero external requests at runtime).
- Full **Triple Crown** Pixel Arcade rivalry (Table Tennis, 8-Ball, Snooker, trophy podium, `+15` shared FUNLUND tickets), voiced **curbside pickup reunions**, 3D flip-phone call portraits, the 19 folded stars, **FUNLUND** rides, **M1 Metro**, bank getaways, aviation, and air combat.
- Save key remains `brickway.living.225`.

## VERIFICATION & NOTES

- **Verified offline in headless Chrome (`1280×720`, `offline: true`):** zero page errors, zero console errors, zero external HTTP requests across boot cover, unfold animation, Home, `Messages`, `Dial`, `Settings`, and live lead-switch to **Eliza** (`Cover` + `Home`).
- **Known quirks noted for next polish:**
  - `Tigger Ka LiMac` caption sits slightly clipped at the bottom edge of the upper-right widget box on the open Home screen.
  - Because this build boots straight onto the closed **Tigger 95** cover screen, replay the full 110.5s opening via **P → The 19th → Replay how we met**.
  - Includes both the standalone phone-preview HTML (`BRICKWAY-v0.226.html`) and the exact editable working-tree archive **`BRICKWAY-v0.226-Source-Handoff.zip`** (`23,789,179` B, `511` files, SHA-256 `d934e2744cd2ef829123e2a303489a6965b0875bbcffad92d5ed38436a1a679a`), including `HANDOFF.md`, `ROADMAP.md`, `BRICKWAY-Offline.html` (full 110.5s opening), `Tigger.rgb565`, `voiceAnalysis.py`, `voiceTracks.js`, and all tests.

## DOWNLOAD & PLAY

1. Download [BRICKWAY-v0.226.html](https://github.com/Ryan-Khan/BRICKWAY/releases/download/v0.226/BRICKWAY-v0.226.html) (`11,212,243` bytes).
2. Open it in a WebGL 2 browser with hardware acceleration enabled.
3. Tap **`▲ FLIP OPEN`** (or press `P`), drive with **WASD**, exit with **G**, switch leads with **B**, and open **Director Mode** with **`F6`**.
4. **Resume development in any AI:** download [BRICKWAY-v0.226-Source-Handoff.zip](https://github.com/Ryan-Khan/BRICKWAY/releases/download/v0.226/BRICKWAY-v0.226-Source-Handoff.zip) and read [tigger-95/HANDOFF.md](https://github.com/Ryan-Khan/BRICKWAY/blob/main/tigger-95/HANDOFF.md).

[See all screenshots and controls](https://github.com/Ryan-Khan/BRICKWAY/tree/main/tigger-95)
