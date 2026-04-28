# Essay 07 — Braille Literacy and the Keyword Problem — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a seventh blog essay at `src/content/blog/07-braille-literacy-and-the-keyword-problem.md` (~800–1,200 words, three sections + References) per the approved design at `docs/superpowers/specs/2026-04-27-braille-literacy-and-the-keyword-problem-design.md`.

**Architecture:** Pure content addition. One new markdown file under the existing Astro `blog` content collection, validated against the schema in `src/content.config.ts`. No code, no config, no schema, no styling, no asset, no navigation changes. The Astro build is the validator: it will fail if the frontmatter does not match the schema.

**Tech Stack:** Astro 6.1 content collections, Markdown, Node 22+, npm. No tests in this repo — verification is `npm run build` succeeding.

---

## File Structure

- **Create:** `src/content/blog/07-braille-literacy-and-the-keyword-problem.md` — the new essay file. Single responsibility: holds the seventh essay's frontmatter and body.
- **Modify:** none.
- **Reference (do not modify):**
  - `src/content.config.ts` — frontmatter schema (`title: string`, `description: string`, optional `heroImage`).
  - `src/content/blog/01-framing-intersectionality-and-edtech.md` and `06-synthesis-recommendations.md` — register and structure templates.
  - `docs/superpowers/specs/2026-04-27-braille-literacy-and-the-keyword-problem-design.md` — the spec; every beat below traces back to it.

---

## Open inputs from user

These two values are placeholders in the spec. The plan handles them as follows:

1. **Vision-Braille arXiv title and ID.** If the user supplies them before drafting, fill them in §3 and References. If not, leave the explicit placeholder strings `[arXiv title — confirm]` and `arXiv:XXXX.XXXXX` so the user can swap them at review time. Do **not** fabricate an arXiv ID.
2. **NFB literacy figure citation.** Plan uses the NFB Jernigan Institute 2009 *Braille Literacy Crisis in America* report. If the user wants a more recent figure, swap at review.

---

## Task 1: Verify the build is green before any change

**Files:** none (verification only).

- [ ] **Step 1: Confirm working directory.**

Run: `pwd`
Expected: `/Users/alanwu/Documents/Working/ILRGL_4035/intersectional-disability-edtech-web`

- [ ] **Step 2: Install dependencies if needed.**

Run: `[ -d node_modules ] && echo "deps installed" || npm install`
Expected: either `deps installed`, or `npm install` succeeds with exit 0.

- [ ] **Step 3: Run the Astro build to confirm a green baseline.**

Run: `npm run build`
Expected: exits 0; output ends with a "Complete!" or similar success line. No content-collection schema errors.

- [ ] **Step 4: No commit.**

This task only verifies state; nothing changed.

---

## Task 2: Create the file with frontmatter only and verify it validates

**Files:**
- Create: `src/content/blog/07-braille-literacy-and-the-keyword-problem.md`

- [ ] **Step 1: Write the file with frontmatter and an empty body.**

Exact content to write:

```markdown
---
title: 'Braille Literacy and the Keyword Problem: How Blind Children Learn to Read the World'
description: 'What a research consultation about visual impairments taught me — and what the literature does not say until you ask for it by the right name.'
---
```

- [ ] **Step 2: Build to confirm the schema accepts the frontmatter.**

Run: `npm run build`
Expected: exits 0. The new entry should appear in the build's output (it lists routes for `/blog/07-...`). No Zod schema errors mentioning `title` or `description`.

- [ ] **Step 3: Stage and commit.**

```bash
git add src/content/blog/07-braille-literacy-and-the-keyword-problem.md
git commit -m "Add empty essay 07 stub: Braille literacy and the keyword problem"
```

---

## Task 3: Draft §1 — *The keyword problem*

**Files:**
- Modify: `src/content/blog/07-braille-literacy-and-the-keyword-problem.md` (append below frontmatter).

Target: ~250–350 words. Four beats from the spec, in order.

- [ ] **Step 1: Append §1 to the file.**

Append this content immediately after the closing `---` of the frontmatter (no header before the first paragraph; section headers in the existing essays are H2):

```markdown

In a recent research consultation with D. Krahmer, the ILR School librarian, I learned that the first decision in any disability-research project is not what to read but what to call the population. The literature on blind and visually impaired children is not one literature; it is at least three, indexed under at least two different names, and the first thing a researcher chooses — without quite knowing they are choosing it — is which of those literatures they want to be reading from.

## The keyword problem

The distinction Krahmer drew is small and consequential: *Blindness* is the medical condition; *Blind* is the population, the social group, the people. The two words surface different controlled vocabularies in different databases. ERIC, the federally maintained education database, indexes most of the K–12 instructional research. PsycINFO indexes the developmental and cognitive-psychology work. HeinOnline indexes the legal and policy literature. *Disability in the Modern World*, a Cornell-licensed primary-source collection, indexes voices from inside the disability community itself. A search for "Blindness" in the medical and clinical databases returns a literature that describes a population to be remediated. A search for "Blind" in ERIC and the community-voiced collections returns a literature that describes learners with a writing system of their own. The keyword choice is already a political choice about which framing of disability you will be reading from.

A researcher who only searches one of these vocabularies — or who hands the search off to one of the AI tools that have proliferated in the last two years, which Krahmer flagly bluntly as "not very reliable" for this kind of terminology-sensitive work — ends up with a partial picture they may not realize is partial. The cost of that is highest precisely where the framing gap is widest, and for blind and visually impaired children, the framing gap is wide. Before saying anything about how blind children actually learn to read and write, then, I want to lay out what the field looks like when you ask for it by the right name.
```

- [ ] **Step 2: Verify build still passes.**

Run: `npm run build`
Expected: exits 0. The page renders.

- [ ] **Step 3: Stage and commit.**

```bash
git add src/content/blog/07-braille-literacy-and-the-keyword-problem.md
git commit -m "Draft essay 07 §1 — The keyword problem"
```

---

## Task 4: Draft §2 — *How blind children learn to read and write the world*

**Files:**
- Modify: `src/content/blog/07-braille-literacy-and-the-keyword-problem.md` (append below §1).

Target: ~450–600 words. Four paragraph-level beats, no internal subheaders inside §2.

- [ ] **Step 1: Append §2 to the file.**

Append:

```markdown

## How blind children learn to read and write the world

Braille is a writing system, not an accommodation. It is tactile rather than visual, organized around a six-dot cell, and in its standard contracted English form ("Grade 2") it uses about 180 contractions and shortforms — many of them logographic in flavor — that compress common words and letter clusters into single cells. Children who learn Braille from kindergarten the way sighted children learn print read it at functional speeds: 150 to 200 words per minute is unremarkable, and skilled adult readers go considerably faster. None of that is a workaround. It is literacy.

The standard finding in the field, and the one most often cited by the National Federation of the Blind, is that something has gone badly wrong with Braille instruction in U.S. public schools. In 1960, roughly half of legally blind school-age children read Braille. By the 2000s, fewer than ten percent did (Jernigan Institute 2009). The cause is not that audio replaced reading; it is that "access" was quietly redefined as audio access. A child with text-to-speech and audiobooks can *consume* text, but consumption is not literacy. They cannot easily *write*, *spell*, *encounter punctuation as a structural feature of a sentence*, or read silently at their own pace. The Braille literacy crisis is, more precisely, a writing-fluency crisis disguised as an access success story — and it is a crisis that audio tools are not designed to solve, no matter how good they get.

This is also where the question stops being technical and starts being intersectional. Braille instruction in the U.S. is delivered by a specialized credential, the Teacher of the Visually Impaired (TVI), and TVIs are unevenly distributed. They cluster in wealthier districts and in states with strong residential schools-for-the-blind traditions; they are sparse in rural districts and in many low-income urban districts. A blind child whose family lives inside that distribution is more likely to receive Braille instruction; a blind child outside it is more likely to be served by a general-education teacher equipped with a screen reader. The technical-access framing — "we gave the child a screen reader" — quietly does the work of obscuring the literacy-deprivation framing — "we did not teach the child to write." Both sentences can be true of the same student in the same year.

The most cited "recent achievement" in this space, ADA Title II's 2024 web-accessibility rule (28 CFR Part 35), is in this light a real but partial win. Public-school digital content must now meet WCAG 2.1 Level AA, with compliance deadlines arriving in 2026 and 2027 depending on entity size. That regime is genuinely useful: it makes screen-reader compatibility legally enforceable rather than aspirational. But it governs how digital text is delivered to a screen reader, not whether the child receiving the text can read Braille. The legal achievement and the literacy gap are running on different tracks; conflating them is the same category error as conflating *Blindness* with *Blind*.
```

- [ ] **Step 2: Verify build still passes.**

Run: `npm run build`
Expected: exits 0.

- [ ] **Step 3: Stage and commit.**

```bash
git add src/content/blog/07-braille-literacy-and-the-keyword-problem.md
git commit -m "Draft essay 07 §2 — How blind children learn to read and write"
```

---

## Task 5: Draft §3 — *What I learned from building a tool* + acknowledgment + References

**Files:**
- Modify: `src/content/blog/07-braille-literacy-and-the-keyword-problem.md` (append below §2).

Target: ~200–300 words for §3 prose; References block matches the format in essays 01 and 06.

- [ ] **Step 1: Append §3, acknowledgment, divider, and References.**

Append:

```markdown

## What building a tool taught me that the literature did not

A note on my own stake. I am the author of Vision-Braille, an open Chinese-Braille translation tool I describe in a preprint on arXiv. I mention this not as a project plug but because building the tool taught me something about Braille that I had not picked up from the educational-research literature: how much of Braille's structure is the structure of *a writing system* — contractions, segmentation rules, language-specific encodings, tone marking in Mandarin's case — rather than the structure of an accessibility feature bolted onto print. The literature I would have found by searching "Blindness" treats Braille as an output format. The literature I found by searching "Braille literacy" treats it as a script with its own pedagogy. Building the tool put me firmly in the second camp before I had finished reading my way out of the first.

That is the small claim I want this essay to leave behind. Ed-tech for blind and visually impaired children that does not start from the second framing — Braille as literacy, not Braille as accommodation — will keep producing tools that make text more *accessible* without making children more *literate*. The two are not the same goal, and the gap between them is what the next generation of intersectional ed-tech work has to close.

---

*Thanks to D. Krahmer, ILR School research librarian, for the consultation that shaped this essay's framing.*

---

## References

ADA Title II final rule. 2024. *Nondiscrimination on the Basis of Disability; Accessibility of Web Information and Services of State and Local Government Entities*, 28 CFR Part 35. U.S. Department of Justice.

Jernigan Institute. 2009. *The Braille Literacy Crisis in America: Facing the Truth, Reversing the Trend, Empowering the Blind.* Baltimore: National Federation of the Blind.

Wittenstein, Steven H. 1994. "Braille Literacy: Preservice Training and Teachers' Attitudes." *Journal of Visual Impairment & Blindness* 88 (6): 516–24.

Wu, Alan, et al. *Vision-Braille: [arXiv title — confirm].* arXiv preprint arXiv:XXXX.XXXXX.
```

> **Drafter note:** the last reference contains two explicit placeholders (`[arXiv title — confirm]` and `arXiv:XXXX.XXXXX`). Do not invent values. If the user has supplied real values by this point, substitute them; otherwise leave them and surface them to the user at review.

- [ ] **Step 2: Verify build still passes.**

Run: `npm run build`
Expected: exits 0.

- [ ] **Step 3: Stage and commit.**

```bash
git add src/content/blog/07-braille-literacy-and-the-keyword-problem.md
git commit -m "Draft essay 07 §3, acknowledgment, and references"
```

---

## Task 6: Word-count and structural check

**Files:** none (verification only).

- [ ] **Step 1: Count words in the body (excluding frontmatter).**

Run:
```bash
awk 'BEGIN{p=0} /^---$/{c++; if(c==2){p=1; next}} p' src/content/blog/07-braille-literacy-and-the-keyword-problem.md | wc -w
```
Expected: between 800 and 1,300 (target band 800–1,200, allow ~100 buffer).

If under 800: surface to the user — do not silently pad.
If over 1,300: surface to the user — do not silently cut.

- [ ] **Step 2: Confirm the section structure.**

Run:
```bash
grep -E '^## ' src/content/blog/07-braille-literacy-and-the-keyword-problem.md
```
Expected exact output (in order):
```
## The keyword problem
## How blind children learn to read and write the world
## What building a tool taught me that the literature did not
## References
```

- [ ] **Step 3: Confirm the placeholder strings are still flagged or have been replaced.**

Run:
```bash
grep -nE 'arXiv:XXXX|\[arXiv title' src/content/blog/07-braille-literacy-and-the-keyword-problem.md || echo "placeholders resolved"
```
Expected: either both placeholder lines are present and reported, or `placeholders resolved`. Surface either result to the user at handoff.

- [ ] **Step 4: No commit.**

---

## Task 7: Final build and dev-server smoke test

**Files:** none (verification only).

- [ ] **Step 1: Production build.**

Run: `npm run build`
Expected: exits 0; the new route `/blog/07-braille-literacy-and-the-keyword-problem/` (or equivalent slug) appears in the build output.

- [ ] **Step 2 (optional, if a browser is available): dev-server check.**

Run in a background-capable shell: `npm run dev`
Then load `http://localhost:4321/blog/07-braille-literacy-and-the-keyword-problem/` (the dev port may differ — read it from the terminal output).
Confirm: title renders, three section headers render, References renders, no console errors.
Stop the dev server when done.

If no browser is available, skip step 2 and rely on the production build in step 1. Say so explicitly to the user.

- [ ] **Step 3: No commit.**

---

## Task 8: Handoff summary to user

**Files:** none.

- [ ] **Step 1: Report to the user, in order:**
  1. The path of the new file.
  2. The four commit hashes (stub, §1, §2, §3+refs).
  3. Final word count from Task 6 step 1.
  4. The state of the two arXiv placeholders (resolved or still present).
  5. Any other beat where the drafter substituted wording — call it out so the user can verify against the spec.

- [ ] **Step 2: Do not push.** The user has not authorized a push. Pushing is out of scope for this plan.

---

## Self-Review

**Spec coverage check:**
- §1 *The keyword problem* (spec lines 47–55): Task 3.
- §2 *How blind children learn* (spec lines 57–67), four beats: Task 4 (one paragraph per beat, in order, including the ADA Title II beat).
- §3 *What I learned from building a tool* (spec lines 69–76): Task 5.
- Acknowledgment line (spec line 80): Task 5.
- References block, four entries (spec lines 82–86): Task 5.
- Placement / filename / frontmatter (spec lines 27–34): Task 2.
- Length 800–1,200 words (spec line 37): Task 6 step 1.
- Three sections + References, H2 headers, `---` divider before References (spec lines 37, 80–81): Task 6 step 2.
- Risks: §1 ≤ 350 words, Vision-Braille reference stays light, audio substitution not coexistence, "Blindness vs. Blind" thread connects §1 and §3 (spec lines 96–99): all built into Tasks 3–5 prose; Task 6 catches §1 length via word count and section structure.
- Open placeholders surfaced to user (spec lines 89–93): Task 6 step 3 + Task 8.

**Placeholder scan:** the only `[...]` markers in the plan are the explicit, called-out arXiv placeholders that the spec requires to remain visible. No "TBD," "TODO," "implement later," or undefined references.

**Type / name consistency:** filename is `07-braille-literacy-and-the-keyword-problem.md` in every task. Section headers are stable across Task 4/5 (drafted) and Task 6 (verified). Verification commands use the same path each time.

**One drafter note left in place by design:** Task 5's drafter note about the arXiv placeholders is intentional — it tells the executing agent not to fabricate the ID.

No issues fixed inline; nothing to fix.
