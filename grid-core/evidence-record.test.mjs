import test from "node:test";
import assert from "node:assert/strict";
import { validateEvidenceRecord } from "./evidence-record.mjs";

const validRecord = () => ({
  record_id: "record-001",
  record_type: "email",
  source: {
    source_type: "email_provider",
    source_label: "Gmail — user-selected project correspondence",
    source_record_id: "message-123",
    content_sha256: "a".repeat(64)
  },
  created_at: "2026-11-30T12:00:00Z",
  imported_at: "2026-11-30T12:10:00Z",
  classification: "unresolved_inquiry",
  verification_status: "unreviewed",
  privacy_class: "confidential",
  consent_basis: "explicit_consent",
  content: { representation: "protected_pointer", protected_pointer: "vault://records/record-001" },
  derived_from: ["source-001"],
  revision: 1
});

test("accepts a well-formed provenance-aware record", () => {
  assert.deepEqual(validateEvidenceRecord(validRecord()), { valid: true, errors: [] });
});

test("rejects non-object records and unknown fields", () => {
  assert.equal(validateEvidenceRecord(null).valid, false);
  const record = validRecord();
  record.unapproved = true;
  assert.ok(validateEvidenceRecord(record).errors.some(error => error.includes("unknown field")));
});

test("rejects missing source lineage and invalid dates", () => {
  const record = validRecord();
  delete record.source.source_label;
  record.created_at = "yesterday";
  const result = validateEvidenceRecord(record);
  assert.equal(result.valid, false);
  assert.ok(result.errors.some(error => error.includes("source_label")));
  assert.ok(result.errors.some(error => error.includes("created_at")));
});

test("rejects unsupported classifications and privacy labels", () => {
  const record = validRecord();
  record.classification = "certain";
  record.privacy_class = "secret";
  const result = validateEvidenceRecord(record);
  assert.equal(result.valid, false);
  assert.ok(result.errors.some(error => error.includes("classification")));
  assert.ok(result.errors.some(error => error.includes("privacy_class")));
});

test("requires protected pointers for pointer-based content", () => {
  const record = validRecord();
  record.content = { representation: "protected_pointer" };
  assert.ok(validateEvidenceRecord(record).errors.some(error => error.includes("protected_pointer")));
});

test("requires redaction notes for redacted excerpts", () => {
  const record = validRecord();
  record.content = { representation: "redacted_excerpt", text: "masked text" };
  assert.ok(validateEvidenceRecord(record).errors.some(error => error.includes("redacted_excerpt")));
});

test("rejects duplicate lineage IDs and malformed hashes", () => {
  const record = validRecord();
  record.derived_from = ["source-001", "source-001"];
  record.source.content_sha256 = "not-a-hash";
  const result = validateEvidenceRecord(record);
  assert.ok(result.errors.some(error => error.includes("derived_from")));
  assert.ok(result.errors.some(error => error.includes("content_sha256")));
});

test("verified status requires a dated human review record", () => {
  const record = validRecord();
  record.verification_status = "verified_within_scope";
  assert.equal(validateEvidenceRecord(record).valid, false);
  record.review = { reviewer_role: "independent_reviewer", reviewed_at: "2026-11-30T12:30:00Z" };
  assert.equal(validateEvidenceRecord(record).valid, true);
});

test("email-provider imports require a documented consent or processing basis", () => {
  const record = validRecord();
  record.consent_basis = "unknown";
  assert.ok(validateEvidenceRecord(record).errors.some(error => error.includes("documented basis")));
});
