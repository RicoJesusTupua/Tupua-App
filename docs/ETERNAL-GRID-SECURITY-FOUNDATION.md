# Tupua Eternal Grid — Security Foundation

**Status:** Implemented as an isolated development prototype on `feat/tupua-eternal-grid-security-dev`. Not merged, deployed, or security-certified.

## Build configuration

- First target: Eternal Grid.
- Scope: development only.
- First priority: security.
- Existing production behavior: unchanged.
- External integrations: disabled by default.

## Implemented in this branch

- `grid-core/access-control.mjs`: role/permission helper; only explicitly recognized low-impact actions skip the approval requirement; high-impact and unknown actions require approval.
- `grid-core/audit.mjs`: allowlisted machine-code audit details; arbitrary free text and actor/target/approval/correlation identifiers are omitted; telemetry provenance labels remain mandatory.
- `grid-core/security.test.mjs`: offline unit tests for permissions, unknown-action behavior, trusted approval verification gate, approval scope/expiry, default integration state, audit minimization, and metric provenance.
- `.github/workflows/eternal-grid-security-tests.yml`: read-only GitHub Actions permissions and Node.js unit tests; no deployment steps.
- `grid-core/README.md`: scope, limitations, and next requirements.

## Security boundary

These helpers do not authenticate users, persist audit records, encrypt data, manage credentials, configure Base44, protect GitHub branches, or enforce authorization at an application/API boundary by themselves. They must be called by trusted server-side code after authentication. Client-supplied role claims, approval flags, and approval records must never be trusted.

The `approvalVerified` argument is a server-side integration contract, not cryptographic verification performed by this module. Trusted server code must independently authenticate the approver, verify their authority, retrieve the approval from a trusted store, and only then set this flag. A browser or API client must not be able to set it.

The approval helper does not authorize an action. The caller must separately enforce an explicit action/permission allowlist and deny unknown actions. Requiring approval for an unknown action is not permission to execute it.

## Life Record storage limitation

`life-record.html` remains a local-only browser prototype using unencrypted `localStorage`. It is not a secure vault, confidential journal, or protected evidence store. Do not enter confidential, sensitive, or third-party personal information. No encryption, server-side access control, or secure persistence has been implemented.

## Verification

Run:

```sh
node --test grid-core/*.test.mjs
```

GitHub Actions is configured to run the same tests on relevant pushes and pull requests. A workflow definition is not evidence that a workflow run has passed; check the actual run result before accepting the change.

## Next gated steps

1. Review and export the live Base44 development project before any change there.
2. Select the authentication provider and implement server-side session validation.
3. Enforce role checks and an explicit action allowlist at every server-side data and action boundary.
4. Verify approvals in trusted server-side code; never accept client-supplied verification flags.
5. Store credentials only in the server-side secret manager; keep integration credentials out of Git.
6. Add a durable, access-controlled audit store with a retention policy and privacy review.
7. Implement encrypted private storage and proper access control before storing sensitive Life Record content.
8. Add request validation, rate limits, CSRF protections where applicable, backup/restore, and incident response.
9. Run independent review and security tests before considering any merge.
10. Production deployment requires separate explicit approval.
