# BRICKWAY — Exact Resume Handoff (`v0.226 | Tigger 95`)

> **Snapshot date:** 26 December 2026 (`13:40 IST` working tree from `work/cut/`)  
> **GitHub release:** [`v0.226 | Tigger 95`](https://github.com/Ryan-Khan/BRICKWAY/releases/tag/v0.226)  
> **Previous GitHub release:** [`v0.225 | The Long Way`](https://github.com/Ryan-Khan/BRICKWAY/releases/tag/v0.225) *(internal `v0.239`)*  
> **Upcoming roadmap:** [`v0.227` – `v0.240`](https://github.com/Ryan-Khan/BRICKWAY/blob/main/ROADMAP.md) *(Issues `#2`–`#15`)*

---

## Paste This Into Any New AI Session to Resume

> Continue developing **BRICKWAY** from this `BRICKWAY-v0.226-Source-Handoff.zip` archive. Read `HANDOFF.md` and `ROADMAP.md` first. This ZIP is the exact editable working tree right where the previous session stopped (after the `Tigger 95` / `Eliza ka fone` flip-phone redesign, storefront wall-boundary fixes, `voiceAnalysis.py`/`voiceTracks.js` pass, `F6` Director Mode split, and `BRICKWAY LIVE` / `BrickGram` TV channels). Keep the single-file offline build (`npm run build`), the `brickway.living.225` save key, the 2 active islands (Midtown/Brickway + FUNLUND only), both playable leads (`Emette` & `Eliza`), the OG `Tigger.rgb565` artwork, and Director Mode on `F6` (not inside the phone). Never push to GitHub or drop previous releases unless explicitly asked. Start from the **Exact Stopping Point & Next Steps** section below.

---

## Two Playable Outputs Built From This Exact Source

| File | Bytes | SHA-256 | Behavior on open |
| --- | ---: | --- | --- |
| `BRICKWAY-Offline.html` *(inside this ZIP)* | `11,212,263` | `63c48621cae04de634d365cac2058c72202fa0748d815ef54c0dcbac033567fb` | Plays the **full 110.5s opening** (or append `#phone` to the URL to open directly onto the closed cover screen) |
| `BRICKWAY-v0.226.html` *(GitHub `v0.226` asset / `BRICKWAY-Phone.html`)* | `11,212,243` | `1ff368524361ee6a3c9d7d28f50478ccd526b06b1a82d56c97e82739a6c66733` | Direct-to-phone preview: replaces `location.hash==="#phone"` with `true` *(exact 20-byte diff)* |

Note: `phonePreview.cjs` originally wrote to `../../outputs/BRICKWAY-Phone.html`. If that directory doesn't exist on your machine, create it or change the output path inside `phonePreview.cjs` before running it.

---

## Exact Stopping Point (26 Dec 2026, 13:40 IST)

### Just Completed in This Working Tree (`v0.225` → `v0.226`)
- **8 new source/asset/test files added on top of `v0.225` (`v0.239`):**
  - `handset.js` — Galaxy Z Flip–inspired clamshell shell, outer display, metallic bezel/cameras, smooth hinge open/close animations, classic Win95 `Start` banana button, analog clock widget, per-lead `Tigger ka fone` (Emette, teal-blue) & `Eliza ka fone` (Eliza, rose-plum) themes, wallpapers, ringtones, Messages, T9 Speed Dial (`19` / `11` / `77`), and `Garage19` roadside repair.
  - `Tigger.rgb565` — raw pixel-art Tigger bitmap embedded as `TIGGER_BITMAP` by `build.cjs`.
  - `voiceAnalysis.py` + `voiceTracks.js` — acoustic marker generator & precomputed tracks from the 223 embedded MP3s (local per-take EQ + loudness lip-shape approximations).
  - `phonePreview.cjs` — generates the direct-to-phone preview HTML from `BRICKWAY-Offline.html`.
  - `handsetTest.cjs`, `facadeTest.cjs`, `previewCheck.cjs` — verification scripts for phone layouts/apps, 296 storefront doorway center paths, and both-lead preview capture.
  - `ROADMAP.md` — working 14-area progress table.
- **26 existing files modified since `v0.225` (`v0.239`):**
  - `build.cjs` (wires `voiceTracks.js`, `handset.js`, `Tigger.rgb565` into `index.html` + `BRICKWAY-Offline.html`)
  - `city.js`, `cityplay.js`, `collisions.js`, `house.js`, `residence.js`, `shore.js`, `streetlife.js`, `maps.js` (missing storefront wall & doorway façade boundary fixes; waterfront café approach cleared; 296 center paths checked)
  - `flip.js`, `living.js`, `duet.js`, `life.js`, `nineteen.js`, `pickup.js`, `prints.js` (Messages, Settings, wallpapers/ringtones, live location pin, arcade invite, Director moved out of phone to `F6`, persistent `routines`/`mood`/`energy`/`lifeLog`, per-lead `Passport` arrest counts, `BRICKWAY LIVE` TV channel 4 & `BrickGram` channel 5)
  - `cruiser.js`, `handling.js`, `play.js`, `vehicle.js`, `repairs.js`, `wreck.js` (weather-driven wipers, turn signals, wet-weather traction/braking, roaming police & player-caused police collision logic, search radius on radar, building reconstruction snapshots)
  - `leadSpeech.js`, `main.js`, `duoTest.cjs`, `openingTest.cjs` (acoustic marker consumption, frame timing, updated tests)

### Known Small Issues & Immediate Next Steps
1. **Quick visual fix:** On the open Home screen (`handset.js`), the **`Tigger Ka LiMac`** caption slightly clips at the bottom edge of the upper-right widget card. Give the widget box a few extra px or tighten image height.
2. **Finish the `Tigger 95` / `v0.226` checks:** Run `handsetTest.cjs`, `facadeTest.cjs`, `previewCheck.cjs`, `duoTest.cjs pickup`, `duoTest.cjs pickup reverse`, and `openingTest.cjs BRICKWAY-Offline.html` on any edit; confirm **both** `BRICKWAY-Offline.html` (full opening) and the `#phone` preview match.
3. **Execute the 14-area roadmap (`v0.227` → `v0.240`, tracked in GitHub Issues `#2`–`#15`):**
   - **Recommended priority order first:**
     1. **`v0.227` (#2) — Emette & Eliza: Independent Lives:** taxi rides after repeated abandonment, independent spending, spontaneous café pickup calls, long-term memory of promises/arguments, dashboard grab during reckless driving.
     2. **`v0.232` (#7) — Dynamic Weather & Seasons:** seasonal snow accumulation, thunderstorms (lightning/turbulence/power outages), heatwave overheating, strong winds, rain-shelter umbrella café scene.
     3. **`v0.235` (#10) — BRICKWAY LIVE:** automatic news-studio cutaway on major crashes, live helicopter footage replay, home TV banter between Emette & Eliza, persistent ruins until crews rebuild.
     4. **`v0.236` (#11) — Advanced Brick Physics:** progressive impact collapse, detaching doors/wheels/bumpers, translucent glass scatter, explosion shockwaves, Master Builder debris building.
   - Then continue through `v0.228` (Flip Phone 2.0 video calls/emergency/in-phone camera), `v0.229` (BRICKWAY Motors dealership/convertibles/fuel/washes/garage), `v0.230` (Most Wanted), `v0.231` (A Living City), `v0.233` (Lokhande Airways), `v0.234` (FUNLUND After Dark), `v0.237` (Home Sweet Home), `v0.238` (The 19th: Chapter II — optional), `v0.239` (Director Mode 60s replay/slow-mo/export), and `v0.240` (New Destinations).

---

## Step-by-Step Setup, Build & Test Commands

Requires **Node.js 22+** and a Chromium/Chrome binary (set `CHROMIUM=/path/to/chrome` if it isn't `/usr/bin/google-chrome`).

```sh
# 1. Install devDependencies (three 0.181.2, esbuild 0.25.12, playwright 1.62.1, rubik)
npm ci

# 2. Rebuild BOTH index.html (CDN Three.js) and BRICKWAY-Offline.html (bundled offline)
npm run build
# (or: node build.cjs)

# 3. Optional: generate direct-to-phone preview HTML (adjust output path in phonePreview.cjs if needed)
node phonePreview.cjs

# 4. Run current verification suites
node previewCheck.cjs
node handsetTest.cjs
node facadeTest.cjs
node duoTest.cjs pickup
node duoTest.cjs pickup reverse
node openingTest.cjs BRICKWAY-Offline.html
CHROMIUM=/usr/bin/google-chrome node inspect.cjs repairsTest.cjs
```

### Updating Lip-Sync Markers (only if MP3 clips in `voices/` change)
Requires Python 3, NumPy, and FFmpeg:
```sh
python3 voiceAnalysis.py
node build.cjs
```
*(Acoustic classifications approximate mouth openings — they do not model exact phonemes.)*

---

## Architecture & Module Order (`build.cjs`)

**Edit the individual source modules before rebuilding — never hand-edit `index.html` or `BRICKWAY-Offline.html`.** Module concatenation order in `build.cjs` matters:

| Files | Responsibility |
| --- | --- |
| `head`, `avionics.html`, `loss.css`, `touch.css` | HTML shell, fonts (`Monocraft.otf`, `pixel.woff2`), base styles |
| `parts.js` → `city.js` → `shore.js` → `collisions.js` → `repairs.js` | Geometry, Midtown/FUNLUND layout, doorway façades, rebuilding |
| `flight-core.js`, `airports.js`, `regions.js`, `districts.js`, `airfilm.js`, `aircombat.js`, `fly.js` | **2 active airports** (`BWI` + `FUN`), flight, combat, parachuting |
| `recordings.js`, `voiceTracks.js`, `leadSpeech.js`, `voices/*.mp3` | 223 embedded offline voice clips, acoustic tracks, audio-clock lip-sync |
| `meeting.js`, `metro.js`, `prologue.js`, `nineteen.js`, `paper.js` | 110.5s Midtown cold open, live workshop window, 19 folded stars |
| `arcade.js`, `rivalry.js`, `clubTest.cjs` | Table tennis, 8-ball, snooker, Triple Crown cups & `+15` FUNLUND tickets |
| `living.js`, `duet.js`, `life.js`, `pickup.js`, `handset.js`, `flip.js`, `Tigger.rgb565` | Dual leads, persistent routines, curbside reunions, `Tigger 95` / `Eliza ka fone`, Messages, Dial, BrickGram, BRICKWAY LIVE |
| `main.js`, `build.cjs`, `embed.cjs`, `legacy/` | Game loop, `esbuild` single-file offline bundler |

---

## Non-Negotiable Constraints & Gotchas

- **2 active islands only:** Midtown / Lokhande Airways (`BWI`) and FUNLUND International (`FUN`). `Alpine` and `Sunridge` appear in historical docs only — do not reintroduce them.
- **Save key:** Keep `brickway.living.225` (note local browser storage can vary by HTML file path/filename).
- **Keep `Director Mode` on `F6`:** The user explicitly wanted Director removed from the phone menu and kept separate on `F6`.
- **Keep the OG `Tigger.rgb565` + Win95 styling:** Emette gets teal-blue **`Tigger ka fone`** with banana `Start` button and analog clock; Eliza gets matching rose-plum **`Eliza ka fone`**.
- **Obsolete test warning:** `doorsTest.cjs` assumes an older 6-bank map and a timed path that misses doorways — use **`node facadeTest.cjs`** instead.
- **Voice continuity:** Existing calls/radio/incidental clips still retain earlier takes alongside the 36 newer `v0.225` takes (`leadscene0..27` + 8 curbside lines). Avoid `*MultilingualNeural` voices if generating new US-English lines.
- **Multiplayer is paused** pending an explicit user decision.
- **Git hygiene:** Do not push, retag, or delete previous releases unless explicitly requested. Release version numbers on `Ryan-Khan/BRICKWAY` advance sequentially (`v0.224` → `v0.225` → `v0.226` → next is **`v0.227`**).
