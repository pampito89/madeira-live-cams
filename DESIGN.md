---
version: 1.0
name: Madeira Guide Cockpit (Linear-inspired)
description: "Dark operational telemetry design system for Madeira Live Cams, inspired by Linear (linear.app). Built around #010102 canvas, four-step charcoal surface ladder (#0f1011 -> #191a1b) with 1px hairline borders (#23252a), high-contrast light gray text (#f7f8f8), single lavender-blue accent (#5e6ad2), and semantic green (#27a644) for live camera/trail/airport status."

colors:
  primary: "#5e6ad2"
  on-primary: "#ffffff"
  primary-hover: "#828fff"
  primary-focus: "#5e69d1"
  ink: "#f7f8f8"
  ink-muted: "#d0d6e0"
  ink-subtle: "#8a8f98"
  ink-tertiary: "#62666d"
  canvas: "#010102"
  surface-1: "#0f1011"
  surface-2: "#141516"
  surface-3: "#18191a"
  surface-4: "#191a1b"
  hairline: "#23252a"
  hairline-strong: "#34343a"
  hairline-tertiary: "#3e3e44"
  semantic-success: "#27a644"
  semantic-warning: "#f59e0b"
  semantic-danger: "#ef4444"

typography:
  display-lg:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
    fontSize: 40px
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: -1.0px
  headline:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 1.20
    letterSpacing: -0.6px
  card-title:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
    fontSize: 18px
    fontWeight: 500
    lineHeight: 1.30
    letterSpacing: -0.3px
  body:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.50
    letterSpacing: -0.05px
  body-sm:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.50
    letterSpacing: 0
  caption:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.40
    letterSpacing: 0
  mono:
    fontFamily: "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.50
    letterSpacing: 0

rounded:
  xs: 4px
  sm: 6px
  md: 8px
  lg: 12px
  xl: 16px
  pill: 9999px

spacing:
  xxs: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 32px
  xxl: 48px
---

# Madeira Live Cams — Guide Cockpit Design System

## Core Principles
1. **Dark Telemetry Canvas (`#010102`)**: Designed for early-morning tour briefings (05:30–08:00), in-car tablet use, and rapid scanning of live cameras, trail slots, and FNC airport wind telemetry.
2. **Surface Ladder over Shadows**: Hierarchy is built with `surface-1` (`#0f1011`) -> `surface-2` (`#141516`) -> `surface-3` (`#18191a`) + `1px` hairline borders (`#23252a` / `#34343a`), avoiding heavy drop shadows.
3. **Scarce Accent (`#5e6ad2`)**: Lavender-blue is reserved for primary CTAs, active focus rings, and brand mark. Operational status uses `#27a644` (clear/open) and muted neutral/amber/red only for telemetry states.
4. **Tabular Monospace Numbers**: Altitudes (`1818 m`), wind speeds (`14 kt`), sunrise times (`07:14`), and trail slot counts use `tabular-nums` monospace typography for instant visual alignment.
5. **Responsive Guide Ergonomics**: Minimum 40px touch targets on primary actions, horizontal pill filters on mobile, and 3-up -> 2-up -> 1-up card grids.
6. **Open-Canvas Architecture (No Outer Section Containers or Nested Cards)**: Every page uses the full-width `max-w-6xl` `.page-shell`. Section headings, controls, charts, forms, and prose sit directly on the `#010102` canvas separated by vertical rhythm (`gap-8 sm:gap-10`) or `1px` hairline dividers (`border-t`), never wrapped in an outer section card. Surface cards (`cockpit-card`) are reserved strictly for discrete leaf items in grids (KPI tiles, forecast cards, tool/location tiles) directly on the canvas — never nested.

