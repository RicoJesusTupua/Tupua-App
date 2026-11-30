/**
 * Tupua evidence-record validation.
 *
 * Validates structure and provenance metadata only. It does not authenticate
 * a source, establish truth, verify consent, encrypt content, or persist data.
 */

const ENUMS = Object.freeze({
  record_type: new Set(["testimony", "email", "document", "observation", "research_note", "system_event", "proposal"]),
  source_type: new Set(["user_entry", "email_provider", "file_upload", "github", "web", "system"]),
  classification: new Set(["experience", "observation", "interpretation", "verified_fact", "unresolved_inquiry", "proposal", "system_event"]),
  verification_status: new Set(["unreviewed", "corroborated", "disputed", "verified_within_scope", "unable_to_verify"]),
  privacy_class: new Set(["public", "internal", "confidential", "highly_sensitive"]),
  consent_basis: new Set(["user_provided", "explicit_consent", "public_source", "other_documented_basis", "not_applicable", "unknown"]),
  representation: new Set(["inline_text", "protected_pointer", "redacted_excerpt"]),
  reviewer_role: new Set(["operator", "authorized", "architect", "independent_reviewer"])
});

const hasOwn = (value, key) => Object.prototype.hasOwnProperty.call(value, key);
const isObject = value => value !== null && typeof value === "object" && !Array.isArray(value);
const isNonEmptyString = value => typeof value === "string" && value.trim().length > 0;
const isDateTime = value => typeof value === "string" &&
  /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/.test(value) &&
  Number.isFinite(Date.parse(value));

function rejectUnknownKeys(value, allowed, path, errors) {
  for (const key of Object.keys(value)) {
    if (!allowed.has(key)) errors.push(`${path}.${key}: unknown field`);
  }
}

export function validateEvidenceRecord(record) {
  const errors = [];
  if (!isObject(record)) {
    return { valid: false, errors: ["record: must be an object"] };
  }

  rejectUnknownKeys(record, new Set([
    "record_id", "record_type", "source", "created_at", "imported_at",
    "author_attribution", "classification", "verification_status",
    "privacy_class", "consent_basis", "content", "derived_from", "review", "revision"
  ]), "record", errors);

  if (!isNonEmptyString(record.record_id) || record.record_id.length > 128) {
    errors.push("record.record_id: must be a non-empty string of at most 128 characters");
  }
  if (!ENUMS.record_type.has(record.record_type)) errors.push("record.record_type: unsupported value");
  if (!isDateTime(record.created_at)) errors.push("record.created_at: must be an ISO date-time with timezone");
  if (!isDateTime(record.imported_at)) errors.push("record.imported_at: must be an ISO date-time with timezone");
  if (record.author_attribution !== undefined &&
      (typeof record.author_attribution !== "string" || record.author_attribution.length > 512)) {
    errors.push("record.author_attribution: must be a string of at most 512 characters");
  }

  if (!isObject(record.source)) {
    errors.push("record.source: must be an object");
  } else {
    rejectUnknownKeys(record.source, new Set([
      "source_type", "source_label", "source_record_id", "source_uri", "content_sha256"
    ]), "record.source", errors);
    if (!ENUMS.source_type.has(record.source.source_type)) errors.push("record.source.source_type: unsupported value");
    if (!isNonEmptyString(record.source.source_label) || record.source.source_label.length > 256) {
      errors.push("record.source.source_label: must be a non-empty string of at most 256 characters");
    }
    if (record.source.source_record_id !== undefined &&
        (typeof record.source.source_record_id !== "string" || record.source.source_record_id.length > 512)) {
      errors.push("record.source.source_record_id: invalid value");
    }
    if (record.source.source_uri !== undefined) {
      try {
        const url = new URL(record.source.source_uri);
        if (!["https:", "http:"].includes(url.protocol)) throw new Error("scheme");
      } catch {
        errors.push("record.source.source_uri: must be an HTTP(S) URL");
      }
    }
    if (record.source.content_sha256 !== undefined &&
        (typeof record.source.content_sha256 !== "string" || !/^[a-fA-F0-9]{64}$/.test(record.source.content_sha256))) {
      errors.push("record.source.content_sha256: must be a 64-character hexadecimal digest");
    }
  }

  if (!ENUMS.classification.has(record.classification)) errors.push("record.classification: unsupported value");
  if (!ENUMS.verification_status.has(record.verification_status)) errors.push("record.verification_status: unsupported value");
  if (!ENUMS.privacy_class.has(record.privacy_class)) errors.push("record.privacy_class: unsupported value");
  if (record.consent_basis !== undefined && !ENUMS.consent_basis.has(record.consent_basis)) {
    errors.push("record.consent_basis: unsupported value");
  }
  if (record.source?.source_type === "email_provider" &&
      (!record.consent_basis || record.consent_basis === "unknown")) {
    errors.push("record.consent_basis: a documented basis is required for email-provider imports");
  }

  if (!isObject(record.content)) {
    errors.push("record.content: must be an object");
  } else {
    rejectUnknownKeys(record.content, new Set(["representation", "text", "protected_pointer", "redaction_note"]), "record.content", errors);
    const representation = record.content.representation;
    if (!ENUMS.representation.has(representation)) errors.push("record.content.representation: unsupported value");
    if (representation === "inline_text" && typeof record.content.text !== "string") {
      errors.push("record.content.text: required for inline_text");
    }
    if (representation === "protected_pointer" && !isNonEmptyString(record.content.protected_pointer)) {
      errors.push("record.content.protected_pointer: required for protected_pointer");
    }
    if (representation === "redacted_excerpt" &&
        (typeof record.content.text !== "string" || !isNonEmptyString(record.content.redaction_note))) {
      errors.push("record.content: redacted_excerpt requires text and redaction_note");
    }
    if (record.content.protected_pointer !== undefined &&
        (typeof record.content.protected_pointer !== "string" || record.content.protected_pointer.length > 2048)) {
      errors.push("record.content.protected_pointer: invalid value");
    }
    if (record.content.redaction_note !== undefined &&
        (typeof record.content.redaction_note !== "string" || record.content.redaction_note.length > 1024)) {
      errors.push("record.content.redaction_note: invalid value");
    }
  }

  if (record.derived_from !== undefined &&
      (!Array.isArray(record.derived_from) ||
       record.derived_from.some(item => !isNonEmptyString(item)) ||
       new Set(record.derived_from).size !== record.derived_from.length)) {
    errors.push("record.derived_from: must contain unique non-empty record IDs");
  }

  if (record.review !== undefined) {
    if (!isObject(record.review)) {
      errors.push("record.review: must be an object");
    } else {
      rejectUnknownKeys(record.review, new Set(["reviewer_role", "reviewed_at", "notes"]), "record.review", errors);
      if (record.review.reviewer_role !== undefined && !ENUMS.reviewer_role.has(record.review.reviewer_role)) {
        errors.push("record.review.reviewer_role: unsupported value");
      }
      if (record.review.reviewed_at !== undefined && !isDateTime(record.review.reviewed_at)) {
        errors.push("record.review.reviewed_at: must be an ISO date-time with timezone");
      }
      if (record.review.notes !== undefined &&
          (typeof record.review.notes !== "string" || record.review.notes.length > 4000)) {
        errors.push("record.review.notes: must be a string of at most 4000 characters");
      }
    }
  }

  if (record.verification_status === "verified_within_scope" &&
      (!isObject(record.review) || !ENUMS.reviewer_role.has(record.review.reviewer_role) || !isDateTime(record.review.reviewed_at))) {
    errors.push("record.review: verified records require a reviewer role and reviewed_at timestamp");
  }

  if (record.revision !== undefined && (!Number.isInteger(record.revision) || record.revision < 1)) {
    errors.push("record.revision: must be a positive integer");
  }

  return { valid: errors.length === 0, errors };
}
