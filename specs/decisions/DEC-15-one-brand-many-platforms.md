# DEC-15 · One brand, many platforms (no multibrand)

Date: 22 Nov 2026 · Status: Accepted (owner direction) · Supersedes the pre-1.0 multi-brand setup (see CHANGELOG 0.x)

**Amended by DEC-19 (1.12.0):** the Brand collection now holds seven colour themes of this one brand (One, Electric, Ember, Lilac, Violet, Teal, Magenta). They swap nine colour roles only; the logo, name, voice and material stay one.

**Decision.** One has a single brand. The Brand collection keeps one mode ("One"); the One Biz and Partner modes are removed.
Variation is by **platform** (iOS, Android, Web) through a Platform collection, plus the existing Theme (Light, Dark,
High contrast), Density, Typography (Default, Large text) and Motion (Standard, Expressive, Reduced) modifiers.
A **Component** tier sits above Theme so components bind to their own tokens (button/primary/bg, field/radius …).

**Hierarchy.** Primitives (hidden) → Brand (One) → Theme roles → Component tokens. Modifiers: Platform, Density,
Typography, Motion, Space, System. Code reads the same tree: build_tokens.py → tokens/*.json (DTCG), build_css.py →
styles.css (light on :root since v1.0, dark, high-contrast, data-platform (iOS values on :root; "android" and "web" overrides), data-text-size, reduced motion, bridge for Make).

**Why.** A multibrand layer added cost with no product behind it. Platforms are where One genuinely differs
(touch target 44/48/40, sheet radius 24/28/24, screen margin 20/20/32 for iOS/Android/Web, values as of v1.0.1). One source of truth, global changes at speed.

**Consequences.** v0.5.0: Brand reduced to one mode, Platform (7 tokens × 3 modes) and Component (36 tokens) collections
published in Foundations; Core components rebound; Make kit ships the generated CSS so Make output matches Figma.
