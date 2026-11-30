import test from "node:test";
import assert from "node:assert/strict";
import {
  PIXEL_LED_LAYERS,
  runPixelLedSimulation,
  adjustPixelLedGain
} from "./layer-model.mjs";

test("defines exactly eleven ordered conceptual layers", () => {
  assert.equal(PIXEL_LED_LAYERS.length, 11);
  assert.equal(new Set(PIXEL_LED_LAYERS.map(layer => layer.id)).size, 11);
});

test("produces deterministic bounded simulated activations", () => {
  const first = runPixelLedSimulation([0.2, 0.4, 0.8]);
  const second = runPixelLedSimulation([0.2, 0.4, 0.8]);
  assert.deepEqual(first, second);
  assert.equal(first.layers.length, 11);
  assert.equal(first.status, "SIMULATED");
  assert.equal(first.physical_measurement, false);
  for (const layer of first.layers) {
    assert.ok(Number.isFinite(layer.activation));
    assert.ok(layer.activation >= 0 && layer.activation <= 1);
    assert.equal(layer.status, "SIMULATED");
  }
});

test("rejects empty, non-numeric, and non-finite inputs", () => {
  assert.throws(() => runPixelLedSimulation([]), TypeError);
  assert.throws(() => runPixelLedSimulation([1, "x"]), TypeError);
  assert.throws(() => runPixelLedSimulation([NaN]), TypeError);
  assert.throws(() => runPixelLedSimulation([Infinity]), TypeError);
});

test("rejects out-of-range model parameters", () => {
  assert.throws(() => runPixelLedSimulation([0.5], { gain: 3 }), RangeError);
  assert.throws(() => runPixelLedSimulation([0.5], { bias: -2 }), RangeError);
});

test("feedback adjusts only a bounded gain using supplied target error", () => {
  const result = adjustPixelLedGain(1, 0.4, 0.8, { learningRate: 0.25 });
  assert.deepEqual(result, { gain: 1.1, error: 0.4, status: "SIMULATED_FEEDBACK" });
  assert.equal(adjustPixelLedGain(1.95, 0, 1).gain, 2);
});

test("feedback rejects invalid values and learning rates", () => {
  assert.throws(() => adjustPixelLedGain(1, NaN, 0.5), TypeError);
  assert.throws(() => adjustPixelLedGain(1, 0.2, 0.5, { learningRate: 2 }), RangeError);
  assert.throws(() => adjustPixelLedGain(1, -0.1, 0.5), RangeError);
});
