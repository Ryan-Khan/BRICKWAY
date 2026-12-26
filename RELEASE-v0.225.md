# BRICKWAY v0.225 — The Long Way

**TWO LEADS. ONE CITY. THE LONG WAY HOME.**

[The Open World Expansion](https://github.com/Ryan-Khan/BRICKWAY/releases/tag/v0.224) opened up interiors, bank heists, and air combat. **The Long Way** builds the full voiced story experience on top of it: a 110.5-second cinematic Midtown opening with a live workshop window, Emette and Eliza living and playing opposite each other across Midtown and **FUNLUND**, the **Triple Crown** arcade rivalry, and voiced curbside pickup reunions.

*(GitHub version `v0.225` is the next sequential release after `v0.224`. Internally it packages the `v0.237` → `v0.238` Triple Crown → `v0.239` The Long Way development checkpoints into a single offline build.)*

![BRICKWAY v0.225 The Long Way preview](https://raw.githubusercontent.com/Ryan-Khan/BRICKWAY/v0.225/the-long-way/images/The-Long-Way-Preview.jpg)

## WHAT CHANGED SINCE v0.224

| Feature | v0.224 · The Open World Expansion | v0.225 · The Long Way |
| --- | --- | --- |
| Opening | Instant spawn / city start | 110.5-second voiced cold open: Midtown clock crane, M1 train follow, live `WebGLRenderTarget` rooftop Auto Club window, extended Act I & Birthday Garage |
| Leads & Phones | Solo driver | **Emette** & **Eliza** (`B` to switch), 3D flip-phone portraits with speech-synced mouths, arcade invites, and call history |
| Voice & Lip-Sync | Text / SFX | **223 embedded offline MP3 clips** with decoded-buffer audio-clock lip-sync (latency-compensated RMS thresholds, no synthetic idle pulse) |
| Pickups | Instant partner snap | Physical street pickups: drive off early, miss a call, call back via **P → Calls**, follow the pin, watch the angry/apology curbside reunion & buckle latch |
| Arcade | Table tennis & pool | **Triple Crown** across Table Tennis, 8-Ball, and Snooker with persistent per-lead cards, streaks, trophy podium & **+15 shared FUNLUND tickets** |
| Map | Historical 3-airport setup | Two active airports: **Midtown / Lokhande Airways (BWI)** and **FUNLUND International (FUN)** |

## OPENING SEQUENCE (110.5s)

- **Cold Open (0.0–14.5s):** No dialogue — golden-hour crane past the Midtown Clock Tower, tracking shot beside the moving **M1 City Line** train, then push-in straight through the rooftop **Auto Club · 19** glass into the live workshop rendered inside the window via `WebGLRenderTarget`.
- **Act I — Auto Club (14.5–70.3s):** Rewritten 15-line meet-cute dialogue featuring the hand-painted pink stripes, Eliza finishing the axle warning (*"Break? Dad owns a garage. I'm Eliza."*), and the paper star catch (*"Ow! Yep. Caught it. With my face."*).
- **Act II — Pink & 19 (70.3–110.5s):** Folded double-underlined pink note, *"Emette. I meant a shirt!"*, `#19` reveal, 19 hidden stars across Brickway and FUNLUND, *"Only if we take the long way."*, and sunset avenue exit.
- Restores the M1 train starting clock cleanly at the end of the intro. Skip anytime with **Esc** or **Skip**; replay via **P → The 19th → Replay how we met**.

## VOICES, LIP-SYNC & CURBSIDE PICKUPS

- **36 fresh voiced takes** replace the opening sequence (`leadscene0..27`) and add 8 curbside reunion lines (`leadEroad*` / `leadLroad*`), bringing the build to **223 embedded offline MP3 clips** with zero runtime network or speech API calls.
- **Buffer-clock mouth animation** reads a short RMS window of the playing decoded audio buffer at `audio.currentTime` (minus `outputLatency`), mapping loudness to closed / 3 open levels so mouths pause naturally on silence or muted playback.
- **Curbside reunions** trigger when you drive off before your partner boards: ignore the call, ring them back through **P → Calls**, follow the pin, watch the pointing/arms-up reaction, cabin-angle apology, final buckle warning, door walk, and audible latch click — logged in shared call history. Answering promptly plays a shorter reunion.

## TRIPLE CROWN & ARCADE RIVALRY

- Open **P → The 19th → Pixel Arcade · Triple Crown** to track per-lead stamps, lifetime wins, draws, win streaks, golden brick cups, and the last five head-to-head scores.
- Win once each in **Table Tennis**, **8-Ball**, and **Snooker** with the same lead to claim a cup and **15 shared FUNLUND tickets** (independent of `B` swaps outside matches).
- Call your partner from **P → Calls** to invite them to Pixel Arcade and route directly to the nearest hall.

## SAVES & VERIFICATION

- Save key remains `brickway.living.225` (keep your prior HTML and browser storage since local storage can vary by filename).
- **Included checks:** `openingTest.cjs` (full 110.5s playback, reload, touch skip, replay, Esc), `duoTest.cjs pickup` + `reverse` (missed-call persistence, angry reunions, cabin camera), and `clubTest.cjs film`.
- **Known limits:** Earlier phone/radio/incidental clips still retain prior takes (some tone shifts remain audible); lip-sync is amplitude-based rather than phoneme-level; full legacy regression suite and hardware phone FPS remain untested.

## DOWNLOAD & PLAY

1. Download [BRICKWAY-v0.225.html](https://github.com/Ryan-Khan/BRICKWAY/releases/download/v0.225/BRICKWAY-v0.225.html).
2. Open it in a WebGL 2 browser with hardware acceleration enabled (tap **Enable sound** if autoplay starts muted).
3. Drive with **WASD**, boost with **Shift**, exit with **G**, switch leads with **B**, and open your flip phone with **P**.

[Download the editable project, tests and history notes](https://github.com/Ryan-Khan/BRICKWAY/releases/download/v0.225/BRICKWAY-v0.225-Final-GitHub-Repo.zip)
