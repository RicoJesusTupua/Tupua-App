/**
 * Pixel LED Codex: deterministic neural-inspired layer simulation.
 *
 * This is an educational signal-flow model, not a trained neural network,
 * biological brain model, physical LED controller, or measurement system.
 */

export const PIXEL_LED_MODEL_VERSION = "pixel-led-layer-model-v1";

export const PIXEL_LED_LAYERS = Object.freeze([
  { id: "01-input-capture", name: "Input Capture" },
  { id: "02-normalization", name: "Normalization" },
  { id: "03-feature-extraction", name: "Feature Extraction" },
  { id: "04-context-encoding", name: "Context Encoding" },
  { id: "05-relationship-mapping", name: "Relationship Mapping" },
  { id: "06-signal-propagation", name: "Signal Propagation" },
  { id: "07-attention-prioritization", name: "Attention & Prioritization" },
  { id: "08-integration-fusion", name: "Integration & Fusion" },
  { id: "09-decision-support", name: "Decision Support" },
  { id: "10-visualization-mapping", name: "Visualization Mapping" },
  { id: "11-feedback-revision", name: "Feedback & Revision" }
]);

const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));

function assertFiniteVector(values) {
  if (!Array.isArray(values) || values.length === 0 ||
      values.some(value => typeof value !== "number" || !Number.isFinite(value))) {
    throw new TypeError("input must be a non-empty array of finite numbers");
  }
}

export function runPixelLedSimulation(input, options = {}) {
  assertFiniteVector(input);
  const gain = options.gain ?? 1;
  const bias = options.bias ?? 0;
  if (!Number.isFinite(gain) || gain < 0 || gain > 2) {
    throw new RangeError("gain must be finite and between 0 and 2");
  }
  if (!Number.isFinite(bias) || bias < -1 || bias > 1) {
    throw new RangeError("bias must be finite and between -1 and 1");
  }

  const normalized = input.map(value => clamp(value));
  const mean = normalized.reduce((sum, value) => sum + value, 0) / normalized.length;
  const layers = PIXEL_LED_LAYERS.map((layer, index) => {
    const activation = clamp(index === 0 ? mean : (mean * gain + bias) * (0.9 + index * 0.01));
    return Object.freeze({
      id: layer.id,
      name: layer.name,
      activation: Number(activation.toFixed(6)),
      status: "SIMULATED"
    });
  });

  return Object.freeze({
    model_version: PIXEL_LED_MODEL_VERSION,
    status: "SIMULATED",
    physical_measurement: false,
    input_count: input.length,
    layers: Object.freeze(layers)
  });
}

/**
 * Demonstration-only feedback adjustment. The caller supplies a target for a
 * synthetic example; the source sample is never mutated.
 */
export function adjustPixelLedGain(currentGain, observed, target, options = {}) {
  const learningRate = options.learningRate ?? 0.1;
  const minGain = options.minGain ?? 0;
  const maxGain = options.maxGain ?? 2;
  for (const [name, value] of Object.entries({ currentGain, observed, target, learningRate, minGain, maxGain })) {
    if (typeof value !== "number" || !Number.isFinite(value)) {
      throw new TypeError(`${name} must be a finite number`);
    }
  }
  if (minGain < 0 || maxGain > 2 || minGain > maxGain) {
    throw new RangeError("gain bounds must satisfy 0 <= minGain <= maxGain <= 2");
  }
  if (learningRate < 0 || learningRate > 1) {
    throw new RangeError("learningRate must be between 0 and 1");
  }
  if (observed < 0 || observed > 1 || target < 0 || target > 1) {
    throw new RangeError("observed and target must be between 0 and 1");
  }
  const error = target - observed;
  return Object.freeze({
    gain: clamp(currentGain + learningRate * error, minGain, maxGain),
    error: Number(error.toFixed(6)),
    status: "SIMULATED_FEEDBACK"
  });
}
