# nuLyft website — handoff

You are picking up an in-progress build. This document is the narrative and
the current state. **`AGENTS.md` (symlinked as `CLAUDE.md`) is loaded into
your context automatically** and carries the stack, conventions, and a
per-section index of hard-won technical gotchas — do not duplicate it here,
read it and trust it (but see section 9: a few of its notes are stale).

Read this file once at the start of the session, then work from `AGENTS.md`.

_Last brought current: 17 Dec 2026, against commit `42f76d4`._

**Where things stand right now:** the whole site is built — the
**redesigned home page**, Studio, About Us, Contact Us, Careers, the two legal
pages, all three case studies and the three capability pages — responsive
from 1440 down to 320, and **everything is on `origin/main`** (section 8).
`astro check` is clean (0 errors, 0 warnings) and `npm run build` produces
all 14 pages.

The last threads of work, all 27–29 Oct 2026: the house copy rules applied
site-wide, eyebrows put back in capitals, the Privacy Policy and Terms pages,
the phone fix for blank sections (`normalizeScroll` off on touch), the AI &
Automation technology grid on phones, and the Careers open-applications form.

Things to raise unprompted:

- **The Contact and Careers forms have no backend.** Contact opens the
  visitor's mail client; Careers is UI only and a developer is adding the
  endpoint. Each has a single `deliver()` hook (section 7).
- **The footer's Contact column runs past the screen between 901 and ~940**
  on every page — the email is clipped by up to 41px (measured 17 Dec;
  section 7).
- **Seven commits reached `main` without a pull request** (section 8), and
  local `main` is 31 commits stale.

---

## 1. What the project is

A static marketing site for **nuLyft Technologies Pvt. Ltd.**, built
section-by-section from a Figma design, with heavy GSAP animation. Astro 7,
no UI framework, scoped CSS + tokens.

Working directory: `/Users/revanthb-3905/Downloads/Revanth/nulyft-website`

```
npm run dev      # http://localhost:4321 — runs as a daemon in Astro 7
npx astro dev status | logs | stop
npm run build    # static output to dist/
npx astro check  # typecheck
npm run optimize:svg   # run after adding any icon
```

`npm run dev` returns immediately and leaves the server running in the
background (pid in its output); stop it with `npx astro dev stop`. If scripts
504 after an install or a config edit, see "Development" in `AGENTS.md`.

### Routes

| route | page | notes |
| --- | --- | --- |
| `/` | Home (redesign, Figma 664:2977) | five sections + CTA/footer |
| `/home-old` | the previous home page | not linked anywhere; kept untouched |
| `/studio` | Work (667:3302) | the nav's "Work" |
| `/about` | About Us (669:3594) | |
| `/contact` | Contact Us (672:3795) | the nav's "Get Started" and every "talk to us" button |
| `/careers` | Careers (503:3819) | apply form while no roles are listed |
| `/product-design`, `/product-engineering`, `/ai-automation` | capability pages | in the nav's Capabilities menu and the footer |
| `/work/lms-education-saas` | LMS / Skill Wagon case study (505:4185) | |
| `/work/ai-recruitment-platform` | Recruitment case study (514:6633) | |
| `/work/nxtdealer` | NxtDealer case study (510:5689) | `/work/automotive-marketplace` redirects here (`astro.config.mjs`) |
| `/privacy-policy`, `/terms-and-conditions` | legal pages | no Figma; copy from the user |

---

## 2. How the user works — read this before doing anything

This matters more than any technical detail. The user has a consistent
process and expects it followed:

- **One section at a time.** Never build ahead. They will hand over the next
  section when they are ready.
- **For anything animated: explain first, build second.** The user describes
  the micro-interaction in their own words (Figma carries no motion data),
  then expects you to write back *what you understood* and wait for approval.
  Building before that approval is the one thing they have pushed back on.
- **"Just observe" / "don't do anything" means exactly that.** Inspect,
  produce no code, and do not volunteer your interpretation until asked.
- **Verify against Figma before moving on.** They notice sub-pixel and
  colour differences and will send a screenshot when something is off.
- They are happy for you to make structural/engineering calls (file layout,
  data modules, tokens) without asking. They are not happy for you to invent
  motion or layout that the design does not imply.
- They write quickly and with typos; read for intent, and if two readings
  would produce materially different work, ask.
- **Build the whole page first, then the interactions.** On the capability
  pages the user pushed back hard when a session spent half an hour on one
  hero: they want every section built statically, then they describe the
  interactions. (This is the exception to "one section at a time" — for a
  new page, follow what they say in the request.)

### Copy and visual rules they have set (all in `AGENTS.md` in full)
- **The brand is always "nuLyft"**, even opening a sentence; the company
  "nuLyft Technologies Pvt. Ltd.".
- **Sentence case** for headings, labels, links and every button; proper
  names and acronyms keep their capitals. **Eyebrows render in capitals**
  (CSS uppercase, text typed in sentence case); capability page names are
  Title Case as names in the menu and footer. Fix typos rather than
  reproduce them.
- **No italic hero emphasis** — every hero `<em>` is upright at the
  headline's weight.
- **Eyebrows have 8px corners**, not full pills (a reviewer read the round
  pill as the mark of an AI-generated site).
- **Imagery shows AI built into software, not robots.**
- **Section spacing is one token, `--section-y`** — never hard-code it.

### Things they have corrected, worth not repeating
- Building an animation before explaining it.
- Claiming something was fixed when only part of it was (the "Workflow
  Orchestration" label — fixed at the wrap and at rest, still visible
  mid-motion). Verify the whole cycle, not the resting frame.
- A scrubber that rewound right-to-left on loop; they wanted the restart to
  carry no backwards motion.
- **Mobile passes that just scale the desktop down.** They expect each section
  analysed and re-designed for the small screen, type re-set, only pictures
  scaled. Specifically rejected:
  - auto-advancing / auto-cycling as the mobile stand-in for a scroll pin or
    hover — **make it tap-driven**;
  - decorative pieces overlapping content (tool chips over the hero
    screenshots);
  - swapping a diagram for a different layout — they want **the desktop
    pattern kept**, re-proportioned for the phone (the Product Engineering
    hero), as long as its text stays readable (~11px+). The one exception
    they chose: the AI & Automation technology orbit becomes a grouped,
    labelled grid at <= 700, because fitted it was 24 unlabelled squares.
  The same notes are saved in Claude's memory for this project.
- A home "about" section that copied the About page's *layout* — they wanted
  its *idea* in one simple section.
- A robot-arm photo on a hero slide ("we are not creating robots").

---

## 3. Figma

File key: `ZmUyOEk5OTAT1F6WTRw00a` (named "Dump").
The user supplies a node link per section. Access is via the Figma MCP tools.

**`get_design_context` is authoritative. `get_metadata` has been wrong in
four separate sections** (wrong coordinates, wrong y-values, self-inconsistent
group bounds). When the two disagree, measure the render — take a
`get_screenshot` and detect positions in the image. `AGENTS.md` documents
each instance.

Also: `download_assets` and `get_design_context` can return **different
artwork for the same node** — the client logos came back flat grey from one
and in full colour from the other. **For copy updates, read the text with
`use_figma`** (`characters` of every visible TEXT node); layer names are
stale.

New copy from Figma arrives in Title Case and with the frame's typos — set it
to the house rules (section 2) as it lands.

---

## 4. What is built

Every page is `src/pages/*.astro`; every section owns its geometry in
`src/data/` and its motion in `src/scripts/` (or its own `<script>`).
`AGENTS.md` has a section per page with the traps.

### Site-wide
- **Nav** (`Nav.astro`): the floating 1240 x 72 card 48px down, with a
  Capabilities menu (neutral grey hover, lavender + dot on the current page).
  Hides on scroll down, returns on scroll up or when the mouse nears the top;
  held open while a menu is expanded or keyboard focus is inside. Phone
  drawer below 900.
- **CTA + footer** (`CtaFooter.astro`): columns Capabilities / Company /
  Contact; pages pass their own CTA `title`/`body`/`button`; `cta={false}`
  drops the card (Contact and the legal pages). Footer links: Terms and
  Privacy go to the legal pages; "Support" is removed.
- **Buttons** (`PillButton`): brand hover / pressed / focus states.
- **Eyebrows**: always the shared `EyebrowBadge`.
- **Favicon**: the nuLyft mark (`public/favicon.*`).

### Home — `/`
| # | section | component | motion |
|---|---|---|---|
| 1 | Hero | `HomeHero.astro` | three slides (product design / engineering / AI & automation), 3s each, pauses on hover / focus-visible / off screen; notched photo mask drawn in two vector pieces so it stretches for a longer button |
| 2 | A little about nuLyft | `HomeAbout.astro` | a statement + one line of three starting points into the nuLyft mark; a CSS dot runs it |
| 3 | Craft | `HomeCraft.astro` | reveal + card hover tints |
| 4 | Why | `HomeWhy.astro` | entrance once: the mark rises through the platform, connectors grow to the cards |
| 5 | Shaping ("Possibility into progress") | `HomeShaping.astro` | entrance sweep + connectors to the steps; ambient ring-dot drift |
| 6 | CTA + footer | `CtaFooter.astro` | card fan cycles (`cta-fan.ts`) |

Copy and geometry in `src/data/home.ts`.

### The old home page — `/home-old`
Not linked, left exactly as it was. It still carries the original eleven
sections and their scripts — the hero card-pair loop (`hero.ts`), the
What We Do rows, Selected Work, Why nuLyft's arc conveyor, the pinned Our
Process, the four Technology cards, Industries, Clients. Every one of those
`AGENTS.md` sections ("Hero animation", "Technology — …", "Industries",
"Our Clients", "Mobile") describes *this* page now. Ask the user before
deleting it — it is the only place that code is still exercised.

### Studio — `/studio`
`CentredHero` over `ui/HeroBackdrop`, then `StudioProjects` (three
`ProjectCard`s: LMS, Recruitment, NxtDealer — every card has a case study)
and `CtaFooter`. Data in `src/data/studio.ts`. The filter tabs, Talent
Intelligence pitch and Narrative decks were removed with the redesign
(recoverable from git before `home-redesign`).

### About Us — `/about`
`CentredHero`, `AboutPaths` (the "next step" diagram — dots travel each line
into the mark, `about-paths.ts`, user-approved), `AboutPartner`. Data in
`src/data/about.ts`.

### Contact Us — `/contact`
`CentredHero`, `ContactDiscuss`, `ContactForm`, then `CtaFooter cta={false}`.
The form validates natively and opens a pre-filled email to
`contact@nulyfttech.com`; "Book a call" scrolls to the form. Both decorative
line arts are rasters on purpose (the SVGs made the page lag).

### Careers — `/careers`
`CentredHero`, `CareersPerks` (culture bento), then **`CareersApply`** while
`jobs` in `data/careers.ts` is `[]` (it is) — a pitch panel beside a resume
form (name, email, area of interest, LinkedIn/portfolio, resume drop zone,
note). Add roles to `jobs` and `CareersJobs` renders the grid instead, with
no code change.

### Legal — `/privacy-policy`, `/terms-and-conditions`
`CentredHero` over `LegalDoc`, data in `src/data/legal.ts` (dated 28 October
2026 via `PUBLISHED`). The contents rail is pinned by `legal-toc.ts` (sticky
does not work under ScrollSmoother) and becomes a disclosure below 1081. All
the "[Insert …]" placeholders are filled in (office, CIN, emails,
jurisdiction Hyderabad).

### The three case studies
| page | data | motion |
| --- | --- | --- |
| LMS (`/work/lms-education-saas`) | `caseLms.ts` | Overview stack swap (`overview-stack.ts`), Colorography draw-in + hover |
| Recruitment (`/work/ai-recruitment-platform`) | `caseRec.ts` | the same two |
| NxtDealer (`/work/nxtdealer`) | `caseAuto.ts` | Colorography only |

Since the last handoff: the **challenge section is redesigned on all three**
(`case/CaseChallenge.astro` + `case/ChallengeArt.astro` — small UI pictures
of each pain instead of AI-generated photos; the user chose layout B), the
hero eyebrows are just the product name, all copy sits above the screenshot
shadows, and the Automotive page was renamed NxtDealer. Every other section
is static.

### The capability pages
`/product-design`, `/product-engineering`, `/ai-automation` — now linked from
the nav's Capabilities menu and the footer.

| page | interactions |
| --- | --- |
| Product Design | **Design Approach is now a 60s film** (`CapFilm.astro`, `public/videos/nulyft-ux-capabilities.mp4`) replacing the six-step pin; Key Features pins one tab per scroll band (fits shorter laptop windows); Outcomes hover with the top-right card lit by default; Websites Featured marquee |
| Product Engineering | hero pulses hub -> card with chip glows; What We Do hover; Process static by request |
| AI & Automation | hero burst to nine logos; Agents / Workflow state boards; Document and Voice illustrations; industries carousel; **technology ecosystem** orbit (24 floating tiles, hover names each) replaced "What we've been building" — a grouped labelled grid at <= 700 |

Below 1280 every pin and hover becomes tap; nothing changes on its own on a
phone where desktop needs a scroll or hover.

---

## 5. How to verify work in this repo

The user expects claims to be backed by measurement, not by eyeballing.

- **Numbers beat screenshots.** Chrome backgrounds the tab and freezes rAF, so
  captures are routinely taken mid-animation or mid-image-decode. Several
  "bugs" in this build were capture artefacts. Measure
  `getBoundingClientRect` against the Figma coordinates.
- **Seek GSAP timelines with `.progress()`, never `.pause(t)`** — `pause(t)`
  seeks without firing `onUpdate`, so callback-driven properties silently
  report the resting frame.
- **The screenshot tool shifts saturated colour** by roughly (−10, +9, −9) on
  purples while reproducing white exactly. Put a known swatch on the page and
  read it back before concluding a colour is wrong.
- Settle reveal animations by completing the real tween
  (`gsap.getTweensOf(targets).forEach(t => t.progress(1))`), not by
  force-setting visibility.
- **A section that screenshots blank is almost always still painting.**
  Measure first; force-decode with
  `await Promise.all([...imgs].map(i => i.decode()))` and wait ~1s.
- The dev server serves **stale CSS often enough to plan for it**. `touch` the
  component first; if the rule is in the file and in `dist/` but not in the
  page, restart clean:
  `npx astro dev stop && rm -rf node_modules/.vite && npm run dev`.
- **`download_assets` can return the same image for different nodes.** Use
  the per-node `export` for anything in a shared frame, and `md5` the results.
- **Playwright in the scratchpad is the fastest harness**: load at a width,
  capture each `section`, diff 1440 against a capture taken before the
  change, and sweep widths for `scrollWidth`. Never return a GSAP timeline
  from `page.evaluate` — it hangs serialising it. A fresh `npm i playwright`
  wants a browser build that is not downloaded; launch with
  `chromium.launch({ channel: "chrome" })` to use the installed Chrome.
- **Test touch with real gestures** (CDP `Input.synthesizeScrollGesture`,
  `gestureSourceType: "touch"`, mobile device context). `scrollTo` bypasses
  the touch path — that is how the blank-sections-on-phones bug went unseen.
- **Load wide, then resize** as well as loading narrow — scripts that read a
  breakpoint once at load keep desktop behaviour at phone widths.
- **To check a 1440px viewport** in the user's browser, load the page in a
  **1440px iframe** from a plain HTML file in `public/` (no HMR client), and
  delete it when done.

---

## 6. Mobile — every page is done

No page has a Figma mobile frame except five sections of the *old* home page
(section `538:13647`, now `/home-old`). Everything else — the new home, About,
Contact, Studio, Careers, legal, the case studies and the capability pages —
was adapted in code, section by section, and reviewed by the user. The widths
swept and the per-section decisions are in `AGENTS.md` ("Home — mobile",
"About Us and Contact Us — mobile", "The case studies — mobile", the
capability page notes).

The corrections that shaped the method, worth knowing because the diagnosis
was rarely the first thing that looked wrong:

1. Breakpoints read once at load (fixed with `gsap.matchMedia`).
2. A pinned section above another made the lower one feel stuck.
3. The Process curve needed a 180° rotation, not a mirror.
4. Shared components broken only in the 900–1240 band (`.cta` overhang,
   wrapping meta lines, a bento photo 1252px tall) — **audit that band**.
5. **Blank sections on real phones** (Oct 2026): `normalizeScroll` swallowed
   finger scrolling so no ScrollTrigger past the first screen ever fired. Off
   on touch-only devices now.
6. Icon drawings 1.5–3px off centre in their chips on phones — size the
   `.icon` box, never the `svg` inside it.

The pattern: **measure the frame's own render and test which transform or
value predicts every sample**, rather than fixing the one that looks wrong.

---

## 7. Open items

**Needs the user / another developer**
- **Contact form backend.** `deliver()` in `ContactForm.astro` is the one
  function to swap for a real endpoint; today it opens a mailto. "Book a
  call" points at `#contact-form` until there is a booking link.
- **Careers apply backend** — a developer is adding it. `deliver()` in
  `CareersApply.astro` receives the FormData (resume included); the form
  swaps to a thank-you when it resolves.
- **Hosting.** `AGENTS.md` mentions the user checking "the live site" on a
  phone, but the repo has no Vercel link (`.vercel/` absent, no
  `vercel.json`) and the Vercel CLI is not installed here. Ask where it is
  hosted before assuming anything about deploys. If it does go on Vercel:
  Node `>=22.12.0` is pinned in `package.json`, and a cold build regenerates
  every WebP (cache `node_modules/.astro`).
- **Questions asked and never answered:** the Careers frame's CTA copy
  (addresses employers; the page ships the default CTA), the Careers job grid
  sitting 40px short of the column when roles return (1200 in 1240), and the
  Contact form's "John Doe" placeholders on the company and message fields.
- **`/home-old`** — keep or delete (section 4).

**Known defects, not fixed**
- **Footer Contact column overflows 901–~940.** Measured 17 Dec on `/`: the
  Contact column (`.foot__col--contact`, the email link) has its right edge at
  942px at viewports 901 and 930, so `contact@nulyfttech.com` is clipped by up
  to 41px; at 900 the footer restacks and at 960 it fits. The page does not
  scroll sideways. Same footer on every page. (The old handoff called this
  the "Work" column — the footer has since been redesigned; this is its
  successor.)
- **Recruitment and NxtDealer centre their screenshot exports**, and those
  shadows are not centred (~29px above the card, ~93 below), so every card
  there sits ~32px low. No height changes. The LMS page carries measured
  offsets (`off` in `caseLms.ts`) and `AGENTS.md` has the method — porting it
  is the obvious contained fix.
- **LMS spacing audit** (unchanged since September, unverified since the
  challenge redesign):

  | where | frame | ours |
  | --- | --- | --- |
  | Approach: gap between a phase title and its items | 16 | 28 |
  | Approach: each item box in the phase-01 row | 121 (24 above the label, 24 below the rule) | 98, no space above the label |
  | Approach: copy column beside the media | 541 wide, gap ~130, top-aligned | 613, gap 58, vertically centred |
  | UI Screens: copy beside a captioned shot | bottom-aligned in the 394 row | centred, ~137px high |

  They move copy rather than media, so they were left for the user to ask for.
- **Colorography hex labels are ~8px on a phone.** A horizontal scroller was
  ruled out because `normalizeScroll` swallowed horizontal swipes — it is now
  off on touch devices, so that option may be open again. The other fix is
  rebuilding the figure as a swatch list.
- **Desktop product screenshots are illegible at 375**; captions carry the
  meaning there.
- **The AI industries carousel cannot be swiped** — it auto-steps and has no
  swipe handler.
- **Safari has not been checked** — in particular the 3D-transformed rounded
  cards, the Studio plate's nested `backdrop-filter`, the home hero's SVG mask
  pieces and the `@property`-driven notch.

**Housekeeping**
- **Stale code comments** still say typos are "kept as drawn" after the copy
  pass fixed them: `CaseAutoApproach.astro:15` ("our approch"),
  `CaseAutoScreens.astro:15` ("Invidiual"), `caseAuto.ts:25`,
  `capAi.ts:86` ("can searched").
- **Regenerate `typography-m1/m2.png`** (Recruitment and NxtDealer) if either
  `typography.png` is ever re-exported — they are cropped at its one clean
  vertical gap.
- **Image weight.** `src/assets/images` is 116MB and `.git` 141MB (was 62MB
  in September). The PNGs with alpha could become lossless WebP sources at
  roughly half the size; history is permanent, so do it before it grows more.

---

## 8. Git and deployment

Remote: **github.com/revanth4033/nulyfttech** (private). Working branch:
**`home-redesign`**, clean, in sync with `origin/home-redesign`.

As of 17 Dec 2026:

| ref | commit |
| --- | --- |
| `home-redesign` / `origin/home-redesign` | `42f76d4` Careers: open-applications form |
| `origin/main` | `42f76d4` — the same commit |
| local `main` | `50a3c19` — **31 behind `origin/main`**; run `git switch main && git pull` before branching from it |
| `capability-pages`, `case-studies-and-palette-motion` | merged long ago (PRs #1–#4); safe to delete locally and on the remote |

PRs **#1–#6 are all merged** (#5 home redesign + About + Contact, #6 mobile
pass + challenge redesign + NxtDealer, both 27 Oct). **The seven commits after
#6 — `662d651` through `42f76d4` (sentence case, legal pages, the touch
scroll fix, the AI tech grid, copy rules, eyebrows, Careers form) — are on
`origin/main` without a PR.** They were pushed straight to `main` (by the user
or another session, not via review). The standing process is still: push a
branch, open a PR, the user merges. Claude Code's auto mode will not merge a
PR itself.

`references/` is **gitignored on purpose** — it holds a 34MB screen recording,
and git history is permanent. `.vercel/` is ignored too.

Build status (17 Dec): `npx astro check` 0 errors / 0 warnings / 0 hints
over 162 files; `npm run build` 14 pages in ~3s with a warm image cache.

---

## 9. Where `AGENTS.md` has drifted

`AGENTS.md` was last edited 29 Oct and is mostly current, but a few notes
contradict the code or each other. Trust the code; fix these when next
editing it:

- **"Capability pages"** still says nav, footer and routes are deliberately
  not wired to them — they are wired.
- **"In-page navigation"**'s target table (nav Work -> `/#work`, nav
  Process, footer AI & Automation …) describes the old home page's anchors;
  the nav's Work is `/studio` now and the footer links pages, not anchors.
- **"Labels are sentence case too"** directly below **"Eyebrows went back to
  capitals"** — the latter (29 Oct) wins for eyebrows.
- **"Case study — Automotive Marketplace"** says copy is "reproduced as
  drawn, typos included"; the copy rules pass fixed them, and the page is
  NxtDealer at `/work/nxtdealer`.
- **"Careers page"** still describes the "No Openings Right Now" empty state
  as current, next to the note that `CareersApply` replaced it.
- **"Studio page — mobile"** says the new hero has had no mobile pass;
  `CentredHero`'s mobile pass (under "About Us and Contact Us — mobile")
  covers it.
- The case-study desktop heights are quoted twice with different numbers
  (9,776 / 9,622 / 10,119 and, after the eyebrow change, 9,750 / 9,594 /
  10,063). Re-measure before relying on either.
- **"Stack" lists eight GSAP plugins as registered; only four are** —
  `gsap.ts` registers ScrollTrigger, ScrollSmoother, SplitText and
  CustomEase. Flip, DrawSVG, MotionPath and Observer must be imported and
  registered there before use, or they silently no-op.
