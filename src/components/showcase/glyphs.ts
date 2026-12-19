import type { Glyph } from "../../data/products";

/**
 * Small line glyphs for the Selected Work diagrams, drawn on a 24px grid and
 * stroked in `currentColor`. They are inlined as plain paths with no ids, so
 * the hidden copies of the other projects' panels cannot blank them (the
 * shared-gradient-id trap `<Icon>` has to work around with `uid`).
 */
export const glyphs: Record<Glyph, string> = {
  vehicle:
    '<path d="M4.5 15 6.4 9.9A2 2 0 0 1 8.3 8.6h7.4a2 2 0 0 1 1.9 1.3L19.5 15"/><rect x="3" y="15" width="18" height="4.5" rx="1.5"/><path d="M7 21v-1.5M17 21v-1.5"/>',
  device:
    '<rect x="5" y="8" width="14" height="11" rx="2"/><path d="M9 12.5h6M9 15.5h3.5M12 8V4.5M9.5 4.5h5"/>',
  data: '<path d="M5 20v-5M10 20V10M15 20v-7M20 20V5"/>',
  platform: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M3 8h18M9 21h6M12 17v4"/>',
  review: '<path d="M10 6h10M10 12h10M10 18h10"/><path d="m3.5 6 1.3 1.3L7.3 4.8M3.5 12l1.3 1.3 2.5-2.5M3.5 18l1.3 1.3 2.5-2.5"/>',
  location: '<path d="M12 21s-6-5.2-6-10a6 6 0 0 1 12 0c0 4.8-6 10-6 10Z"/><circle cx="12" cy="11" r="2.2"/>',
  ignition: '<path d="M12 3v8"/><path d="M7.4 6.6a7 7 0 1 0 9.2 0"/>',
  speed: '<path d="M4 17a8 8 0 1 1 16 0"/><path d="m12 17 4.2-5"/><circle cx="12" cy="17" r="1.2"/>',
  coordinates:
    '<circle cx="12" cy="12" r="7"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/><circle cx="12" cy="12" r="1.5"/>',
  events: '<path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 2h-15Z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>',
};

/** The four-point AI sparkle the showcase already uses, on a 10px grid. */
export const sparkle =
  '<path d="M6.25 3.75 4.58 3.13 6.25 2.5 6.87.83 7.5 2.5l1.67.63-1.67.62-.63 1.67-.62-1.67ZM2.92 7.08.83 6.25l2.09-.83.83-2.09.83 2.09 2.09.83-2.09.83-.83 2.09-.83-2.09Z" fill="currentColor"/>';
