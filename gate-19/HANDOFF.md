# Gate 19 source handoff

Download the **BRICKWAY-v0.227-Source-Handoff.zip** asset from the [Gate 19 release](https://github.com/Ryan-Khan/BRICKWAY/releases/tag/v0.227) for editable game files. The repository folder contains the built game, preview and documentation.

After extracting, open `outputs/BRICKWAY-v0.227.html` for the full game or `outputs/BRICKWAY-Chapter-II.html` for quick access to the story and flight previews.

## Rebuild

From the extracted project directory, use Node.js 22 or newer with npm. The preview build writes into the included outputs folder.

```sh
cd work/cut
npm ci
node build.cjs
node screening.cjs
```

Open `BRICKWAY-Offline.html` for the rebuilt game. The separate `index.html` generated inside work/cut uses a network import during development.

## Check the game

Set CHROMIUM to an installed Chrome or Chromium executable if it is outside /usr/bin/google-chrome. The browser checks use Playwright.

```sh
node airportAccessTest.cjs
node airportAccessTest.cjs --mobile
node concourseTest.cjs
node concourseTest.cjs --mobile
node meetingTest.cjs
node meetingTest.cjs --mobile
node clubTest.cjs
node cabTest.cjs
node gatePreviewTest.cjs
node asphaltTest.cjs
node asphaltTest.cjs --mobile
node trafficLightTest.cjs
node fleetTest.cjs
node showroomTest.cjs
node duoTest.cjs garage
node inspect.cjs streetScenesTest.cjs
node inspect.cjs pistonTest.cjs
node inspect.cjs arrestTest.cjs
node pacingTest.cjs
```

The tests exercise automatic doors, check-in, arcade attendance, meetup invitations, both reunion scenes, passenger controls, boarding, baggage, traffic, brick contacts, road reflections, weather modes and dialogue timing. Mobile runs simulate portrait touch in Chrome. A physical phone performance pass remains open.

## Source map

- `pit.js` stages the workshop and handover. `goods.js` builds product models, thumbnails and receipts.
- `story.js`, `burnout.js` and `wreck.js` stage the new endings. The scene outline is in `LOSS-SCENES.md`.
- `city.js` builds signal heads. `streetCars.js` reads their phases and `cityplay.js` moves traffic.
- `coffeeDate.js` directs the reunion. `flip.js` handles calls and `arcade.js` selects a practice opponent when the companion is absent.
- `terminal.js`, `islands.js` and `metro.js` control gate scenes, the flight timeline, cameras and return to city play.
- `weatherFX.js`, `streetLight.js`, `finish.js` and `cinema.js` control the forecast, reflections and lighting.
- `brickDynamics.js`, `cityDetail.js` and `streetCars.js` handle loose bricks, walking and traffic.
- `voiceTracks.js` contains precomputed mouth cues. Reanalyse updated clips with Python 3, NumPy, FFmpeg and `python3 voiceAnalysis.py`.
- See the included motion, print, font and audio credits. The ZIP contains no player saves or installed dependencies.
