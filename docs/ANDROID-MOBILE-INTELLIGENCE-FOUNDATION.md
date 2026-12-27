# Tupua Android Mobile Intelligence Foundation

**Status:** Development prototype specification — not implemented as a native Android app, not merged, not deployed, and not production-approved.  
**Branch:** `feat/tupua-android-mobile-foundation-dev`  
**Baseline:** Existing Tupua Codex Studio, Eternal Grid security foundation, Pixel LED Codex, and Unified Codex/Evidence Framework v2 draft.  
**Scope:** Android capability integration design and production-readiness assessment.

## 1. Purpose and governing constraints

Add an Android integration layer to Tupua without replacing the existing Codex, Grid, governance, or evidence architecture. The Android layer is an adapter boundary that exposes supported device capabilities to approved Tupua features. It does not grant the app control over Android itself.

Non-negotiable constraints:

- Preserve existing architecture and historical records; additions are additive and versioned.
- Development and test environments only. No production deployment, Base44 changes, account changes, external service activation, device setting changes, or data uploads are authorized by this specification.
- Default to local processing and data minimization. No gallery-wide, microphone, location, Bluetooth scan, nearby-device, notification, or network access unless a specific feature requires it and the user grants it.
- Use public Android SDK / Jetpack APIs. Do not depend on hidden APIs, privileged permissions, root access, device-management privileges, or ART internals.
- Query actual device and OS capabilities at runtime. Never infer support from a marketing name, Android version alone, or a simulated dashboard.
- Label telemetry as measured, estimated, simulated, or unavailable. Never present simulated capability checks as real hardware measurements.
- Keep human approval gates for external or consequential actions.

## 2. Placement in the existing Tupua architecture

The mobile foundation is an additive adapter layer:

1. **Governance Core:** existing Love–Truth–Justice, consent, least privilege, human approval, evidence classification, and audit requirements.
2. **Tupua Workspace / AII:** existing Codex Studio and future unified interface; accessible, multilingual surfaces.
3. **Processing & Evidence:** existing evidence records, provenance, classification, and source-linked summaries.
4. **Eternal Grid:** existing policy helpers, audit minimization, integration registry, and telemetry provenance.
5. **Android Capability Adapter (new):** capability discovery, user-mediated OS intents, permission state, device event adapters, and compatibility checks.
6. **Feature modules (new):** Media, Audio & Music, Performance, Connectivity, Adaptive Interface, Accessibility, Gaming, and Large-Screen Experience.

The Android adapter must not bypass the Grid policy boundary. It returns capability facts and user-mediated results; it does not independently authorize data access or external actions.

### Proposed package boundary

`mobile/android-capabilities/`

- `capability-catalog`: supported / unsupported / unavailable / permission-required states.
- `media-adapter`: system Photo Picker and user-selected content URIs.
- `audio-adapter`: spatializer, audio routing, LE Audio and MIDI capability queries.
- `display-adapter`: HDR/display capability queries.
- `locale-adapter`: app locale and script / RTL presentation.
- `accessibility-adapter`: semantic UI, scaling and system accessibility integration.
- `connectivity-adapter`: permission-aware network and nearby-device status.
- `resource-adapter`: app-level startup, memory, battery and background-work measurements.
- `audit-adapter`: privacy-minimized events with provenance labels.

These are proposed boundaries, not existing source folders or implemented Android packages.

## 3. Capability integration catalogue

| Tupua module | Android capability | Integration approach | Boundary / acceptance evidence |
|---|---|---|---|
| Media Core | Per-app Photo Picker | Launch Android Photo Picker; receive only selected content URIs; process locally by default | Test cancel, one item, multiple items, cloud-backed item, revoked access, and no broad storage permission |
| Media Core | Granular photo/video/audio access | Request only the media type required for a declared feature; prefer picker over library-wide permission | Manifest audit and permission-denial tests |
| Media Core | HDR playback | Query display HDR capabilities and decoder/format support; use a compatible Media3 playback path | Test supported and unsupported displays and SDR fallback |
| Audio Core | Spatial Audio | Query `AudioManager.spatializer`; check availability, enabled state, content eligibility and head-tracker support | Test route changes, unsupported content and stereo fallback |
| Audio Core | Bluetooth LE Audio | Query LE Audio support and use system pairing/routing; never scan continuously | Test unsupported device, permission denial, connect/disconnect and user route override |
| Audio Core | Multiple audio sinks / sharing | Use supported system LE Audio sharing/broadcast features where available; do not promise arbitrary multi-device routing | Verify exact source-device and sink-device combination |
| Music Core | MIDI 2.0 / UMP | Use Android MIDI APIs and negotiate supported transport/protocol with attached hardware | Test MIDI 1.0 fallback, MIDI 2.0 USB, virtual-device support by OS version, disconnect and malformed packets |
| Performance Core | Background work and battery | Use WorkManager/JobScheduler and lifecycle-aware foreground work only when justified; profile app behavior | Battery/standby tests and background restriction tests |
| Performance Core | ART/runtime performance | Remain compatible with public SDK; profile cold/warm launch, frame timing and memory | No hidden ART API or runtime mutation; regression tests across supported OS versions |
| Connectivity Core | Wi-Fi 7 readiness | Report OS/device-reported capabilities only when public APIs expose them; rely on chipset, firmware, access point and OS | No claim that Tupua can enable Wi-Fi 7; test on verified hardware |
| Update Awareness | Modular system updates | Surface user-visible OS update status only through supported APIs/settings links, if available | Tupua does not install, replace, or control Android Mainline modules |
| Interface Core | Dynamic color / themed icons | Use supported dynamic color and adaptive/monochrome icon assets; allow system to apply supported theming | Verify on supported launchers and OS releases; retain readable fallback |
| Interface Core | Per-app languages | Declare supported locales and use LocaleManager / AndroidX AppCompat APIs | Verify locale persistence, pluralization, font fallback and RTL layouts |
| Gaming / Creative | Game performance tools | Integrate app-level performance overlays/recording only through documented user-authorized APIs or system facilities | No hidden FPS access, screen capture, or streaming without explicit consent |
| Accessibility Core | Magnification / font scaling | Support scalable layouts, semantic labels, contrast and large text; do not override user settings | TalkBack, magnification, font-scale and contrast tests |
| Accessibility Core | Hearing aids / LE Audio | Respect Android audio routing and accessibility settings; do not capture or reroute calls | Test compatible hearing devices and system-controlled route changes |
| Accessibility Core | Braille displays | Ensure semantic accessibility and compatibility with Android accessibility services | Test with supported Braille display and TalkBack; no proprietary device control assumed |
| Large-Screen Core | Tablets / foldables / taskbar / drag-drop | Use responsive/adaptive layouts, window size classes, multi-window and supported drag/drop APIs | Test compact, expanded, unfolded/folded, resizable and multi-window states |
| Security Core | Clipboard protection | Mark sensitive clipboard content; avoid copying secrets; rely on OS expiry where provided and clear app-owned clipboard content when appropriate | Verify no secret preview in UI and no app-side clipboard retention |
| Security Core | Wi-Fi / local network privacy | Request local-network access only for an explicitly user-selected local-device feature | Denial and revocation tests; no silent LAN discovery |
| Security Core | Background location limits | Do not request location for ordinary media/audio functions; foreground-only location if a separately approved feature requires it | Manifest and runtime permission review |
| Security Core | Notifications | Request notification permission only when the user enables a feature that needs notifications | Test denial, revocation, channel settings and graceful no-notification behavior |
| Security Core | Sandboxing / integrity | Rely on Android app sandbox, app signing, Play Integrity only if separately justified and authorized | Threat model; no claim that a client-side check is a complete security boundary |

## 4. Compatibility and version notes

The user's feature list spans multiple Android releases, hardware capabilities, OEM customizations and system-managed features. It must not be represented as a single Android 16 feature bundle.

- The system Photo Picker is available through modular components on supported devices as far back as Android 4.4 (API 19); embedded picker APIs are newer.
- Spatial Audio and Bluetooth LE Audio platform support begin with Android 13 (API 33), but actual output depends on compatible content, device hardware, firmware, route and headset.
- MIDI 2.0 over USB is supported starting with Android 13 (Android T); MIDI 2.0 virtual devices are supported starting with Android 15 (Android V).
- Per-app language settings and the notification runtime permission were introduced in Android 13 (API 33).
- Android 16 is API 36. Its ART changes and other release behavior must be validated on actual devices; apps must avoid non-SDK ART internals.
- HDR playback requires both a compatible decoder and HDR-capable display; OS version alone is insufficient.
- Wi-Fi 7, themed icon appearance, simultaneous audio sharing, gaming overlays and some accessibility device paths depend on hardware, system release, launcher, OEM and user settings.
- Mainline modules are Android platform components distributed by Google or device partners. Tupua can remain compatible with public APIs but cannot independently distribute or update Android's system modules.

The supported-device matrix must be filled with observed test results before any release claim. Until then, compatibility is **unverified**.

## 5. Privacy and permission model

### Default-deny policy

- No permission is requested at first launch unless a core, user-visible action requires it.
- Permission requests occur in context, explain purpose, and offer a usable alternative when denied.
- Media import uses the Photo Picker and selected content URIs; no full-gallery indexing.
- Audio input is off by default. Playback does not imply microphone permission.
- Bluetooth discovery is user-initiated and time-bounded; no background scanning by default.
- No location permission for Wi-Fi status, audio playback, media import or ordinary app operation.
- No background location, contacts, call logs, SMS, accessibility-service privilege, notification-listener privilege, VPN privilege, or device-admin privilege in this foundation.
- Local media remains on-device unless a separately approved export or sync action is initiated.
- No raw audio, image, clipboard, location or device identifier content is written to ordinary logs.
- User can revoke permissions in Android Settings; Tupua must handle revocation without crashing or silently re-requesting.

### Data classes

- **Public:** app assets and published help.
- **Internal:** non-sensitive app preferences and local feature state.
- **Confidential:** user-selected media metadata, project content, local device capability snapshots.
- **Highly sensitive:** credentials, private keys, authentication tokens, private correspondence, health/financial/legal records. Not collected by this mobile foundation.

No credentials or highly sensitive content may be placed in Git, logs, analytics, sample fixtures, or the public Codex Studio localStorage store.

## 6. Capability and telemetry contract

Every capability query returns a structured result with:

- `capability_id`
- `status`: `supported`, `unsupported`, `permission_required`, `unavailable`, or `unknown`
- `api_level` and OS build family where available
- `device_feature` and required route/accessory where relevant
- `permission_state` without storing unnecessary permission history
- `observed_at` (UTC)
- `source_ref` (public API / test / user action)
- `provenance`: `measured`, `estimated`, or `simulated`
- `limitations` and fallback behavior

Do not store IMEI, serial number, advertising ID, precise location, Bluetooth MAC address, or persistent cross-app identifiers. Avoid fingerprinting combinations of device traits. Capability state should be ephemeral unless the user explicitly asks to save a diagnostic report.

## 7. Development prototype plan

### Phase 0 — Architecture and safety (current)
- Preserve this specification on an isolated development branch.
- Define module boundaries and capability contract.
- Review permission minimization and threat model.
- Keep all integrations disabled.

### Phase 1 — Platform-neutral prototype
- Add a static capability catalogue and test fixtures to the web prototype.
- Demonstrate supported / unsupported / permission-required / unknown states using clearly labeled simulated fixtures.
- Build no device access, network access, tracking, or real permission prompts into the web prototype.
- Add unit tests for schema validation, fallback selection, provenance, and denial behavior.

### Phase 2 — Native Android proof of concept (separate future project)
- Create a native Android module only after the Android application/toolchain, package identity, minimum SDK, signing ownership and test device are confirmed.
- Implement Photo Picker first, then locale/accessibility and read-only capability discovery.
- Add audio/MIDI and HDR paths only after compatible test hardware is available.
- Use synthetic test data and local-only storage.

### Phase 3 — Security and compatibility validation
- Run static analysis, dependency review, manifest/permission audit, unit/instrumentation tests, accessibility tests, and Android version/device matrix.
- Test denied/revoked permissions, app process death, offline behavior, low storage, battery saver, audio-route changes and unsupported hardware.
- Verify logs contain no private media, raw audio, credentials or persistent device identifiers.

### Phase 4 — Production-readiness assessment
- Independent mobile security review and threat-model sign-off.
- Authentication and server-side authorization design if hosted features are later proposed.
- Encryption, backup/restore, deletion, retention and incident-response design before any cloud-held personal content.
- Privacy notice, data-flow map, SDK inventory, licensing review and user-consent review.
- Performance, battery, accessibility, compatibility and recovery evidence.
- Explicit human release approval and documented rollback plan.

No later phase is automatically authorized by completing an earlier phase.

## 8. Prototype acceptance criteria

- [ ] Existing Codex, Grid, Pixel LED and evidence architecture remains unchanged.
- [ ] New Android layer is isolated behind adapter interfaces.
- [ ] All 8 feature divisions have explicit capability and fallback behavior.
- [ ] No broad media permission is required for ordinary import.
- [ ] Every permission has a documented user-facing purpose.
- [ ] Unsupported hardware returns a safe fallback, not a crash or false success.
- [ ] Every demo/simulated value is visibly labeled SIMULATED.
- [ ] No device identifiers or sensitive payloads are logged.
- [ ] Unit tests cover permission denial, revocation, unknown capability and fallback paths.
- [ ] No production endpoint, Base44 project, external account or device setting is changed.
- [ ] No merge or deployment occurs without separate explicit authorization.

## 9. Production-readiness assessment — initial

| Area | Initial status | Blocking evidence |
|---|---|---|
| Architecture fit | Design-ready | Native adapter contracts and integration review |
| Native Android implementation | Not started | Android project, SDK/toolchain and package ownership |
| Device compatibility | Unverified | Real device and accessory test matrix |
| Privacy / permissions | Design specified | Manifest review and runtime denial/revocation tests |
| Authentication / authorization | Not implemented for mobile | Trusted identity and server-side enforcement if hosted features are added |
| Secure storage | Not implemented in current web MVP | Keystore-backed design and encrypted storage tests if local secrets are ever required |
| Audio / MIDI / HDR | Not implemented | Supported hardware, media fixtures and instrumentation tests |
| Accessibility / localization | Requirements specified | TalkBack, Braille, RTL, font-scale and locale tests |
| Performance / battery | Not measured | Repeatable benchmark runs on representative hardware |
| Supply chain / release | Not assessed | Dependency/SBOM, signing, CI provenance and release controls |
| Production release | Blocked | Independent review, acceptance evidence and separate approval |

**Overall assessment: NOT PRODUCTION READY.** This is an architecture specification only. No native Android code, Android permission, device capability, Base44 integration, external service, or production behavior has been activated.

## 10. References

- Android 16 features and APIs: https://developer.android.com/about/versions/16/features
- Android 16 behavior changes: https://developer.android.com/about/versions/16/behavior-changes-16
- Android Photo Picker: https://developer.android.com/training/data-storage/shared/photopicker
- Spatial Audio: https://developer.android.com/media/grow/spatial-audio
- Bluetooth LE Audio: https://developer.android.com/develop/connectivity/bluetooth/ble-audio/overview
- Android MIDI 2.0: https://developer.android.com/reference/android/media/midi/package-summary
- HDR playback: https://developer.android.com/media/grow/hdr-playback
- Per-app languages: https://developer.android.com/guide/topics/resources/app-languages
- Notification runtime permission: https://developer.android.com/develop/ui/compose/notifications/notification-permission
- Secure clipboard handling: https://developer.android.com/privacy-and-security/risks/secure-clipboard-handling
- Android Mainline modules: https://source.android.com/docs/core/ota/modular-system
- Android Runtime (ART): https://source.android.com/docs/core/runtime

---
**Change-control note:** This file is a proposed development artifact on an isolated branch. It is not merged into `development`, not connected to Base44, and not deployed. Any implementation beyond this isolated specification requires a separate review of scope and authorization.
