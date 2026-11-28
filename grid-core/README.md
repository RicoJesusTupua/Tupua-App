# Tupua Eternal Grid — Security Foundation

**Status:** Development prototype. Not deployed; not a security certification.

This module is the first isolated implementation slice for the Eternal Grid. It provides dependency-free policy helpers for permission checks, approval gating, audit-data minimization, and telemetry provenance.

## Scope

- Deny access by default for unknown roles and permissions.
- Require approval for high-impact and unknown actions; only a small explicit set of low-impact actions skips that gate.
- Require a trusted server-side approval-verification step before an approval can pass.
- Retain only allowlisted, machine-readable audit detail codes; omit arbitrary text and direct actor/target identifiers.
- Require telemetry values to declare whether they are measured, estimated, or simulated.

## Explicit limitations

These helpers are not an authentication system, identity provider, database policy, encryption layer, secrets manager, network firewall, or complete audit service. The `approvalVerified` flag is a contract for trusted server code, not a cryptographic check. A caller must authenticate identities, verify approver authority, retrieve approval records from a trusted store, and enforce authorization on the server for every request. Client-side checks are not a security boundary.

The audit helper deliberately omits direct identifiers, but it cannot guarantee anonymity when combined with other data. Do not place sensitive information in audit event fields. No API integrations, external network requests, production deployment, or autonomous execution are included. All integration providers remain disabled by default.

The Life Record page remains a local-only prototype backed by unencrypted browser storage. Do not use it for confidential or sensitive records.

## Run tests

From the repository root:

```sh
node --test grid-core/*.test.mjs
```

## Next required work

1. Select and review the actual Base44 development project and its access model.
2. Implement server-side authentication, action allowlists, and row/entity access policies.
3. Verify approvals through a trusted server-side service.
4. Store credentials only in the platform's server-side secret store.
5. Implement encrypted private storage and durable, access-controlled audit persistence.
6. Add rate limiting, input validation, backup/restore, and incident response.
7. Independently review the implementation before any hosted release.
