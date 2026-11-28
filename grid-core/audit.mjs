const ALLOWED_DETAIL_KEYS = new Set([
  "reason_code",
  "resource_class",
  "policy_version",
  "result_code"
]);

// Audit details accept short machine-readable codes only, never free text.
function minimizeDetails(details) {
  if (!details || typeof details !== "object" || Array.isArray(details)) return {};
  const clean = {};
  for (const [key, value] of Object.entries(details)) {
    if (!ALLOWED_DETAIL_KEYS.has(key)) continue;
    if (typeof value !== "string" || !/^[a-z0-9][a-z0-9._:-]{0,63}$/i.test(value)) continue;
    clean[key] = value;
  }
  return clean;
}

/**
 * Produce a minimized audit event. Actor/target identifiers and arbitrary
 * detail text are deliberately omitted. Persistence, immutability, access
 * control, and retention must be supplied by a trusted server-side service.
 */
export function createAuditEvent({
  actorType,
  action,
  targetType,
  outcome,
  details = {},
  timestamp = new Date().toISOString()
}) {
  const required = [actorType, action, targetType, outcome, timestamp];
  if (required.some((value) => typeof value !== "string" || value.trim() === "")) {
    throw new TypeError("Audit event is missing a required string field");
  }

  return Object.freeze({
    actor_type: actorType,
    action,
    target_type: targetType,
    outcome,
    timestamp,
    details: minimizeDetails(details)
  });
}

export function labelMetric({ name, value, unit, sourceType }) {
  if (typeof name !== "string" || name.trim() === "") throw new TypeError("Metric name is required");
  if (typeof value !== "number" || !Number.isFinite(value)) throw new TypeError("Metric value must be finite");
  if (typeof unit !== "string" || unit.trim() === "") throw new TypeError("Metric unit is required");
  if (!["measured", "estimated", "simulated"].includes(sourceType)) {
    throw new TypeError("Metric sourceType must be measured, estimated, or simulated");
  }
  return Object.freeze({ name, value, unit, source_type: sourceType });
}
