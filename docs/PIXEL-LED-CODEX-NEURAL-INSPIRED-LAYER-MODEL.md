# Pixel LED Codex — Neural-Inspired Layer Model

**Status:** Development prototype specification and deterministic simulation; not a biological brain model, trained neural network, physical LED installation, holographic projector, or measurement instrument.  
**Parent framework:** Tupua Unified Codex & Evidence Framework v2  
**Date:** 2026-11-30

## Purpose

Connect the existing eleven conceptual information layers to a visible, inspectable information-flow model. The supplied visual references show (1) the existing Pixel LED Codex cube prototype, (2) a stylized brain/network visualization, and (3) a learning illustration about neurons forming connections. These images are inspiration and explanatory references, not technical evidence about the prototype or the human brain.

The design borrows a limited analogy from neural systems: information is transformed across connected stages, intermediate activations can be visualized, and a feedback signal can adjust bounded simulation parameters. It does not claim to reproduce biological neurons, synapses, cognition, consciousness, or the scale of brain activity.

## Eleven conceptual processing layers

These are proposed functional labels for the eleven conceptual layers. They do not assert that the existing prototype already implements eleven independent computational modules. Preserve any existing layer identifiers in the UI/export and map them to these functions through a versioned configuration.

| # | Proposed layer | Responsibility | Visible Pixel LED representation |
|---:|---|---|---|
| 01 | Input Capture | Receive a user-supplied sample or synthetic test vector | Entry nodes illuminate |
| 02 | Normalization | Check shape and scale numeric inputs into a documented range | Evenly scaled node brightness |
| 03 | Feature Extraction | Derive simple, explainable features from the sample | Feature groups activate |
| 04 | Context Encoding | Attach declared context labels without inventing facts | Context bands or labels |
| 05 | Relationship Mapping | Represent explicit links among features or records | Edges connect related nodes |
| 06 | Signal Propagation | Pass numeric activations through a bounded transform | Signals travel between layer planes |
| 07 | Attention & Prioritization | Rank candidate signals using explicit weights | Higher-ranked nodes receive emphasis |
| 08 | Integration & Fusion | Combine available signals and preserve missing-data markers | Multiple paths converge |
| 09 | Decision Support | Produce a non-binding suggestion with reasons and uncertainty | Candidate output nodes |
| 10 | Visualization Mapping | Convert outputs into geometry, color, and LED-like states | Eleven planes render as a cube/grid |
| 11 | Feedback & Revision | Record a human-provided outcome and adjust bounded demo parameters | A revised pass is shown beside the prior pass |

## Runtime flow

`sample → validate → normalize → features → context → relationships → propagate → prioritize → fuse → decision support → visualization → human feedback`

Every pass should carry a run ID, model/config version, input description, timestamp, and a clear `SIMULATED` label. The UI should permit inspection of each layer's input and output. Missing values must remain missing; they must not be silently replaced with guessed facts.

## Learning-inspired feedback

The initial implementation uses a deterministic, bounded gain-adjustment demonstration. A user supplies a target value for a synthetic example; the simulation calculates an error and adjusts a layer gain by a small, configured learning rate. Gains are clamped to a safe interval. This demonstrates feedback and revision only. It is not model training, biological synaptic plasticity, or evidence that the system learns from a person's brain.

No user profiling, emotion inference, medical inference, or consequential decision automation is part of this prototype.

## Visual design

- Keep the luminous cube as the primary spatial metaphor.
- Use eleven clearly numbered planes or bands; do not imply eleven physical dimensions.
- Show directional edges and pulse animation only as simulated data flow.
- Add a neural-network-inspired view as an alternate visualization, with nodes and edges linked to the same layer state.
- Provide a pause/step mode, layer isolation, and a plain-text inspector.
- Include a persistent legend: `SIMULATED SIGNAL`, `SYNTHETIC INPUT`, and `NOT A PHYSICAL MEASUREMENT`.
- Keep color meaning consistent and provide labels/patterns so the visualization is not color-only.

## Data contract and safety

- Accept finite numeric inputs only; reject NaN and infinities.
- Bound activations and gains; never execute user-provided code or expressions.
- Keep synthetic demo inputs separate from imported personal records.
- Do not put mailbox content, secrets, or sensitive personal data into visualization exports.
- Export model/config version and simulation metadata with every data export.
- A visual brightness, pulse rate, node count, or throughput display is not a real-world measurement unless an independently specified sensor and validated measurement pipeline exist.
- The visualization must not claim a hologram, physical eleven-dimensional space, biological equivalence, consciousness, or autonomous authority.

## Acceptance criteria

1. The configured model contains exactly eleven ordered conceptual layers.
2. A valid synthetic sample produces one inspectable activation per layer.
3. Every activation is finite and within [0, 1].
4. Invalid numeric input is rejected.
5. Feedback updates only the selected gain, clamps it to the configured bounds, and does not alter source data.
6. Repeated identical inputs and configuration produce identical outputs.
7. UI/export labels state that the result is simulated.
8. Unit tests run in CI without deployment.

## Relationship to the unified framework

This model belongs to **Layer D — Grid, Integrations & Delivery** as a visualization/prototype component, while its provenance and review metadata follow **Layer C — Processing & Evidence** and its human approval and privacy boundaries follow **Layer A — Governance Core**. The four parent architecture layers remain intact; the eleven Pixel LED stages are a subordinate processing/visualization model, not a replacement architecture.
