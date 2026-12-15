# Glass — Anti-AI-Slop Agent Skill for Frontend & UI Engineering

[![License: MIT](https://img.shields.io/badge/License-MIT-black.svg)](LICENSE)
[![Standard: agentskills.io](https://img.shields.io/badge/Standard-agentskills.io-111111.svg)](SKILL.md)
[![Runtime: Node 18+](https://img.shields.io/badge/Node-18%2B-339933.svg)](package.json)
[![Dependencies: Zero](https://img.shields.io/badge/Dependencies-0-blue.svg)](package.json)

**Stop shipping generic AI-generated websites.**

`Glass` is a universal, token-efficient **Anti-AI-Slop AI agent skill** (`agentskills.io` standard) for **Claude Code, Cursor, Antigravity, Codex, Gemini CLI**, and browser chats (**ChatGPT, Claude, Gemini Web**). It audits and eliminates statistical AI UI fingerprints from existing codebases and guides layout-first, product-authentic frontend builds in **HTML/CSS, Tailwind CSS, React, Next.js, and Vite**—without turning every site into a cloned dark-mode agency template.

---

## Visual Proof — One Skill, Zero House Style

Every site below was built strictly under `Glass` rules—**0** static slop findings, **0px** desktop/mobile overflow, and **completely different layouts, navbars, type systems, and color worlds** tailored to each brand:

![Glass Showcase — Full-bleed architectural hero with clean refractive glass nav pill and terracotta spot CTA](docs/images/showcase-hero.png)

| Playful Tactile Pop (Consumer Beverage) | Ice-Silver Industrial Showroom (Audio Hardware) |
| :---: | :---: |
| ![Playful yellow tactile pop soda site with organic waves and studio cutout](docs/images/showcase-zest.png) | ![Frost-silver industrial headphone showroom with ghost outline wordmark](docs/images/showcase-aura.png) |

| Diagonal Chromatic Poster (Cinema House) | Staggered Arch Masks & Polarity Inversion (Studio) |
| :---: | :---: |
| ![Diagonal crimson and vermilion cinema poster with vertical spine nav](docs/images/showcase-monolith.png) | ![Staggered editorial layout with architectural arch mask and dissolving edge mask](docs/images/showcase-stagger.png) |

---

## What Makes Glass Different From Generic Design Prompts

Most "make it look modern" prompts replace cheap AI slop with **fancy slop**—obsidian+gold palettes, indigo-purple gradients, stacked glass cards, all-caps eyebrow lines above every `<h1>`, two-tone half-colored headlines, and recycled `Inter + IBM Plex Mono` stacks.

`Glass` solves both generic slop and fancy slop with four engineered guardrails:

1. **8 Distinct Visual Grammars & 5 Diversity Axes (Zero House Style):** Never copies reference layouts or repeats one "dark glass" look across unrelated brands. Independently calibrates **Visual Grammar** (*Diagonal Poster, Playful Tactile Pop, Ice-Silver Industrial, Cyber Matrix, Swiss Macro, 50/50 Lookbook, Atmospheric Architectural, or Daylight/Graphite Pro Instrument*), **Nav Architecture**, **Focal Anchor**, **Geometry**, and **Audience Era**.
2. **3-Tier Automatic Real-Photo Protocol (`scripts/fetch-media.mjs`):** On photo-driven brands, proactively adds real photography via your agent's native image-gen tool or the included zero-dependency `fetch-media.mjs` CLI (official free Pexels / Unsplash / Openverse APIs)—strictly banning cartoon SVG clip-art scenes and hallucinated 404 URLs.
3. **Dual-Mode Workflow:**
   - **Mode A — Surgical Polish (Refactor AI-Slop Apps):** Runs deterministic static + optional live DOM/APCA forensics → emits a 5–8 line **Deletion Manifest** → strips loud slop and "clean AI slop" (**actively replacing default AI fonts, cliché palettes, and boilerplate hero/card shells** unless custom brand fonts exist) while keeping every route, prop, state hook, handler, and test intact.
   - **Mode B — Clean-Start (Build From Scratch):** Locks product soul, 1 of 8 Visual Grammars, real photography, and contemporary foundry typography **before** styling—alternating section rhythms cleanly down the scroll.
4. **Zero-Dependency Forensic Scripts:** Pure Node 18+ static slop scanner (`audit-static.mjs`), verified photo fetcher (`fetch-media.mjs`), and optional rendered Playwright DOM/APCA/overflow verifier (`audit-dom.mjs`) that auto-uses existing Chromium/Chrome/Edge and skips cleanly in `<1s` if Playwright is absent.

---

## Quick Install — Pick Your Platform

| Where you work | What to use | How to get it |
| :--- | :--- | :--- |
| **Claude Code, Antigravity, Cursor, Codex, Gemini CLI** | Full `Glass` skill (`/glass`) | Clone repo + run `node scripts/install.mjs` below |
| **Claude.ai (Web / Desktop)** | Uploadable `/glass` Skill **or** Project | Download **`glass-skill.zip`** from [Releases](https://github.com/Mohit-webber/glass-ui/releases/latest) → **Settings → Capabilities → Skills → Upload** *(or paste [`dist/PROMPT_LITE.md`](dist/PROMPT_LITE.md) in a Claude Project)* |
| **ChatGPT / Gemini Web** | Lite prompt (`924 tokens`) | Copy or attach **[`dist/PROMPT_LITE.md`](dist/PROMPT_LITE.md)** into your Custom GPT, Gemini Gem, or chat |

### Option 1: Coding Agents (Claude Code, Antigravity, Cursor, Codex, Gemini CLI)
Requires **Node.js 18+** (zero `npm install` needed):

```bash
# 1. Clone the repository
git clone https://github.com/Mohit-webber/glass-ui.git
cd glass-ui

# 2. Install into your current project (.agents/skills/glass — Antigravity, Codex, Gemini CLI)
node scripts/install.mjs --target agents

# Or install globally for your AI coding agent:
node scripts/install.mjs --target antigravity --global   # ~/.gemini/config/skills/glass
node scripts/install.mjs --target claude --global        # ~/.claude/skills/glass
node scripts/install.mjs --target cursor --global        # ~/.cursor/skills/glass
node scripts/install.mjs --target all --global           # All supported agents at once
```

### Option 2: Web Chats (Claude.ai, ChatGPT, Gemini Web)
- **Claude.ai Skills (`/glass`):** Download **`glass-skill.zip`** from the [latest GitHub Release](https://github.com/Mohit-webber/glass-ui/releases/latest) and upload it under **Settings → Capabilities → Skills**.
- **Claude Projects / Custom GPTs / Gemini Gems:** Copy or attach **[`dist/PROMPT_LITE.md`](dist/PROMPT_LITE.md)** (**937 tokens**) as your system instructions.

---

## Token Efficiency (Enforced by Automated Build Gate)

Progressive disclosure keeps idle startup cost to **66 tokens** and caps typical full runs under **3,500 tokens** (measured using a conservative upper-bound estimator: `max(ceil(chars/4), ceil(words*1.35))`):

| Loading Tier / Module | Tokens | When Loaded |
| :--- | :---: | :--- |
| **Tier 1 — Discovery** (`SKILL.md` YAML frontmatter) | **66** | Always (session startup) |
| **Tier 2 — Core Router** (`SKILL.md` body) | **1,189** | Only when a UI task triggers Glass |
| **Tier 3 — `references/forensics.md`** | **577** | On-demand (loud + clean AI-slop checklist) |
| **Tier 3 — `references/stack-react.md`** | **589** | On-demand (React / Next.js / Vite refactor safety) |
| **Tier 3 — `references/stack-tailwind.md`** | **613** | On-demand (Tailwind token & utility hygiene) |
| **Tier 3 — `references/copy-restraint.md`** | **618** | On-demand (anti-botsplaining & anti-prompt-parroting) |
| **Tier 3 — `references/motion-physics.md`** | **683** | On-demand (custom easing & Frequency-Zero motion) |
| **Tier 3 — `references/layout-first.md`** | **689** | On-demand (utility/app layout-first planning) |
| **Tier 3 — `references/art-direction.md`** | **838** | On-demand (diverse topologies, photo art-direction & 1% craft) |
| **Tier 3 — `references/ux-ergonomics.md`** | **844** | On-demand (forms, controls, nav & cognitive load) |
| **Tier 3 — `references/craft-physics.md`** | **845** | On-demand (APCA/OKLCH optics, micro-type & surfaces) |
| **Tier 3 — `references/brand-systems.md`** | **860** | On-demand (8 visual grammars, 5 diversity axes, era fit & effects) |
| **Browser-Chat Tier** (`dist/PROMPT_LITE.md`) | **937** | Standalone web-chat edition |
| **Typical Run Total** *(Core + 2 largest refs + static JSON)* | **≤ 3,494** | Strictly under **3,500-token** ceiling |

---

## Standalone CLI Forensic Audits

Run the deterministic UI audits directly from any terminal or CI pipeline:

```bash
# Tier 0: Zero-dependency static code scanner (14 AI-slop detectors + stack detection)
node scripts/audit-static.mjs ./src

# Tier 1: Optional rendered DOM + W3G APCA contrast + 1440px/390px overflow check
# Auto-falls back Chromium -> Chrome -> Edge; skips cleanly in <1s if Playwright is absent.
node scripts/audit-dom.mjs http://localhost:3000

# Tier 2: Optional capped visual critique capture (at most 2 viewport PNGs saved to disk)
node scripts/audit-dom.mjs http://localhost:3000 --shots ./.qa-shots

# Verified Media Fetcher: Download real commercial photos (uses free PEXELS_API_KEY, UNSPLASH_ACCESS_KEY, or zero-key Openverse)
node scripts/fetch-media.mjs "minimalist architecture interior" --orientation landscape --count 3 --download ./assets/media
```

---

## Benchmarks (Including "Boring Site" Anti-Uniformity Tests)

Stress-tested across five contrasting builds—including three unglamorous utility/service sites—to verify zero house-style leakage and zero logic regressions:

| Benchmark | Mode | Static Slop Findings | APCA Fails | Mobile Overflow (`390px`) | Logic Regression |
| :--- | :--- | :---: | :---: | :---: | :---: |
| Local Family Dental Clinic | Surgical Polish | `27 → 0` | `0` | `219px → 0px` | Pass |
| Dense B2B Invoicing Dashboard | Surgical Polish | `24 → 0` | `0` | `483px → 0px` | Pass |
| Plain Webhook API Docs | Clean-Start | `0` | `0` | `0px` | N/A |
| Rugged Field Watch Launch *(0 photos)* | Clean-Start | `0` | `0` | `0px` | Pass |
| SOLIS Architectural Studio *(5 sections)* | Clean-Start | `0` | `0` | `0px` | Pass |
| KŌRŌ Flagship Coffee House *(3 pages)* | Clean-Start | `0` | `0` | `0px` | Pass |

---

## Development & Release Checks

```bash
# Recompile dist/PROMPT_LITE.md and enforce frontmatter, link, and token ceilings
npm run build

# Run full automated verification suite (static audit, graceful DOM skip, cross-AI install)
npm run verify
```

---

## Want Your AI-Built Site or App Professionally Retouched?

`Glass` Core is free and MIT-licensed forever. If you shipped an AI-generated SaaS landing page or web app and want a hands-on **48-hour Anti-Slop UI Retouch** (custom typography, brand color system, layout rebuild, and mobile/APCA polish), reach out directly:

- **Email:** [webfieldstudio@gmail.com](mailto:webfieldstudio@gmail.com)

If `Glass` saved your build from looking like AI slop, **drop a star on this repo** so more builders find it.

---

### Accessibility & Legal Scope
`audit-dom.mjs` reports heuristic W3G APCA contrast diagnostics to catch legibility regressions early during engineering—it is a developer QA aid, not legal WCAG/ADA compliance certification.

## License
MIT — free to use, fork, and ship in personal or commercial projects.
