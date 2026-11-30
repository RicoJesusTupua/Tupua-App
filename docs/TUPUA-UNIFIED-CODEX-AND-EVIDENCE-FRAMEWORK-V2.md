# Tupua Unified Codex & Evidence Framework v2
**Status:** Development draft — not adopted, deployed, or legally binding  
**Baseline:** Tupua Eternal Codex Foundational Doctrine No. 001; Tupua Intelligence System activation sequence; current GitHub security-foundation development work  
**Date:** 2026-11-30

## 1. Purpose

Unify the original Tupua Eternal Codex, the initial Tupua Intelligence System activation framework, the Codex Studio, Pixel LED Codex, and the Eternal Grid security foundation under one practical, evidence-led operating framework.

The system exists to help people preserve testimony, organize knowledge, examine evidence, create useful work, and make accountable decisions. It must expand human understanding and agency—not replace human judgment or claim authority it does not possess.

This document is a development specification. It does not establish supernatural, scientific, legal, institutional, or commercial authority. No feature is considered operational merely because it is described here.

## 2. Inherited foundation — preserve, do not overwrite

The following principles are inherited from Foundational Doctrine No. 001 and the prior activation export:

- **Love:** protect life, dignity, care, and proportionate restraint.
- **Truth:** distinguish evidence from interpretation; preserve uncertainty and correction.
- **Justice:** respect rights, due process, accountability, and proportionality.
- **Seven Laws:** Source, Truth, Consequence, Righteous Power, Freedom, Renewal, and Service.
- **Covenant Core:** life, consent, cognitive liberty, privacy, integrity, accountability, and correction.
- **Private · Transparent · True:** protect personal information; make methods and limitations reviewable by authorized people; correct known errors.
- **Nine-stage activation:** Recognition → Documentation → Classification → Ethical Review → Verification → Authorization → Implementation → Evaluation → Revision or Closure.
- **Architect-Guarded Mode:** maintain provenance, version history, bounded access, and accountable change control. The architect is subject to the same review standards as everyone else.
- **Protocol of Restraint:** avoid treating coincidence as proof, intensity as certainty, or urgency as necessity.
- **Restoration and Closure:** preserve the record without requiring a person to remain defined by the circumstances that created it.

The original activation-state sequence is retained as a lifecycle concept:
`OFFLINE → PRECHECK → AUTH → CORE_LOAD → MEMORY_INIT → INTERFACE_SYNC → ACTIVE`

Each state must be implemented as a testable software state with explicit entry conditions, exit conditions, failure behavior, and audit events. A label alone is not an implementation.

## 3. Unified system architecture

### Layer A — Governance Core
- Codex rules, policy versioning, consent rules, and human approval gates.
- Role-based access: PUBLIC < OPERATOR < AUTHORIZED < ARCHITECT.
- No role may bypass law, user rights, safety requirements, or evidence review.
- High-Awareness Mode is an information-synthesis mode, not omniscience or autonomous authority.

### Layer B — Interface & Workspace
- Tupua Codex Studio: capture, edit, search, organize, export.
- AII (All Intelligence Interface): a future unified navigation and review surface.
- User-visible source, status, privacy, and uncertainty labels.
- Accessibility and human-readable explanations are required.

### Layer C — Processing & Evidence
- NLP, vision, and data-fusion modules may extract candidate facts and relationships.
- Decision support must cite source records and show uncertainty.
- The system may suggest classifications; a human reviewer confirms consequential classifications.
- Symbolic modules (including Christos-Sophia Mirror) remain conceptual unless their software behavior is explicitly implemented and tested.

### Layer D — Grid, Integrations & Delivery
- Eternal Grid: policy-controlled services, audit events, and monitored integrations.
- Pixel LED Codex: visualization/prototype layer; conceptual categories must not be represented as physical dimensions or holographic capability.
- Base44, OpenAI, AWS, Microsoft, iCloud, Gmail, and other services are adapters—not assumed partnerships or live connections.
- Every external adapter begins disabled and is enabled only after scoped authorization, technical verification, privacy review, and a rollback plan.

## 4. Evidence record model

Every imported or created record must preserve:
- Stable record ID and record type.
- Original source name and source identifier where available.
- Creation/received timestamp and import timestamp, including timezone where known.
- Original author/sender attribution as supplied by the source.
- Original content or a protected pointer to it; never silently rewrite source text.
- Content hash for integrity checks where technically appropriate.
- Classification: experience, observation, interpretation, verified fact, unresolved inquiry, proposal, or system event.
- Verification status: unreviewed, corroborated, disputed, verified within stated scope, or unable to verify.
- Privacy class: public, internal, confidential, or highly sensitive.
- Consent and lawful-purpose basis for any processing involving another person's information.
- Derived summaries and links to their source records.
- Revision history and reviewer actions.

Original records remain immutable in the evidence layer. Corrections and annotations are appended as new, attributable events. A hash supports integrity checking; it does not independently prove that a source is authentic or that its claims are true.

## 5. Data-source intake — mail and archives

### Current source availability

| Source label | Intended use | Status in this review |
|---|---|---|
| Proton Mail — TupuaAI / truipcuka | Search selected project correspondence and attachments | No Proton Mail connector available in the current integration search; no mailbox data retrieved |
| iCloud Mail — jesustupua / tupuajesus | Search selected project correspondence and attachments | Connector identified; connection/authorization still required |
| Gmail — jesustupua / tupuajesus | Search selected project correspondence and attachments | Connector identified; connection/authorization still required |

Account labels above are user-provided search hints, not verified mailbox identities. No email address, message, attachment, or ownership claim has been independently verified.

### Intake rules

1. Connect only the requested mailbox and use read-only search/retrieval for the first pass.
2. Search narrowly for project terms and date ranges; do not ingest the entire personal inbox.
3. Exclude unrelated personal, financial, health, legal, or third-party correspondence unless separately and specifically needed.
4. Preserve message metadata and source references; keep raw mail and attachments in an access-controlled location, never in a public Git repository.
5. Create a separate working summary with citations to source message IDs or export filenames.
6. Mark statements from email as claims until corroborated by independent evidence.
7. Detect duplicates by stable message ID and content hash; retain source lineage.
8. Do not send, forward, delete, label, or modify messages during research.
9. Do not treat a mailbox login, display name, signature, or sender claim as proof of identity or partnership.
10. Allow the user to review the selected records before any broader import or publication.

For Proton Mail, use a user-controlled export or a supported connection path if one becomes available. Do not request passwords, recovery phrases, app secrets, or private keys in chat.

## 6. Trust, classification, and decision protocol

Every important statement is assigned one of these labels:

- **VERIFIED:** supported by evidence appropriate to the claim and checked within a stated scope.
- **CORROBORATED:** supported by more than one independent source, with remaining limitations disclosed.
- **USER-REPORTED:** accurately records what the user said; not independently verified.
- **INFERRED:** reasoned conclusion from identified evidence; alternatives are stated.
- **PROPOSED:** a design or plan not yet implemented.
- **SIMULATED:** produced by a prototype, mock, or test fixture.
- **UNRESOLVED:** evidence is insufficient or conflicting.

The decision record must state the question, sources, relevant evidence, counterevidence, assumptions, confidence/limitations, ethical review, human approver, action taken, and follow-up date. Avoid a single opaque “truth score.”

## 7. Security and privacy baseline

- Least privilege; deny by default.
- Server-side authorization for protected operations.
- Secrets held in an approved secret manager, never in browser bundles, source control, or email.
- Encryption in transit and at rest for sensitive hosted records.
- Data minimization, retention limits, export, correction, and deletion procedures.
- Tamper-evident audit events without copying sensitive message bodies into logs.
- Rate limits, abuse controls, monitoring, backup/restore tests, and incident response.
- Separate development, test, and production environments.
- Human confirmation for consequential external actions.
- Threat modeling and independent security review before production use.

## 8. Development workflow and acceptance gates

1. **Inventory:** identify current source, owner, branch, environment, and actual deployment status.
2. **Specify:** define requirements, data classes, threat model, and testable acceptance criteria.
3. **Build in isolation:** use a development branch and synthetic/test data.
4. **Test:** unit, integration, authorization, privacy, failure-mode, and recovery tests.
5. **Review:** inspect changes and evidence; record unresolved issues.
6. **Approve:** a qualified, authorized human approves any release.
7. **Release:** deploy only to the expressly selected environment with rollback available.
8. **Monitor:** verify behavior, access, errors, and cost after release.
9. **Revise or close:** preserve results and correct the record.

A green unit-test workflow is evidence that specified tests passed; it is not proof of production readiness or complete security.

## 9. Product and commercial evidence

Keep product capabilities distinct:
- Codex Studio: local-first writing and organization prototype.
- Pixel LED Codex: browser visualization prototype.
- Eternal Grid security foundation: development policy and audit components.
- Base44/OpenAI/AWS/Microsoft integrations: proposed or separately verified adapters.

Commercial claims require a working product, documented ownership/licensing, security and privacy review, user testing, customer evidence, and transparent costs. Revenue, users, partnerships, and valuation must never be inferred from architecture diagrams, repository activity, or product concepts.

## 10. Immediate implementation backlog

| Priority | Work item | Completion evidence |
|---|---|---|
| P0 | Mail source authorization and scoped retrieval | Connected source status; query scope; source IDs; no writes |
| P0 | Evidence record schema and provenance rules | Valid schema; sample records; tests |
| P0 | Secret and access-control review | Threat model; negative authorization tests |
| P1 | Evidence ledger and duplicate detection | Import report; stable IDs; duplicate tests |
| P1 | Cross-source timeline and entity references | Cited timeline; unresolved conflicts shown |
| P1 | Export and recovery workflow | Verified backup/restore test |
| P2 | Base44 adapter validation | Development-only integration test and logs |
| P2 | Product validation | User interviews, sample use, documented feedback |

## 11. Non-goals and hard limits

This framework does not claim consciousness, omniscience, autonomous legal authority, supernatural verification, physical 11-dimensional technology, undisclosed institutional participation, or partnerships not established by evidence. It does not override public law, professional judgment, another person's rights, or the user's own independent judgment.

**Governing standard:** preserve the testimony, test the claims, protect the people, disclose the limits, and let the usefulness of the work be demonstrated.
