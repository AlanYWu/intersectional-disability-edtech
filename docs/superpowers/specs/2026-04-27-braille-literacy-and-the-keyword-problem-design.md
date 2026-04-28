# Design — Braille Literacy and the Keyword Problem

**Status:** approved through brainstorming, awaiting user review of written spec
**Author:** Alan Wu
**Date:** 2026-04-27

## Goal

Add a seventh essay to the project blog: a short primer on Braille literacy and how blind and visually impaired children learn to read and write, framed by a methodology lesson from a research consultation. The post sits as a peer to the existing six RQ / framing essays in `src/content/blog/`.

## Non-goals

- Not a comprehensive review of the visual-impairments literature.
- Not a case study of the author's Vision-Braille tool — the tool is referenced once, near the close, as a personal-stake disclosure with an arXiv pointer. No screenshots, no implementation details.
- Not a methodology essay. Methodology is the opening hook (§1) and a thread that returns at the close (§3). The bulk of the post (§2) is the substantive primer.
- Not "recent achievements" framing. The post is a status-quo / 101-style introduction; ADA Title II 2024 appears as one beat in §2 but is not the spine.

## Audience

Readers of the existing blog who do not necessarily know the visual-impairments field — i.e., readers familiar with the project's intersectionality framing but unfamiliar with how blind and VI children actually acquire literacy. The post should make sense as a standalone primer and also as the seventh entry in a sequence.

## Placement and file

- **File:** `src/content/blog/07-braille-literacy-and-the-keyword-problem.md`
- **Numbering:** Drops the `rq` prefix used by 02–05 because this post is not tied to a specific research question; uses the same `0N-slug.md` form as 01 and 06.
- **Frontmatter schema** (matches `src/content.config.ts`):
  - `title: 'Braille Literacy and the Keyword Problem: How Blind Children Learn to Read the World'`
  - `description: 'What a research consultation about visual impairments taught me — and what the literature does not say until you ask for it by the right name.'`
  - No `heroImage`, no date (the project removed dates in commit `e3af2f8`).

## Length and structure

~800–1,200 words, three sections, References block at bottom, matching the visual format of essays 01–06 (H2 section headers, `---` divider before References).

### §1 — The keyword problem (~250–350 words)

Opening hook: the methodology lesson reframes what the post is about before the topic itself appears.

**Beats:**
1. Concrete moment in the consultation. Name "D. Krahmer, the ILR School research librarian" once on first reference, then "Krahmer" — no pronoun.
2. The lesson: "Blindness" vs. "Blind" surface different literatures (medical/clinical vs. social/community). ERIC for education, PsycINFO for psychology, HeinOnline for law, *Disability in the Modern World* for primary sources voiced by the community. The keyword choice is already a political choice.
3. Generalize: a researcher who searches one vocabulary, or who trusts an AI search tool ("not very reliable," per the consultation), ends up with a partial picture. Especially costly for blind and VI children, where medical literature describes a population to be remediated and educational/community literature describes learners with their own writing system.
4. Pivot: "Before saying anything about how blind children actually learn, I want to lay out what the field looks like when you ask for it by the right name."

**Tone:** First-person, academic but plain-spoken, willing to make a normative claim. Matches the register of essays 01–06.

### §2 — How blind children learn to read and write the world (~450–600 words)

The substantive primer. Four paragraph-level beats; no internal subheads.

1. **Braille is a writing system, not an accommodation.** Tactile, six-dot cell. Contracted ("Grade 2") English Braille uses ~180 contractions. Taught from kindergarten the way print literacy is. Children who learn Braille early read at functional speeds (150–200+ wpm). Frame Braille as *literacy*, not a workaround for literacy.
2. **Dual-media instruction and the literacy decline.** The standard finding: in 1960, ~50% of legally blind U.S. school-age children read Braille; by the 2000s, that figure had dropped below 10% (NFB / Jernigan Institute). Cause: "access" got reinterpreted as audio access (TTS, audiobooks) — a child can *consume* text but not *write* it, *spell* it, or *encounter punctuation as a structural feature of language*. The literacy crisis is a writing-fluency crisis disguised as an access success story.
3. **Why this is intersectional, not technical.** Braille instruction requires a Teacher of the Visually Impaired (TVI). TVIs are unevenly distributed — concentrated in wealthier districts and in states with strong schools-for-the-blind traditions. A blind child in a rural or low-income urban district is more likely to be served by a general-ed teacher with a screen reader than by a TVI with a Braille curriculum. The technical-access framing ("we gave the child a screen reader") obscures the literacy-deprivation framing ("we did not teach the child to write").
4. **What "recent achievements" actually means.** ADA Title II's 2024 web-accessibility rule (compliance deadlines 2026–2027) requires public-school digital content to meet WCAG 2.1 AA. A real win, but one that mostly governs *how digital text is delivered to a screen reader*, not whether the child can read Braille. The legal achievement and the literacy gap are running on different tracks; conflating them is the same category error as conflating "Blindness" with "Blind."

### §3 — What I learned from building a tool (~200–300 words)

Closing section. Light personal-stake reference + tie back to the keyword problem + closing normative claim.

**Beats:**
1. Personal stake, briefly. "I am the author of Vision-Braille, an open Chinese-Braille translation tool (described in [arXiv pointer])." Single sentence on what the build taught that the literature did not — Braille as a script with its own pedagogy, not an accessibility output.
2. Tie back to §1: the literature found by searching "Blindness" treats Braille as an output format; the literature found by searching "Braille literacy" treats it as a script with its own pedagogy. Building the tool put the author in the second camp before finishing the first.
3. Closing claim: ed-tech for blind and VI children that does not start from the second framing — Braille as literacy, not Braille as accommodation — will keep producing tools that make text more *accessible* without making children more *literate*. That is the gap the next generation of intersectional ed-tech work has to close.

### Acknowledgment line + References

Acknowledgment immediately above the `---` divider:
> Thanks to D. Krahmer, ILR School research librarian, for the consultation that shaped this essay's framing.

References (Chicago author-date, matching essays 01–06):
- ADA Title II final rule. 2024. *Nondiscrimination on the Basis of Disability; Accessibility of Web Information and Services of State and Local Government Entities*, 28 CFR Part 35. U.S. Department of Justice.
- National Federation of the Blind, Jernigan Institute. 2009. *The Braille Literacy Crisis in America: Facing the Truth, Reversing the Trend, Empowering the Blind.* Baltimore: NFB.
- Wittenstein, Steven H. 1994. "Braille Literacy: Preservice Training and Teachers' Attitudes." *Journal of Visual Impairment & Blindness* 88 (6): 516–24.
- Wu, Alan, et al. *Vision-Braille: [paper title — placeholder, fill in from arXiv listing]*. arXiv preprint [arXiv:XXXX.XXXXX — placeholder].

## Open placeholders for user to confirm before publish

- Exact arXiv title, authors, and arXiv ID for Vision-Braille.
- Whether D. Krahmer should be credited by full name in the body or only in the acknowledgment line. Current design: named once in §1 body; thanked again in acknowledgment. (User option A from brainstorming.)
- Whether the NFB 1960→<10% figure should be cited from the 2009 NFB Jernigan report or from a more recent NFB / AFB update if one exists.
- Whether to add a single companion footnote pointing readers who want the methodology details to a separate field-note post (out of scope for this draft).

## Risks / things to watch

- The post must not slide into a methodology essay. The opening hook is methodology; the body is topic. If §1 grows past ~350 words, trim.
- The Vision-Braille reference must stay light — one short paragraph, no marketing voice.
- Keep the language about audio-only access precise: audiobooks and TTS are not bad in themselves; the claim is about *substitution*, not *coexistence*. Wording in §2 beat 2 should make this explicit.
- "Blindness" vs. "Blind" framing must remain a live thread connecting §1 and §3. If those two sections lose the connection in drafting, restore it.

## Out of scope (explicit non-asks)

- Hero image.
- Visual companion / browser mockups.
- Changes to other essays, navigation, or `src/zines/advocacy.ts`.
- Any methodology field-note as a second file.
- Any change to the content schema or build configuration.

## Implementation handoff

Next step is to invoke `superpowers:writing-plans` to produce a step-by-step implementation plan for drafting the markdown file, filling placeholders, verifying it builds with the existing Astro content collection schema, and committing.
