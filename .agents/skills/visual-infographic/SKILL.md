---
name: visual-infographic
description: Design and implement scannable, publication-grade web infographics (process flows, step-by-step timelines, journey maps, and comparison visuals) using crisp vector SVG iconography, connected rails, and open-canvas responsive layouts. Use whenever presenting multi-step workflows, customer journeys, 4–8 step processes, or structured visual summaries on websites or landing pages.
---
# Visual Web Infographic Skill

Turn multi-step processes, customer journeys, and service flows into **true visual infographics** rather than monotonous plain-text card grids.

## Core Principles

1. **Match visual topology to information structure:**
   - **Sequential steps (4–6 steps):** Connected serpentine or linear timeline rail with numbered nodes, vector icons, and directional flow connectors — never disconnected generic boxes.
   - **Comparisons:** Side-by-side split with clear visual contrast indicators.
   - **Breakdowns:** Proportional bars, badges, or icon-anchored pillars.
2. **Open-canvas execution (Zero Nested Boxes):**
   - Place the infographic directly on the page canvas (`#010102` or site canvas) — never wrap the entire infographic in an outer frame card.
   - Separate steps using spatial rhythm, subtle hairline dividers, or a continuous connecting timeline spine (`1px` gradient/hairline connector line + circular/pill icon nodes).
3. **Custom crisp SVG iconography:**
   - Every node gets a bespoke, consistent-weight (`strokeWidth="1.75"`, `20–24px`) monochrome or single-accent SVG icon inside a clean circular/rounded node badge with its tabular step number (`01`–`06`).
   - Avoid generic emoji icons in dark editorial UIs.
4. **5-second scannability & zero repetition:**
   - Step title: 2–4 words max.
   - Micro-copy: 1–2 concise sentences (max ~120 chars), adding genuinely NEW information not repeated elsewhere on the page.
   - Optional short mono tag (e.g., time of day or stage label like `СТАРТ`, `МАРШРУТ`, `ОБІД`, `ЗЙОМКА`, `ФІНАЛ`) to anchor visual scanning.
5. **Responsive flow geometry:**
   - **Mobile (`< md`):** Vertical left-aligned timeline spine connecting circular icon nodes from top (`01`) to bottom (`06`) with crisp left-rail line (`border-l border-hairline`).
   - **Desktop (`lg+`):** 3-column × 2-row serpentine/connected flow (Row 1: `01 → 02 → 03`, subtle connector turn, Row 2: `04 → 05 → 06`) with horizontal connecting rail segments and directional chevrons between steps so the eye reads it instantly as a continuous visual journey.
6. **Dark-theme restraint:**
   - Use crisp white/neutral icons, tabular monospace step indices (`01`, `02`, …), subtle `surface1`/`surface2` node badges, and at most one restrained accent highlight (e.g., `accent` on the connector dots or active hover state). No neon rainbow gradients.
