/**
 * nuLyft Work — Selected Work (`components/showcase/*`).
 *
 * - Switches the open project in place: the story, the selector's active
 *   state, the URL (pushState), the title, description and canonical, and
 *   whether the shared closing shows (`data-kind`). Back and forward restore
 *   the project the URL names. A modified click (new
 *   tab, etc.) is left to the browser — every selector link is a real route.
 * - Takes the reader back to the top of the story on a switch.
 * - Keeps the desktop rail in view by a ScrollTrigger pin; sticky does not
 *   engage under ScrollSmoother (the legal pages' rail does the same).
 * - Small entrances: each block fades up as it is reached, a new story's
 *   first blocks on a switch, and each workflow rail fills node by node.
 *   None of it runs under reduced motion; the content is simply shown.
 * - On work.nulyfttech.com the routes drop their `/work` prefix, and links to
 *   the rest of the site (nav, footer, the enquiry form) go to the main domain,
 *   which is where those pages live.
 */
import { gsap, ScrollTrigger, ScrollSmoother, prefersReducedMotion, revealAll } from "./gsap";
import { NAV_H } from "./cap-pin";

const root = document.querySelector<HTMLElement>("[data-showcase]");

if (root) {
  const reduced = prefersReducedMotion();
  const defaultSlug = root.dataset.default!;
  const onWorkHost = location.hostname === root.dataset.workHost;
  const mainOrigin = root.dataset.mainOrigin!;

  const panels = new Map(
    [...root.querySelectorAll<HTMLElement>("[data-product-panel]")].map((el) => [el.dataset.productPanel!, el]),
  );
  const content = root.querySelector<HTMLElement>("[data-sc-content]")!;
  const rail = root.querySelector<HTMLElement>("[data-sc-rail]")!;
  const switcher = root.querySelector<HTMLElement>("[data-sc-switch]")!;
  let current = root.dataset.active!;

  /* --- routes ------------------------------------------------------------ */

  const pathFor = (slug: string) => (onWorkHost ? `/${slug}` : `/work/${slug}`);

  /** The product a path names; the bare root opens the first product. */
  const slugFrom = (pathname: string): string | null => {
    const seg = pathname.replace(/\/+$/, "").replace(/^\/work(?=\/|$)/, "").replace(/^\//, "");
    if (seg === "") return defaultSlug;
    return panels.has(seg) ? seg : null;
  };

  /* On the subdomain, the showcase's own links drop `/work`, and everything
     else root-relative belongs to the main site. Hash links stay put. */
  if (onWorkHost) {
    document.querySelectorAll<HTMLAnchorElement>('a[href^="/"]:not([href^="//"])').forEach((a) => {
      const slug = a.dataset.scLink;
      a.setAttribute("href", slug ? pathFor(slug) : mainOrigin + a.getAttribute("href"));
    });
  }

  /* --- head metadata ----------------------------------------------------- */

  const setMeta = (selector: string, attr: string, value: string) =>
    document.head.querySelector(selector)?.setAttribute(attr, value);

  const applyMeta = (panel: HTMLElement) => {
    const { title = "", description = "", canonical = "" } = panel.dataset;
    document.title = title;
    setMeta('meta[name="description"]', "content", description);
    setMeta('meta[property="og:title"]', "content", title);
    setMeta('meta[property="og:description"]', "content", description);
    setMeta('link[rel="canonical"]', "href", canonical);
  };

  /* --- entrances --------------------------------------------------------- */

  const inView = (el: Element) => {
    const r = el.getBoundingClientRect();
    return r.top < window.innerHeight && r.bottom > 0;
  };

  /** Run a workflow rail the first time it is seen. */
  const armFlows = (panel: HTMLElement) => {
    panel.querySelectorAll<HTMLElement>("[data-sc-flow]:not(.is-run):not([data-armed])").forEach((flow) => {
      flow.dataset.armed = "";
      ScrollTrigger.create({
        trigger: flow,
        start: "top 85%",
        once: true,
        onEnter: () => flow.classList.add("is-run"),
      });
    });
  };

  /**
   * Blocks already on screen come in together; the rest wait for the
   * scroll. Each block is armed once — a story you come back to stays as
   * you left it.
   */
  const armBlocks = (panel: HTMLElement, entering: boolean) => {
    const blocks = [...panel.querySelectorAll<HTMLElement>("[data-sc-block]:not([data-armed])")];
    const now = blocks.filter(inView);
    const later = blocks.filter((b) => !now.includes(b));
    blocks.forEach((b) => (b.dataset.armed = ""));

    gsap.set(blocks, { visibility: "visible" });
    if (now.length) {
      gsap.from(now, {
        y: entering ? 16 : 32,
        opacity: 0,
        duration: entering ? 0.6 : 0.9,
        ease: "expo",
        stagger: 0.08,
        clearProps: "transform,opacity",
      });
    }
    later.forEach((b) =>
      gsap.from(b, {
        y: 32,
        opacity: 0,
        duration: 0.9,
        ease: "expo",
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: b, start: "top 88%", once: true },
      }),
    );
  };

  /** A story already seen fades back in as a whole on a switch. */
  const fadeIn = (panel: HTMLElement) =>
    gsap.fromTo(panel, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.5, ease: "smooth", clearProps: "transform,opacity" });

  /* --- the desktop rail -------------------------------------------------- */

  if (!reduced) {
    gsap.matchMedia().add("(min-width: 1081px)", () => {
      ScrollTrigger.create({
        trigger: rail,
        pin: true,
        pinSpacing: false,
        // Under the nav when the rail fits the window; on a short laptop
        // window (1366x768, 1280x720) it does not, so it pins by its foot
        // instead and the last project and the note stay on screen.
        start: () =>
          rail.offsetHeight + NAV_H + 48 <= window.innerHeight
            ? `top ${NAV_H + 24}px`
            : "bottom bottom-=24",
        // The rail and the story start at the top of the same grid row, so
        // the rail runs out of story after exactly the difference in height.
        end: () => `+=${Math.max(0, content.offsetHeight - rail.offsetHeight)}`,
        invalidateOnRefresh: true,
      });
    });
  }

  /* A story's height settles after fonts and lazy images land, and changes
     on every switch: re-measure the pin whenever it does. */
  let pending = 0;
  new ResizeObserver(() => {
    clearTimeout(pending);
    pending = window.setTimeout(() => ScrollTrigger.refresh(), 150);
  }).observe(content);

  /* --- switching --------------------------------------------------------- */

  const scrollY = () => ScrollSmoother.get()?.scrollTop() ?? window.scrollY;

  /** Back to the top of the story — or of the switch, where it sits above. */
  const toTop = () => {
    const wide = window.matchMedia("(min-width: 1081px)").matches;
    const anchor = wide ? content : switcher;
    const offset = wide ? NAV_H + 24 : 96;
    const y = Math.max(0, anchor.getBoundingClientRect().top + scrollY() - offset);
    if (scrollY() <= y) return; // already above it: nothing to undo
    const smoother = ScrollSmoother.get();
    if (smoother) smoother.scrollTo(y, false);
    else window.scrollTo(0, y);
  };

  const select = (slug: string, { push, focus }: { push: boolean; focus: boolean }) => {
    const next = panels.get(slug);
    if (!next) return;

    if (slug === current) {
      toTop();
      return;
    }

    panels.get(current)!.hidden = true;
    next.hidden = false;
    current = slug;
    root.dataset.active = slug;
    // Client project or upcoming offering: the shared closing follows it.
    root.dataset.kind = next.dataset.kind;

    root.querySelectorAll<HTMLAnchorElement>(".sc__item, .sc__chip").forEach((a) => {
      const on = a.dataset.scLink === slug;
      a.classList.toggle("is-active", on);
      if (on) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });

    applyMeta(next);
    if (push) history.pushState({ showcase: slug }, "", pathFor(slug));

    ScrollTrigger.refresh();
    toTop();

    if (reduced) revealAll(next);
    else {
      const fresh = next.querySelector("[data-sc-block]:not([data-armed])");
      if (fresh) armBlocks(next, true);
      else fadeIn(next);
      armFlows(next);
    }

    if (focus) next.querySelector<HTMLElement>(`#${slug}-name`)?.focus({ preventScroll: true });
  };

  document.addEventListener("click", (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const link = (e.target as Element | null)?.closest?.<HTMLAnchorElement>("a[data-sc-link]");
    if (!link || link.target === "_blank") return;
    e.preventDefault();
    select(link.dataset.scLink!, { push: true, focus: true });
  });

  window.addEventListener("popstate", () => {
    select(slugFrom(location.pathname) ?? defaultSlug, { push: false, focus: false });
  });

  /* --- boot -------------------------------------------------------------- */

  // Remember which product this entry shows, so a later back lands on it.
  history.replaceState({ ...(history.state ?? {}), showcase: current }, "");

  // The served page can differ from the URL — work.nulyfttech.com/ is the
  // /work page — so trust the URL when it names a product.
  const fromUrl = slugFrom(location.pathname);
  if (fromUrl && fromUrl !== current) select(fromUrl, { push: false, focus: false });

  if (reduced) revealAll(root);
  else {
    armBlocks(panels.get(current)!, false);
    armFlows(panels.get(current)!);
  }
}
