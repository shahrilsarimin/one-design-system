# Motion

Motion explains change. It is a token and a component property, never a one-off.

## Rules

- **MOT-01** Use semantic motion variables only: `motion/enter`, `exit`, `expand`, `collapse`, `feedback`, `page-transition`, `attention`, `ai-thinking`.
- **MOT-02** Every animation has a Reduced mode equivalent (instant change or fade). Test with OS reduced-motion on. In CSS, both `prefers-reduced-motion: reduce` and `data-motion="reduced"` stop every loop and show reveals instantly; `data-motion="expressive"` applies only when the OS allows motion.
- **MOT-03** Most UI transitions are under 300ms; large surfaces up to 500ms. Exits are faster than entrances.
- **MOT-04** Never block the user during non-critical motion.
- **MOT-05** No layout animation on data-entry screens.
- **MOT-06** No flashing more than 3 times per second.
- **MOT-07** AI states (thinking, streaming, generating) use the dedicated `ai-thinking` motion so users learn to read them.
- **MOT-08** Expressive motion is for Engaging and Expressive surfaces only (see the expression scale below).
- **MOT-09** Attention motion plays once and never loops. Looping is reserved for `ai-thinking`, loaders and the two ambient loops (`.one-marquee` logo strips, `.one-orbit` integration orbits), which pause on hover and stop under reduced motion.

## Expression scale

Every surface sits on one of three levels. The level decides the motion mode and how much brand colour and gradient it may carry.

| Level | Surfaces | Motion mode | Brand expression |
|---|---|---|---|
| Functional | Forms, settings, tables, checkout, any data entry | Standard (Reduced when the OS asks) | Neutral surfaces only; no gradients |
| Engaging | Home and dashboards, onboarding, empty states, success moments | Standard, Expressive for one moment per screen | One stone or gradient accent per screen |
| Expressive | Marketing pages, launch and campaign sections, gradient media | Expressive | Mesh gradients (`.one-gradient`, never a single round orb) and grain allowed; text still meets contrast |

## Modes

| Mode | Use |
| --- | --- |
| Standard | Default product UI |
| Expressive | Onboarding, celebrations, campaigns |
| Reduced | Accessibility; mapped to OS setting |

## In Figma

Build motion with Figma Motion's timeline. Bind durations to the Motion collection. Turn repeated animations into animated components so motion travels with the component. Developers read the timeline in Dev Mode and copy CSS, JSON or React.
