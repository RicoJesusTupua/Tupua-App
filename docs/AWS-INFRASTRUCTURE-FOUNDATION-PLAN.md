# Tupua AWS Infrastructure Foundation — Development Plan

**Status:** Proposed architecture; development documentation only  
**Target branch:** `feat/tupua-eternal-grid-security-dev`  
**Deployment scope:** Development design only  
**Production changes:** Not authorized  
**AWS account access:** Not verified  
**Formal AWS partnership:** Not established by this document

## 1. Purpose

Define a secure, incremental path for evaluating AWS as optional cloud infrastructure for Tupua. The current application is a local-first browser prototype. This plan does not assume that AWS resources, accounts, credentials, integrations, or deployments already exist.

Preserve the existing static application and its local-first behavior while designing any future hosted service as a separate, opt-in environment.

## 2. Proposed responsibility boundaries

- **Tupua application:** product behavior, user experience, data model, governance requirements, and user consent.
- **AWS:** optional hosting, networking, identity integration, storage, monitoring, backup, and infrastructure services.
- **Base44:** existing application/backend integration boundary where the actual project administrator chooses to use it.
- **OpenAI:** model API capability invoked only through a protected server-side integration.
- **GitHub:** source control, review, tests, and development history.
- **Microsoft:** optional identity and productivity interoperability, subject to a separate reviewed design.

No provider is presumed to endorse, own, or formally partner with Tupua.

## 3. Phase 0 — account and resource discovery (read-only)

Before provisioning anything, an authorized account administrator should confirm:

- Whether an AWS account and AWS Organizations environment exist.
- Account ownership, billing contact, region requirements, and current service usage.
- Whether IAM Identity Center, CloudTrail, AWS Config, KMS, and backup services are already configured.
- Existing workloads, networks, buckets, databases, public endpoints, and data classifications.
- Whether any AWS/GitHub or AWS/identity federation already exists.

Record findings without copying credentials, account secrets, private keys, or sensitive identifiers into GitHub. If account access is unavailable, mark each item **unknown**, not absent.

## 4. Phase 1 — security baseline design

Use AWS Well-Architected Security guidance as the design reference.

### Identity and access

- Require MFA for human administrators.
- Prefer federated identities and short-lived roles over long-lived access keys.
- Apply least-privilege permissions and separate administrative duties.
- Keep development, test, and production environments isolated.
- Define a monitored emergency-access procedure.

### Audit and detection

- Plan organization/account-level CloudTrail logging where applicable.
- Define protected, centralized log storage and retention.
- Evaluate AWS Config and Security Hub for configuration and security findings.
- Define alert ownership, response steps, and incident evidence handling.
- Exclude secrets and unnecessary personal content from application logs.

### Data protection

- Classify data before selecting storage services.
- Encrypt data in transit and at rest using managed key services where appropriate.
- Store application secrets only in an approved server-side secret manager.
- Define retention, export, deletion, backup, and restore requirements.
- Do not move private manuscripts or sensitive user data to cloud storage until controls and user notices are reviewed.

### Resilience and cost

- Define recovery objectives before selecting backup frequency or replication.
- Test restoration in an isolated development environment.
- Set budgets, billing alerts, resource tags, and service quotas before provisioning.
- Avoid always-on or oversized services until measured demand justifies them.

## 5. Phase 2 — minimal development architecture

Evaluate the smallest viable deployment before adopting a multi-account landing zone:

1. A dedicated development account or isolated development boundary, if account governance supports it.
2. A private application backend with authenticated access.
3. A narrowly scoped storage service only if persistent cloud data is required.
4. Managed encryption keys and server-side secret storage.
5. Centralized audit logs and basic health/security monitoring.
6. Automated tests and infrastructure review before any deployment.

AWS Control Tower and a multi-account organization may be appropriate if the project grows to multiple workloads or environments; do not enable them by default for a small prototype.

## 6. Integration rules

- The browser must never contain AWS access keys, OpenAI API keys, or other provider secrets.
- Backend-to-backend calls must use scoped identities and short-lived credentials where supported.
- Never treat a browser-supplied user ID as proof of identity.
- Authenticate and authorize each request on the server.
- Apply request-size limits, rate limits, usage budgets, and timeouts.
- Use explicit user action and clear notices before transmitting user content to an external provider.
- Keep the current local-first application working if cloud integrations are unavailable.
- Do not connect AWS directly to the public static page using embedded credentials.

## 7. Current repository observations

The inspected repository documentation describes the root app as a static, local-first prototype using browser `localStorage`, with no application server, user account system, cloud sync, or encrypted backup. Its security guidance warns against storing highly sensitive content in the prototype.

The development branch also contains a Base44/OpenAI server-function scaffold. Its documentation says the live Base44 dashboard source is not included in this repository and that the function has not been deployed. This is not evidence of an AWS integration.

The Pixel LED Codex is separately documented as a local prototype with simulated visualization and no external API or sensor connection.

## 8. Acceptance gates

Do not proceed to a real AWS deployment until all applicable gates are satisfied:

- [ ] An authorized account administrator confirms the AWS account and billing owner.
- [ ] Current resources and costs are inventoried.
- [ ] Data classification and user-facing privacy notices are approved.
- [ ] Identity, least-privilege roles, and MFA are reviewed.
- [ ] Encryption and secret-management design is reviewed.
- [ ] Audit logging, alerting, and incident response are tested.
- [ ] Backup and restore are tested.
- [ ] Development environment is isolated from production.
- [ ] Security tests and independent review findings are resolved.
- [ ] A separate, explicit deployment approval is recorded.

## 9. Out of scope

This plan does not create an AWS account, configure billing, provision resources, connect external accounts, transfer data, deploy code, publish an endpoint, change DNS, or establish a commercial partnership. Those actions require direct account access, review of cost and security consequences, and separate explicit approval.

## 10. References

- AWS Well-Architected Framework — Security Pillar: https://docs.aws.amazon.com/wellarchitected/latest/security-pillar/
- AWS Shared Responsibility Model: https://docs.aws.amazon.com/wellarchitected/latest/framework/shared-responsibility.html
- AWS Control Tower documentation: https://docs.aws.amazon.com/controltower/latest/userguide/what-is-control-tower.html
