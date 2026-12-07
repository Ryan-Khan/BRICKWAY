const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const html = fs.readFileSync(process.env.BRICKWAY_HTML || path.join(__dirname, 'index.html'), 'utf8');
function inlineCore(id, name) {
  const source = html.match(new RegExp('<script id="' + id + '">([\\s\\S]*?)</script>'));
  assert.ok(source, id + ' is included in the game');
  return vm.runInNewContext(source[1] + '\n' + name);
}

const show = inlineCore('show-core', 'ShowCore');
const rumble = inlineCore('rumble-core', 'RumbleCore');

test('the finish clip brakes smoothly and the pass-by is centered on the camera', () => {
  const points = [
    { time: 0, speed: 100, distance: 0 },
    { time: 0.85, speed: 85, distance: 78.625 },
    { time: 1.9, speed: 45, distance: 146.875 },
    { time: 2.65, speed: 18, distance: 170.5 },
  ];
  const run = { points, apex: { time: 1.325 }, end: points.at(-1) };
  assert.equal(show.finishDistance(run, -1), 0);
  for (const point of points) {
    assert.ok(Math.abs(show.finishDistance(run, point.time) - point.distance) < 1e-9);
  }
  assert.ok(Math.abs(show.finishDistance(run, 0.425) - 40.90625) < 1e-9);
  assert.equal(show.finishDistance(run, 4), run.end.distance);
  const pass = show.passWindow(run);
  assert.equal(pass.end, run.end.time);
  assert.ok(Math.abs((pass.start + pass.end) / 2 - run.apex.time) < 1e-9);
  const curve = show.passCurve(48);
  assert.ok(curve[0].ratio > curve[24].ratio && curve[24].ratio > curve[48].ratio);
  assert.ok(curve[0].pan < 0 && curve[48].pan > 0);
  assert.ok(curve[24].gain > curve[0].gain);
  assert.equal(curve[48].gain, 0);
});

test('all four wheels leave, seat, then show the release signal within the pit clock', () => {
  assert.equal(show.PIT.seconds, 3);
  assert.ok(show.jackLift(0.7) > 0.35);
  assert.equal(show.jackLift(show.PIT.lamp[0] + 0.1), 0);
  for (let corner = 0; corner < 4; corner++) {
    const removed = show.removeAt(corner);
    const fitted = show.installAt(corner) + show.PIT.installSpan;
    assert.ok(fitted < show.PIT.lamp[0]);
    assert.equal(show.carWheelHidden(removed - 0.01, corner), false);
    assert.equal(show.carWheelHidden(removed + 0.01, corner), true);
    assert.ok(show.oldWheelPose(removed + 0.3, corner, 0.38).x > 4.23);
    assert.equal(show.carWheelHidden(fitted, corner), false);
    assert.equal(show.newWheelPose(fitted, corner, 0.38).visible, false);
  }
});

test('F1 braking responds to pedal position, tyre grip and corner load without adding speed', () => {
  const stop = (demand, grip, cornerTraction) => show.brakeSpeed(86, 80, 0.05, demand, grip, cornerTraction);
  assert.ok(stop(1, 1, 1) < stop(0.5, 1, 1));
  assert.ok(stop(1, 1, 1) < stop(1, 0.6, 1));
  assert.ok(stop(1, 1, 1) < stop(1, 1, 0));
  assert.equal(show.brakeSpeed(3, 0, 0.05, 1, 1, 1), 0);
  assert.equal(show.brakeSpeed(-2, -4, 0.05, 1, 1, 1), -4);
});

test('rumble falls back to legacy pulses, then retries the preferred output after cooldown', async () => {
  const standard = { id: 'standard', mapping: 'standard', buttons: [{}] };
  const generic = { id: 'generic', mapping: '', buttons: [{}] };
  assert.equal(rumble.pickDrivingPad([generic, standard], null, pad => pad.id).pad, standard);
  assert.equal(rumble.pickDrivingPad([generic, standard], 'generic', pad => pad.id).pad, generic);
  const player = {
    vibrationActuator: { effects: ['trigger-rumble'], playEffect() {} },
    hapticActuators: [{ pulse() {} }],
  };
  const channel = rumble.createChannel();
  const effects = rumble.hapticOutputs(player);
  const seen = [];
  const send = ({ type }) => {
    seen.push(type);
    return type === 'pulse';
  };
  for (let now = 0; now < 3; now++) assert.equal(await rumble.deliver(effects, channel, now, send), 'sent');
  assert.deepEqual(seen, ['trigger-rumble', 'dual-rumble', 'pulse', 'trigger-rumble', 'dual-rumble', 'pulse', 'pulse']);
  seen.length = 0;
  await rumble.deliver(effects, channel, rumble.COOLDOWN_MS + 1, send);
  assert.deepEqual(seen, ['trigger-rumble', 'dual-rumble', 'pulse']);
});
