# nuLyft website — handoff

You are picking up an in-progress build. This document is the narrative and
the current state. **`AGENTS.md` (symlinked as `CLAUDE.md`) is loaded into
your context automatically** and carries the stack, conventions, and a
per-section index of hard-won technical gotchas — do not duplicate it here,
read it and trust it (but see section 9: a few of its notes are stale).

Read this file once at the start of the session, then work from `AGENTS.md`.

_31 Dec 2026 (uncommitted): **new home hero** (`HomeHeroHub`), **flat, level
buttons site-wide** (`PillButton`, `CtaFooter`), then **a new home story —
first draft of eight sections, awaiting the user's per-section feedback**
(data `homeStory.ts`; the whole previous page kept at `/home-previous`,
which replaced `/hero-previous`). Also fixed: the footer ran 41px past the
viewport at 901-940 on every page. See `AGENTS.md`, "Home page (redesign)".
The rest of this file is as of 22 Dec, and its home table below now
describes `/home-previous`._

_Last brought current: 22 Dec 2026, against commit `67b16be` on
`home-redesign`, plus the **uncommitted** SkillWagon entry (section 4)._

**Where things stand right now:** the whole site is built — the
**redesigned home page**, Studio, About Us, Contact Us, Careers, the two legal
pages, all three case studies and the three capability pages — responsive
from 1440 down to 320. **New on 17–19 Dec: nuLyft Work at `/work`**
(section 4) — three client projects nuLyft designed and engineered (Cortex,
Fleet Management, NxtDealer), SkillWagon (nuLyft's own learning platform,
added 22 Dec and not yet committed) and one upcoming offering of its own (AI &
Workflow Automation, Coming Soon). It is **pushed on `home-redesign` but not
merged** — production (`nulyfttech.vercel.app`, built from `main`) does not
have it yet (section 8). `astro check` is clean and `npm run build`
produces 20 pages.

The live thread is Work. The four entries of `67b16be` are **approved as
they stand**: the user reviewed the 19 Dec Vercel Preview and considers
those pages, the selector, the routing and the responsive behaviour done. Do
not redesign or re-word any of it without an explicit instruction.
**SkillWagon (04) is awaiting the user's review** — built 22 Dec, in the
working tree only, not committed or pushed. Next steps
are the user's: a PR to `main`, and later attaching `work.nulyfttech.com`.

Things to raise unprompted:

- **nuLyft Work is not on production.** Merging `home-redesign` into `main`
  publishes it — and moves the NxtDealer case study from `/work/nxtdealer`
  to `/studio/nxtdealer` (Work takes the old address).
- **SkillWagon is in Work as nuLyft's own platform, not a client
  project** (added 22 Dec at the user's request, after a pause earlier the
  same day). It belongs to the nuLyft Origin ecosystem — the platform
  behind the "Learn" stage. **Its LMS case study says otherwise** ("Client:
  Skill Wagon", "Business Type: B2B", a "Build Your Teaching Business
  Online" screen); the Work entry follows the user, the case study is
  unchanged, and the conflict was reported to the user.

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
| `/studio/nxtdealer` | NxtDealer case study (510:5689) | moved here 17 Dec; `/work/automotive-marketplace` redirects here (`astro.config.mjs`) |
| `/work` | nuLyft Work — Selected Work | opens Cortex; published later as work.nulyfttech.com |
| `/work/cortex`, `/work/fleet-management`, `/work/nxtdealer`, `/work/skillwagon`, `/work/ai-workflow-automation` | one page per entry: three client projects, nuLyft's own SkillWagon, then the Coming Soon offering | all five panels are in every page; JS swaps them |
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
- **No decorative gradients, glows, blurred orbs or coloured shadows**, and
  no card around every item — set on nuLyft Work, where they read as a
  generic AI-generated site. Every visual element has a purpose.
- **Client work never names the client** — no names, logos, testimonials or
  invented results.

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
- **nuLyft Work v1 sold the three client platforms as nuLyft's own
  products** ("Product showcase", "Request a demo"). They are client work:
  "Discuss a similar project", no client identities.
- **One case-study template for every project.** Each Work project now tells
  its own story with its own blocks and visuals.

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

### Home — `/home-previous` (the page `/` showed until 31 Dec; `/` is now the new story, see AGENTS.md)
| # | section | component | motion |
|---|---|---|---|
| 1 | Hero | `HomeHeroHub.astro` (since 31 Dec) | static: the nuLyft mark between "Your challenges" and "What we build", connectors drawn from the layout. The previous three-slide `HomeHero.astro` is on `/home-previous` |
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
| NxtDealer (`/studio/nxtdealer`) | `caseAuto.ts` | Colorography only |

Since the last handoff: the **challenge section is redesigned on all three**
(`case/CaseChallenge.astro` + `case/ChallengeArt.astro` — small UI pictures
of each pain instead of AI-generated photos; the user chose layout B), the
hero eyebrows are just the product name, all copy sits above the screenshot
shadows, and the Automotive page was renamed NxtDealer. Every other section
is static.

### nuLyft Work — `/work` (Selected Work)
No Figma; built from written briefs, copy in `docs/product_content.md`
(**Content Master v2.2**, kept line for line with `src/data/products.ts`).
A selector on a rail beside one continuous story per entry; a compact
switch above the story below 1081. The entries:

- **01 Cortex** — AI recruitment platform for a staffing business: job
  description analysis and skill extraction, resume parsing, profile
  summaries, AI-assisted scoring, recruiter-defined custom AI Skills, the
  workflow from requirement to deployment.
- **02 Fleet Management** — fleet & telematics platform for a fleet and
  vehicle operations business: live location, GPS coordinates, ignition,
  speed, Teltonika device integration, event monitoring. Status **In
  validation**.
- **03 NxtDealer** — two-wheeler dealer platform: inventory, AI posts and
  reels from vehicle photos (templates, music, voice), a dealer marketplace
  with WhatsApp / phone contact, and AI-assisted inventory recommendations
  between dealers. The two AI stories are told separately.
- **04 SkillWagon** — *not* a client project: nuLyft's own learning
  platform, part of nuLyft Origin, serving its Learn stage. Facts row
  (Platform / Category / Relationship "Built internally by nuLyft" /
  Ecosystem "nuLyft Origin"), the Origin journey with Learn marked, the
  learner's path (course page → course player → quiz) and what sits behind
  each course (builder, publishing, enrolments, analytics), each on a real
  SkillWagon screen. "Talk to our team"; its closing row links the LMS case
  study. Uncommitted, awaiting review.
- **05 AI & Workflow Automation** — nuLyft's own upcoming offering (custom
  AI integration, AI agents, RPA automation). Coming Soon page, approved and
  unchanged since v1.

How it works, the rules and every trap: `AGENTS.md`, "nuLyft Work —
Selected Work".

**How it got here:**

1. **17–18 Dec, local — v1, `f9ddc63`.** Built as a *product showcase* of
   nuLyft's own products: "Request a demo", Fleet "Under testing" with no
   screens, a shared case-study shape. Five review tweaks were made then
   (some since superseded — `AGENTS.md` has the current rules). The NxtDealer
   **case study moved to `/studio/nxtdealer`** so Work could take
   `/work/nxtdealer`. The brief said Next.js and `localhost:3000`; the site
   is Astro, so Astro routes, with the dev server on `--port 3000`.
2. **19 Dec, Claude Code Web** (the user's laptop was away; session
   `session_01BY7tx9RuwuyaLx7V816Xnh`), three commits, each with its own
   Vercel Preview:
   - `63fc7c6` — **repositioned as client work**: the three platforms are
     projects nuLyft designed and engineered for client businesses, no
     client identities; rewritten stories (problem, what was built,
     capabilities, workflow, what it enables); project-specific blocks and
     components (`ShowcaseFeatures`, `Skills`, `System`, `Signals`, `Promo`,
     `Match`, `Journey`, `glyphs.ts`); "Discuss a similar project"; the rail
     pins by its foot on short windows; Content Master v2.0.
   - `15b420b` — **visual refinement**: decorative gradients, glows, the page
     backdrop and coloured shadows removed from the client projects;
     editorial layouts with no nested cards; **four genuine Fleet prototype
     screens** (captured read-only from fleet-tracking-gps.vercel.app,
     sample data) in `src/assets/images/fleet/`; v2.1.
   - `67b16be` — the page ends on the **home page's `CtaFooter`**, replacing
     Work's own "Have a business challenge worth solving?" card, and the
     "Selected Work" heading and introduction were **removed from the
     selector** (the note under it stays). Both by request; do not restore
     either.
3. **22 Dec, local** — `home-redesign` fast-forwarded to `67b16be`; build
   and routes verified; these docs rewritten from the code.
4. **22 Dec, local — SkillWagon added** as entry 04 (Coming Soon moved to
   05), with the new selector note "Client platforms and products developed
   within the nuLyft ecosystem.", new blocks `origin` and `path`, and
   `Shot.crop`. The approved panels were diffed against the `67b16be`
   build: Cortex, Fleet and NxtDealer byte-identical, Coming Soon changed
   only in its number. Not committed; a backup of the docs as they stood
   is in `local-backups/2026-12-22-before-skillwagon/`.

What the user has confirmed:
- **Cortex's screens** (`cap-design/aster-*`) are the project's Figma
  designs with dummy demonstration data — the "Wipro" company name and the
  candidate names are sample data. Keep them exactly as designed.
- Eyebrow labels stay off Work's sections; the category badge and status
  chip in each entry's intro are metadata and stay.
- The Coming Soon page is approved; change it only when asked.
- SkillWagon is nuLyft's own (built internally, nuLyft Origin, Learn
  stage), never client work; no invented features. Spelled "SkillWagon".
- Backups go in `local-backups/` at the repo root (git-excluded through
  `.git/info/exclude`).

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
- **Hosting is Vercel** (section 8): production `nulyfttech.vercel.app` from
  `main`, protected previews per push. Node `>=22.12.0` is pinned in
  `package.json`; a cold build regenerates every WebP (cache
  `node_modules/.astro`).
- **Questions asked and never answered:** the Careers frame's CTA copy
  (addresses employers; the page ships the default CTA), the Careers job grid
  sitting 40px short of the column when roles return (1200 in 1240), and the
  Contact form's "John Doe" placeholders on the company and message fields.
- **`/home-old`** — keep or delete (section 4).
- **nuLyft Work, before publishing:**
  - every feature claim in Content Master v2.2 is meant to be checked
    against the delivered platforms (the document says so itself);
  - the contact form ignores `?product=` — prefilling the message from it
    is a small change in `ContactForm.astro`, not made;
  - AI & Workflow Automation's content is the announcement only; when the
    offering is ready, its blocks are replaced and `availability` dropped;
  - SkillWagon: the user's review of the entry; the case study's "Client:
    Skill Wagon" / B2B wording against the internal positioning; and
    whether certificates, workshops or live sessions (in the designs, not
    claimed) should be added once confirmed.
- **work.nulyfttech.com at deployment:** add the domain in Vercel + DNS;
  on a preview with it attached, check `/` redirects to `/cortex` and the
  five slugs serve; decide whether other paths on that host (it serves
  `/about` etc. if asked) should redirect to the main domain.

**Known defects, not fixed**
- **Every main-site canonical points at `http://localhost:4321/…`** in the
  production build — `astro.config.mjs` sets no `site`. Found 17 Dec while
  building the showcase (whose canonicals are set explicitly); not fixed,
  being production config. `/images/og.jpg`, the default social image, does
  not exist either.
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
**`home-redesign`**.

As of 22 Dec 2026:

| ref | commit |
| --- | --- |
| `home-redesign` / `origin/home-redesign` | `67b16be` nuLyft Work: home page CTA and footer; drop the selector heading — after `15b420b`, `63fc7c6` (the 19 Dec web session) and `f9ddc63` (v1). This docs update is uncommitted unless a later commit says otherwise |
| `origin/main` | `42f76d4` — **5 commits behind `home-redesign`; no PR open** |
| local `main` | `50a3c19` — stale; run `git switch main && git pull` before branching from it |
| `capability-pages`, `case-studies-and-palette-motion` | merged long ago (PRs #1–#4); safe to delete locally and on the remote |

**Vercel is connected** (it was not visible from the repo: no `.vercel/`).
Production is **https://nulyfttech.vercel.app**, built from `main`; every
push gets a protected preview (Vercel login required). Each of `63fc7c6`,
`15b420b` and `67b16be` has a successful Preview; **`67b16be`'s (19 Dec,
17:18 UTC) is the one the user reviewed and approved**, and the local
branch now matches it (its built `/work` pages were diffed identical). The
older preview for `f9ddc63` is
`https://nulyfttech-pt84t471e-revanths-projects-e865f5e1.vercel.app/work`.
Find previews with `gh api repos/revanth4033/nulyfttech/deployments` and the
deployment's `statuses`. The Vercel CLI is not installed here.

**Work can happen in two places.** The 19 Dec session ran in Claude Code
Web against GitHub, so the local checkout fell three commits behind without
knowing it. Start every local session with `git fetch` and compare against
`origin/home-redesign` before trusting the files on disk.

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

Build status (22 Dec, `67b16be` plus the uncommitted SkillWagon entry):
`npx astro check` 0 errors / 0 warnings / 0 hints over 181 files;
`npm run build` 20 pages in ~4s with a warm image cache. There is no ESLint
in the repo.

---

## 9. Where `AGENTS.md` has drifted

Fixed on 18 Dec: the GSAP plugin list (only four are registered), the
capability pages "not wired" note, the in-page navigation table (now marked
as the old home page's), the NxtDealer route and its "as drawn" copy note,
the pages tree, and the dev-server notes. On 22 Dec the nuLyft Work section
was rewritten from the code at `67b16be` (the v1.0 "product showcase" text
is gone). Still contradicting the code or each other — trust the code:

- **"Labels are sentence case too"** directly below **"Eyebrows went back to
  capitals"** — the latter (29 Oct) wins for eyebrows.
- **"Careers page"** still describes the "No Openings Right Now" empty state
  as current, next to the note that `CareersApply` replaced it.
- **"Studio page — mobile"** says the new hero has had no mobile pass;
  `CentredHero`'s mobile pass (under "About Us and Contact Us — mobile")
  covers it.
- The case-study desktop heights are quoted twice with different numbers
  (9,776 / 9,622 / 10,119 and, after the eyebrow change, 9,750 / 9,594 /
  10,063). Re-measure before relying on either.
- Several older notes still name `/work/nxtdealer` or "Automotive
  Marketplace" for the NxtDealer case study inside their history; its page
  is `/studio/nxtdealer`.
