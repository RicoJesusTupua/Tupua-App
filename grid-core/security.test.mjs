import test from "node:test";
import assert from "node:assert/strict";
import {
  authorize,
  permissionsForRole,
  requiresHumanApproval,
  validateHumanApproval,
  integrationDefaultState
} from "./access-control.mjs";
import { createAuditEvent, labelMetric } from "./audit.mjs";

test("unknown roles and malformed actors fail closed", () => {
  assert.equal(authorize({ id: "u1", role: "unknown" }, "grid:status:read"), false);
  assert.equal(authorize(null, "grid:status:read"), false);
  assert.equal(authorize({ id: "", role: "architect" }, "grid:config:write"), false);
  assert.deepEqual(permissionsForRole("unknown"), []);
});

test("roles receive only their declared permissions", () => {
  assert.equal(authorize({ id: "u1", role: "public" }, "grid:status:read"), true);
  assert.equal(authorize({ id: "u1", role: "public" }, "grid:audit:read"), false);
  assert.equal(authorize({ id: "u2", role: "operator" }, "grid:tasks:create"), true);
  assert.equal(authorize({ id: "u2", role: "operator" }, "grid:config:write"), false);
});

test("only explicitly recognized low-impact actions skip approval", () => {
  assert.equal(requiresHumanApproval("production.deploy"), true);
  assert.equal(requiresHumanApproval("grid.status.refresh"), false);
  assert.equal(requiresHumanApproval("unknown.future.action"), true);
  assert.equal(requiresHumanApproval(undefined), true);
});

test("high-impact approval requires trusted verification, scope, independence, and expiry", () => {
  const requester = { id: "person-a" };
  const base = {
    status: "approved",
    action: "production.deploy",
    target: "service-x",
    approver_id: "person-b",
    expires_at: 2000
  };
  const args = { requester, approval: base, action: "production.deploy", target: "service-x", now: 1000 };

  assert.equal(validateHumanApproval(args).reason, "approval_not_verified_by_trusted_service");
  assert.equal(validateHumanApproval({ ...args, approvalVerified: true }).allowed, true);
  assert.equal(validateHumanApproval({
    ...args, approvalVerified: true, approval: { ...base, approver_id: "person-a" }
  }).reason, "independent_human_approval_required");
  assert.equal(validateHumanApproval({
    ...args, approvalVerified: true, target: "other-service"
  }).reason, "approval_scope_mismatch");
  assert.equal(validateHumanApproval({
    ...args, approvalVerified: true, approval: { ...base, expires_at: 1000 }
  }).reason, "approval_expired_or_invalid");
  assert.equal(validateHumanApproval({
    ...args, approvalVerified: true, approval: null
  }).reason, "approval_missing_or_not_approved");
  assert.equal(validateHumanApproval({
    ...args, approvalVerified: true, approval: { ...base, approver_id: " " }
  }).reason, "independent_human_approval_required");
});

test("integrations are disabled by default", () => {
  assert.deepEqual(integrationDefaultState(), { status: "disabled", permissions: [] });
});

test("audit events retain only allowlisted machine codes and omit identifiers", () => {
  const event = createAuditEvent({
    actorType: "human",
    actorId: "private-user-id",
    action: "integration.request",
    targetType: "integration",
    targetId: "private-provider-id",
    outcome: "denied",
    approvalId: "private-approval-id",
    correlationId: "private-correlation-id",
    details: {
      reason_code: "approval_required",
      resource_class: "integration",
      api_key: "secret-value",
      email: "person@example.test",
      note: "secret embedded in an innocent-looking free-text field",
      safe_reason: "approval required",
      nested: { token: "secret" }
    },
    timestamp: "2026-11-19T11:00:00.000Z"
  });
  assert.deepEqual(event.details, {
    reason_code: "approval_required",
    resource_class: "integration"
  });
  assert.equal("actor_id" in event, false);
  assert.equal("target_id" in event, false);
  assert.equal("approval_id" in event, false);
  assert.equal("correlation_id" in event, false);
  assert.throws(() => createAuditEvent({}), TypeError);\n  assert.throws(() => createAuditEvent({ actorType: "human with private details", action: "read", targetType: "grid", outcome: "allowed" }), TypeError);
});

test("audit detail values must be short machine-readable codes", () => {
  const event = createAuditEvent({
    actorType: "service",
    action: "grid.read",
    targetType: "grid",
    outcome: "allowed",
    details: {
      reason_code: "valid_code-1",
      result_code: "email person@example.test",
      policy_version: "v1"
    }
  });
  assert.deepEqual(event.details, {
    reason_code: "valid_code-1",
    policy_version: "v1"
  });
});

test("metrics require explicit provenance labels", () => {
  assert.equal(labelMetric({ name: "cpu", value: 12, unit: "%", sourceType: "measured" }).source_type, "measured");
  assert.equal(labelMetric({ name: "demo", value: 100, unit: "units", sourceType: "simulated" }).source_type, "simulated");
  assert.throws(() => labelMetric({ name: "unknown", value: 1, unit: "x", sourceType: "live" }), TypeError);
  assert.throws(() => labelMetric({ name: "bad", value: Infinity, unit: "x", sourceType: "measured" }), TypeError);
});
