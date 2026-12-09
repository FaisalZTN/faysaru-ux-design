# Faysaru UX Design Intelligence

![Faysaru UX Design Intelligence](assets/banner.png)

A Codex skill for designing, auditing, and implementing accessible, responsive web interfaces with the 25 Laws of UX.

[Installation](GUIDE.md) · [Features](#features) · [Examples](#examples) · [Bahasa Indonesia](README.id.md)

## What is Faysaru?

Faysaru is a portable instruction bundle that gives an AI coding agent a structured UX workflow. It helps the agent understand a user task, choose relevant design principles, work with the existing design system, and verify changes instead of just making an interface look different.

It does not prescribe a universal visual style. It respects the target project's brand, stack, and behavior. It is not a browser extension, a hosted service, or an automatic accessibility scanner. Browser testing and repository access depend on your agent environment.

## Quick start

**Requirements:** Codex with local skill discovery; a project you can access. No API key or additional runtime dependency is required by the skill itself.

1. Download `skill.zip` from [Releases](https://github.com/FaisalZTN/faysaru-ux-design/releases) once a release is published, or use the source folder in this repository.
2. Extract and copy the entire `faysaru-ux-design` folder into `.agents/skills/` in your target project's root.
3. Start a new Codex session in that project and try:

```text
$faysaru-ux-design Audit this page for UX and accessibility. Do not edit files. Report evidence and prioritize the fixes.
```

The resulting path must be `.agents/skills/faysaru-ux-design/SKILL.md`. For all projects, use `~/.agents/skills/` instead. The [user guide](GUIDE.md) also covers the Node.js installer, backups, verification, and manual removal.

## Features

| Capability | What the skill guides the agent to do |
|---|---|
| 25 Laws of UX | Apply relevant cognitive, behavioral and visual perception principles without treating them as rigid rules. |
| UX audit | Use Nielsen's heuristics, reproducible findings, severity and evidence-based scoring when appropriate. |
| Design systems | Reuse tokens, typography, spacing, semantic colors, components and state patterns. |
| Accessibility | Check WCAG 2.2 AA-related requirements, keyboard access, contrast and focus. Not certification. |
| Responsive UI | Inspect reflow, overflow, touch targets, breakpoints and zoom. |
| Interaction design | Improve feedback, errors, loading, motion, recovery and UX writing. |
| Reading experiences | Support article layouts, academic manuscripts, reference navigation and readability. |
| Learning and exams | Support practice, CBT setup, active sessions and results while protecting existing exam logic. |
| Frontend QA | Check behavior, diff scope, regression risks and test evidence. |

## How it works

1. Discover: inspect the existing project, user goal, and constraints.
2. Diagnose: select relevant UX principles and collect evidence.
3. Design: define layout, hierarchy, states and responsiveness.
4. Implement: make scoped changes only if requested.
5. Verify: run available tests and review the diff.
6. Report: distinguish verified, failed and untested results.

Choose an **audit**, **design**, **implementation**, or **review** task. The skill never grants repository write, merge, or deployment authorization.

## Examples

These are illustrative prompts and expected report structures, not measured benchmark results.

| Goal | Prompt after `$faysaru-ux-design` |
|---|---|
| Audit | Inspect this dashboard; list evidence, severity and suggested fixes. Do not edit. |
| Redesign | Improve the mobile layout using the attached reference and existing design tokens. |
| Reading | Improve article readability without changing content, citations or links. |
| Exam | Improve the question navigator while preserving the timer, answers and scoring. |
| Review | Review this frontend diff for UX regressions, accessibility and missing tests. |

**Illustrative finding:** On a narrow viewport, a fixed-width table could overflow the screen. Inspect the actual viewport, report the evidence, propose a context-appropriate responsive layout, and retest. Do not mark the issue fixed before verifying it.

## Reference library

The agent loads references as needed rather than reading everything for every task.

| Reference | Covers |
|---|---|
| [Laws of UX](skills/faysaru-ux-design/references/laws-of-ux.md) | All 25 principles and trade-offs |
| [UX audit](skills/faysaru-ux-design/references/ux-audit.md) | Heuristics, severity, evidence and optional rubric |
| [Design system](skills/faysaru-ux-design/references/design-system.md) | Tokens and component consistency |
| [Visual hierarchy](skills/faysaru-ux-design/references/visual-hierarchy.md) | Layout and grouping |
| [Typography](skills/faysaru-ux-design/references/typography.md) | Reading and text hierarchy |
| [Color](skills/faysaru-ux-design/references/color-system.md) | Semantic colors and contrast |
| [Accessibility](skills/faysaru-ux-design/references/accessibility.md) | Accessible interaction |
| [Responsive design](skills/faysaru-ux-design/references/responsive-design.md) | Reflow and viewport tests |
| [Interaction design](skills/faysaru-ux-design/references/interaction-design.md) | States, feedback, performance |
| [Journal](skills/faysaru-ux-design/references/journal-guidelines.md) | Article and manuscript patterns |
| [CBT](skills/faysaru-ux-design/references/cbt-guidelines.md) | Learning and exam experiences |
| [QA checklist](skills/faysaru-ux-design/references/quality-checklist.md) | Regression tests and evidence |
| [Installation](skills/faysaru-ux-design/references/installation.md) | Skill discovery and smoke prompts |

## Updates

To receive release notifications on GitHub, choose **Watch → Custom → Releases → Apply**. The installer offers an on-demand `check-update` command for managed installations. Check your notification delivery settings for web or email.

- [Releases](https://github.com/FaisalZTN/faysaru-ux-design/releases): downloadable versions and release notes when published.
- [CHANGELOG.md](CHANGELOG.md): changes by version.
- [GUIDE.md](GUIDE.md#update-or-remove): update, uninstall, and restore instructions.

Start a fresh Codex session after replacing the installed skill.

## FAQ

**Does Faysaru automatically fix my website?** No. It guides an agent; editing requires an implementation request and available tools.

**Does it guarantee a perfect UX score or WCAG compliance?** No. Heuristic review is not user research or formal certification. Test and report unknowns.

**Is this a Codex plugin or npm package?** This initial version is a standard agent skill, not an independently registered marketplace plugin or npm package.

**Can I use it on different websites?** It is designed to be framework-neutral. Agent support and behavior should be verified in each project.

## Contributing and roadmap

See [CONTRIBUTING.md](CONTRIBUTING.md) and [ROADMAP.md](ROADMAP.md). Report reproducible problems through GitHub Issues after the repository is published. Do not include credentials, private source, or personal data.

## Credits

- [Laws of UX](https://lawsofux.com/) by Jon Yablonski — design psychology concepts, paraphrased with practical applications.
- [Nielsen Norman Group](https://www.nngroup.com/articles/ten-usability-heuristics/) — usability heuristics.
- [W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/) — accessibility guidance.
- [OpenAI documentation](https://developers.openai.com/api/reference/cli) — Codex skill directory conventions.
- [anti-slop](https://github.com/miqdadbadjuber/anti-slop) — inspiration for documentation organization, not a dependency or affiliation.

## License

Released under the [MIT License](LICENSE). Third-party sources retain their respective rights.
