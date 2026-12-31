# BRICKWAY v0.230 · Pass 16 (The Second Plate)

[Play live on Embarko](https://brickway.embarko.app/) · [Download Player Edition](https://github.com/Ryan-Khan/BRICKWAY/releases/download/v0.230/BRICKWAY-pass16.html) · [Download Dev Edition](https://github.com/Ryan-Khan/BRICKWAY/releases/download/v0.230/BRICKWAY-pass16-dev.html) · [Release notes](../RELEASE-v0.230.md) · [Back to main README](../README.md)

Pass 16 brings the complete **The Second Plate** story, custom Monocraft pixel-grid SVG logo, mobile landscape install flow, 723 embedded voiced MP3 clips, playable date/curb/eating outings, roaming street bikes, mad-driver road rage, FUNLUND ride cutscenes, and a rebuilt **Harbour PD · Block B** jail with 15 orange-jumpsuit inmates, 6 officers, upper mezzanine cells, painted basketball court, volumetric searchlight, rotating alarm beacons, and dedicated cutscenes for every jail action.

## Bundle & Audio Verification

- **Player Edition:** `BRICKWAY-pass16.html` (`20,657,968 B`, `313,552 B` under 20 MiB)
- **Developer Edition:** `BRICKWAY-pass16-dev.html` (`20,674,187 B`)
- **Audio Bank:** `723` embedded MP3 clips (`verify16.cjs` passed on both builds, `722` takes analyzed by `voiceAnalysis.py`)
  - 51 new studio voice clips covering post-escape, curb, drive-query, beach date, and 26 driver crash/hijack/reply lines.
  - Repaired and ear-verified shifted clips across `shopBooks`, `shopSurfClub`, `shopPiston`, and `shopMarket` (`-13,920 B`).
- **Checks Passed:** `verify16.cjs`, `custody16.cjs` (`1280`, `412`, `915`), and 9-cutscene zero-error jail capture.

## Harbour PD · Block B Jail Overhaul

- **Living prison population:** 15 orange-jumpsuit `BWPD` inmates (Cell 08 bunkmate on upper bunk, Cell 07 neighbor behind side bars, upper mezzanine cellmates, corridor sweeper with broom, 4 seated Mess Hall diners, press/laundry helpers, basketball spectator, jogger, and yard boxer) plus 6 officers (corridor patrol, yard patrol, security booth operator, watchtower spotlight guard, mezzanine catwalk guard, and wing officer).
- **Architecture & atmosphere:** Cinderblock brick walls, second-tier mezzanine catwalk with `CELL 04/09/10/11` doors and workshop staircase, painted basketball court, distant city skyline outside chain-link fences, `SUNSET BAY` poster, `CHOW HALL MENU` chalkboard, workshop safety poster and `BW 19` plate crate, circular spinning washer drums with steam wisps, volumetric watchtower searchlight cone, rotating red/blue escape beacons, and green/red security card reader LED.
- **Cutscenes for every action:** Bespoke camera, pose, prop, and sound cutscenes for lifting the keycard, swiping into Security, tripping breakers, prying the drain grate, calling Eliza/Emette from the payphone, talking/trading donut for screwdriver with Rusty, grabbing and eating donuts, stamping `BW 19` plates, folding uniforms, basketball jump shots, and getting busted back into Cell 08 (alongside the roll call, lights out, dawn, bench press, chow tray, missed-call slip, and property-return scenes).

## Entry, Outings, Traffic & Funlund

- Inline SVG `BRICKWAY · THE SECOND PLATE` wordmark mirrored across loading, rotate-lock, app-install, and favicon surfaces, plus Android `manifest.webmanifest` and dynamic iOS `180×180` touch icon.
- Smooth helmet-lift animation, extended bike chase with rolling choices, curb arrival + blocked till during first date + seated dining cutscenes.
- Mad drivers reacting to crashes and locked car doors, roaming NPC street bikes with unique plates, and FUNLUND ride cutscenes.

## Alder House, Desktop Fullscreen, Retina & Race Fixes

- Removed both Alder House and B1 staircases, extended the upper gallery slab, added the `01 · 02 · B1` upper-floor elevator, relocated the framed art and console to the open ground-floor west gallery wall, and fixed the B1 elevator + Eliza-call teleport bug.
- Built the 5-act **The Late Shift** overnight Master Chef cutscene triggered on entering Alder House (and replayable from the bed): moonlit sleep side by side, tuck-in, elevator descent, chopping/sear-toss/sunrise plating montage, and morning tasting payoff restoring 100 HP.
- Remade the Monocraft pixel-grid logo, favicon, and mobile app icons in warm heist gold and molten amber-crimson; enabled `#screen16` fullscreen toggle on desktop PC; raised Retina caps (`6.2 MP` / `2×` DPR / `16×` anisotropy) for MacBook Air M4 sharpness; promoted `CONTINUE` for returning saves; and fixed the Grand Prix F1 and MotoGP launch ReferenceError.

## Gallery

### Gold Branding, Fullscreen & Returning Save

| Warm Gold Monocraft Title | Returning Save (`CONTINUE` Hero) |
| --- | --- |
| ![Gold Title](images/brand-entry1.jpg) | ![Returning M4](images/returning-m4.jpg) |

| Monocraft Wordmark Crop | PC Fullscreen HUD |
| --- | --- |
| ![Wordmark](images/monocraft-logo.png) | ![PC Fullscreen](images/pc-hud-1280.jpg) |

### Alder House Lift Redesign & Master Chef Cutscene

| Moonlit Sleep (Act 1) | Prep & Chop (Act 4A) |
| --- | --- |
| ![Act 1 Bed](images/house-act1-bed.jpg) | ![Act 4A Chop](images/house-act4a-chop.jpg) |

| Sizzle & Pan Toss (Act 4B) | Sunrise Plating (Act 4C) |
| --- | --- |
| ![Act 4B Toss](images/house-act4b-toss.jpg) | ![Act 4C Plate](images/house-act4c-plate.jpg) |

| First Taste & Love (Act 5B) | Ground Gallery (No Stairs) |
| --- | --- |
| ![Act 5B Love](images/house-act5b-love.jpg) | ![Ground West](images/alder-ground-nostair.jpg) |

| Upper Elevator (`01 · 02 · B1`) | B1 Garage Lift (No Stairs) |
| --- | --- |
| ![Upper Lift](images/alder-upper-lift.jpg) | ![B1 Lift](images/b1-no-stairs.jpg) |

### Branding & Outings

| Loading Screen (1) | Loading Screen (2) |
| --- | --- |
| ![Loading 1](images/brand-entry1.jpg) | ![Loading 2](images/brand-entry2.jpg) |

| Date Curb Arrival | Date Table |
| --- | --- |
| ![Date Curb](images/date-curb.jpg) | ![Date Table](images/date-table.jpg) |

| Date Bite | Helmet Lift |
| --- | --- |
| ![Date Bite](images/date-bite.jpg) | ![Helmet Lift](images/movie-helmet-lift.jpg) |

| Bike Chase Crossing | Traffic Crash Rage |
| --- | --- |
| ![Crossing](images/movie-crossing.jpg) | ![Crash Rage](images/traffic-crash.jpg) |

| Roaming Street Bikes | FUNLUND Ride Cutscene |
| --- | --- |
| ![Street Bikes](images/traffic-riders.jpg) | ![FUNLUND Ride](images/ride-0-rail.jpg) |

### Harbour PD · Block B Jail

| Cell 08 & Neighbours | Guard Corridor |
| --- | --- |
| ![Cell 08](images/jail-cell.jpg) | ![Corridor](images/jail-patrol.jpg) |

| Mess Hall | Workshop & Washers |
| --- | --- |
| ![Mess Hall](images/jail-mess.jpg) | ![Workshop](images/jail-workshop.jpg) |

| Exercise Yard | Security Room |
| --- | --- |
| ![Exercise Yard](images/jail-yard.jpg) | ![Security Room](images/jail-security.jpg) |

| Breaker Sabotage | Jump Shot Cutscene |
| --- | --- |
| ![Breaker](images/jail-breaker.jpg) | ![Hoop Shot](images/jail-hoop.jpg) |

| Busted Cutscene | Rusty Donut Trade |
| --- | --- |
| ![Caught](images/jail-caught.jpg) | ![Rusty Trade](images/cut-rusty.jpg) |

### Jail Action Cutscenes

| Lift Keycard | Security Door Breach |
| --- | --- |
| ![Keycard](images/cut-card.jpg) | ![Security Breach](images/cut-door.jpg) |

| Payphone Call | Donut Grab |
| --- | --- |
| ![Payphone](images/cut-phone.jpg) | ![Donut Grab](images/cut-donut.jpg) |

| Mess Table Donut | Stamp BW 19 Plate |
| --- | --- |
| ![Eat Donut](images/cut-eat.jpg) | ![Stamp Plate](images/cut-stamp.jpg) |

| Fold Uniform | Pry Drain Grate |
| --- | --- |
| ![Fold Uniform](images/cut-fold.jpg) | ![Pry Grate](images/cut-grate.jpg) |
