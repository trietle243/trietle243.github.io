# Visual Design Specification: Monochrome Field Notes

**Status:** authoritative. Supersedes the earlier teal/editorial spec and any `DESIGN.md` in the repo.
**Site name / wordmark:** `Triet/Phil notes`.
**Original identity.** Borrow principles from Swiss/industrial design (restraint, precision, photography). Do not copy any third-party typeface, trade dress or source. Third-party logos are allowed only as small monochrome link icons for the owner's own profiles (GitHub, LinkedIn, Outlook for email), with the text label always visible. Vik's site is a functional reference only.

## 1. Principles

1. **Monochrome.** Neutral grays only (no warm or cool tint). Hierarchy comes from size, weight, spacing and hairlines.
2. **One red mark.** A single accent: the autofocus (AF) point, a small red outlined square. It means "look here". It is the only red on the site.
3. **Photography-led.** The hero is the owner's black-and-white photograph, framed like a viewfinder.
4. **Evidence over decoration.** Real screenshots, real diagrams, real photos. No filler, no stock art.
5. **Quiet and precise.** Flat surfaces, 1px lines, no shadows, no gimmick animation.

## 2. Single source of truth

This file wins any conflict. `DESIGN.md` (a third-party "Monochrome Pixel Terminal" system) must not exist in the repo and must never be consulted.

## 3. Tokens

```css
:root {                      /* light (default without JS and without OS dark preference) */
  --bg: #F4F4F3;  --surface: #FFFFFF;  --ink: #111111;
  --muted: #6A6A68;  --line: #D6D6D3;  --af: #E3241B;
  --code-bg: #121212;  --code-ink: #EDEDEB;
}
:root[data-theme="dark"] {   /* also applied by @media (prefers-color-scheme: dark) unless data-theme="light" */
  --bg: #0E0E0F;  --surface: #171718;  --ink: #EDEDEB;
  --muted: #8C8C89;  --line: #2A2A2C;  --af: #FF4338;
  --code-bg: #0A0A0B;  --code-ink: #EDEDEB;
}
```

Contrast (my approximations, **re-measure with a contrast tool before release**): ink and muted text should be at least 4.5:1 on `--bg` in both themes; `--af` is non-text and needs at least 3:1 against `--bg` and `--surface`.

## 4. Typography

- **Typeface:** F5.6 (Regular, self-hosted WOFF2) for all text, sans and mono roles alike. F5.6 is by Sora Sagano and licensed under the SIL OFL 1.1; keep its license file with the font. No external font requests. `font-display: swap`; preload the F5.6 file.
- **Fallback:** F5.6 has no apostrophes, quotes, commas, or most punctuation. Those characters fall back to Inter Tight (variable, self-hosted), so mixed lines are expected and accepted.
- Weights: 400 and 500 only.
- H1: `clamp(2.75rem, 7vw, 4.75rem)`, line-height 1.02, letter-spacing -0.035em.
- H2: `clamp(1.5rem, 3vw, 2.125rem)`, line-height 1.15, letter-spacing -0.02em.
- Body 1rem/1.65. Prose 1.0625rem/1.75, measure 68 to 72ch, left-aligned.
- Labels, dates, tags: mono 11 to 12px, uppercase, tracking 0.06em, colour `--muted`. Never below 11px. Exception: eyebrows, breadcrumbs and section links name pages or sections, so they keep the same mono style but stay lowercase.

## 5. Layout

- Container `max-width: 1120px`, `padding-inline: clamp(20px, 4vw, 48px)`.
- 4px base scale. Section gap 72 to 112px desktop, 52 to 72px mobile.
- Sections open with a 1px `--line` rule and a mono label `NN / LABEL`.
- **Film strip (home page):** from the introduction down to the footer, the home page sits inside a vertical film strip. Two sprocket bands in `--line` (22px desktop, 10px under 768px) run down the left and right sides, with rounded holes cut through to the page background (CSS mask, no image file). The hero and each section are frames; each section's top rule is the frame divider and spans from band to band. The site footer follows directly below the strip. Purely decorative: `pointer-events: none`, no motion.
- Radius: 2px on buttons, chips and frames. No shadows anywhere.
- No dashed rails, no ASCII dividers, no section-title square markers.

## 6. The AF point

**Shape:** square outline, 1.5px `--af` border, transparent fill. Sizes: 9px in UI, 28px in the hero photo.

**Allowed uses (exhaustive):**
1. Active nav item (persistent) and hovered or keyboard-focused nav item.
2. Hovered or keyboard-focused rows in lists (my space list, project list).
3. The hero photo: one AF square, hidden until the pointer is over the photo, then following it (tap to place it on touch screens). See section 7, Hover to focus.
4. Later: marks the key node in a project diagram (one per diagram).

**Forbidden:** inside body text, on buttons, as bullets, as a decorative pattern, more than one in the hero photo, any second red usage.

**Motion:** appears with a stepped transition (`steps(2)`, 120ms), no easing. `prefers-reduced-motion: reduce` removes the transition.

**Accessibility:** decorative (`aria-hidden="true"`). State is never conveyed by it alone: the active nav link also carries `aria-current="page"`, and focus uses the focus ring below.

## 7. Hero

- Two columns from 768px: text left, photo right. Under 768px: text first, photo below.
- Content: eyebrow `01 / introduction`, H1 `Hey, I'm Triet.`, typing tagline cycling `Data Analyst`, `Wanna Engineer`, `Music Lover`, `Art Enjoyer`, `Father of 2 cats` (the meta description stays `Data, code, and everything in between.`), static line `You can call me Phil as well.`, then two buttons (`Explore projects` filled, `Read my space` outlined) and the verified contact links.
- **No ASCII.** One typing effect is allowed: the hero tagline, using `TypingTagline`. It types a phrase, pauses, deletes and types the next, with a blinking caret. Screen readers get all phrases once as plain text and never the animation; with `prefers-reduced-motion` or without JS it shows the phrases as one static line; the line keeps a fixed height so nothing below shifts. No other typewriter or cycling text. One nickname tooltip is allowed: the word "Phil" in the intro line, using `NicknameTip`. It opens on hover (mouse), keyboard focus, or tap; closes on Escape, second tap, or focus leaving; and without JS shows its text inline.
- Photo: aspect ratio **4:5** by default, or **4:3** for a wide shot a portrait crop would cut (set `aspect` in `src/data/hero.ts`; the current T-pose photo uses 4:3), `object-fit: cover`, metadata (EXIF/GPS) stripped before committing, already converted to grayscale by the owner (never via CSS filter). Optional mono caption underneath (EXIF-style, only if the owner supplies it).
- Viewfinder frame: four 1px corner marks in `--muted` drawn outside the image with CSS, plus the AF square from section 6.
- **Hover to focus:** the AF square follows the mouse over the photo. Resting about 0.4s runs a focus sequence of about 0.6s: the photo softens, overshoots and settles (lens hunt) with a slight focus-breathing zoom while the square shrinks onto the spot; then focus locks with a shallow depth of field (sharp around the square, gently blurred elsewhere), the square blinks twice and the focus sound plays if sound is on. Moving releases the lock; leaving the photo hides the square and restores a fully sharp photo. Touch: tap to focus, tap elsewhere to clear. Reduced motion: no hunt, zoom or blink. Without JS: a plain sharp photo. The blur is a focus effect, not a colour filter, so the grayscale rule still holds.
- **No photo yet:** render the same frame with a flat `--line` fill, no text, no fake content, and no AF point.

## 8. Components

- **Header:** wordmark `Triet/Phil` in `--ink`, followed by ` notes` in `--muted`. Nav: home, projects, my space, github (external). Theme toggle on the right.
- **my space sections:** `/my-space/` lists every post and links to five sections: reflect, cinema, books, music, photography (`/my-space/<section>/`). Each post belongs to exactly one section (`section` in its frontmatter) and lives at `/my-space/<section>/<post>/`. A section with no posts shows an honest empty state.
- **Naming:** page and section names are lowercase everywhere they appear as navigation or headings: home, introduction, about me, experience, projects, my space, contact, github. Proper nouns (Triet, Phil) keep their capitals.
- **Theme toggle:** a real `<button>` showing `light / dark` in mono, the current theme emphasised. Default follows the OS. The choice is stored in `localStorage` (wrapped in try/catch). A tiny inline script in `<head>` sets `data-theme` before paint to avoid a flash. Without JS the site follows the OS through CSS.
- **Focus sound (desktop only):** a short synthesized two-tone "bip-bip" (Web Audio, no audio file) plays when the mouse enters a nav item, link, or post row. Only on devices matching `(hover: hover) and (pointer: fine)`; never on touch, never on keyboard focus. Throttled to one play per 150ms. Silent until the visitor's first click or key press (browser autoplay rules). A `sound on / off` button sits next to the theme toggle, on by default, stored in `localStorage`; the button is hidden on touch devices and without JS.
- **Shutter sound (desktop only):** a mouse click on a link or button plays a synthesized shutter "ka-chik" (two short filtered noise bursts, no audio file), under the same toggle and device rules as the focus sound. For a same-tab link to another page, navigation waits about 120ms so the shutter finishes; modified clicks (Ctrl/Cmd/Shift/Alt), new-tab links, `mailto:` and same-page anchors are never delayed. Keyboard activation plays no sound.
- **Buttons:** 1px `--ink` border, 2px radius, 13 to 14px. Primary = filled `--ink` with `--bg` text. No shadow, no press offset.
- **Focus:** 2px solid `--ink` outline, 3px offset, in both themes.
- **ProjectCard / ArticleRow:** hairline-separated rows. Article row = mono date, title, mono tag, AF on hover/focus. Project row (`ProjectList`) = mono category and status, linked title, summary, mono technologies, AF on hover/focus. No thumbnails required.
- **Projects pages:** `/projects/` lists every published project with category filter links (all, data, tools, learning) at `/projects/category/<category>/`; each project has its own page at `/projects/<id>/`, using the article layout with a `projects / <category>` breadcrumb, technologies as tags, and `source code ↗` / `live demo ↗` links only when the project has them. The nav and the `Explore projects` button go to `/projects/`; the home projects section is a preview that links each row to its page plus `all projects →`. Empty states stay honest.
- **Tag:** plain mono text or a 1px outlined chip. Not colour-coded.
- **Experience timeline:** 1px vertical line, 9px outlined square markers in `--muted` (never red). Role, organisation, dates aligned. Data comes only from `src/data/experience.ts`.
- **Contact links:** outlined buttons (GitHub, LinkedIn, Email). Email is a real `mailto:` link; copy is an optional progressive enhancement.
- **Code blocks:** dark surface (`--code-bg`) in both themes, horizontally scrollable, mono.

## 9. Screenshots and diagrams

- **Screenshots keep their real colours** inside a neutral frame: `--surface` background, 1px `--line` border, 10px padding, mono caption `Fig. N: text`. Alt text is required.
- Diagrams are monochrome: encode meaning with stroke weight, dash style and labels, never with colour alone. Red appears only as the single AF mark on the key node.
- Only personal work or synthetic data. Never corporate screenshots, schemas, hosts or internal diagrams.
- Live demos: link out, or embed an iframe for static synthetic demos. No autoplay video.
- Project pages favour **idea, how it works, screens, demo**, then a link to the GitHub repo. Avoid long code listings.

## 10. Motion and accessibility

- No parallax, no scroll-triggered animation, no custom cursor. The only sound is the desktop focus sound in section 8, which the visitor can turn off.
- Honour `prefers-reduced-motion`.
- Semantic landmarks, skip link, one H1 per page, visible focus, keyboard-operable everything.
- No horizontal body overflow at 360px.

## 11. Explicit bans (anti-clone list)

Pixel fonts (Pixelify Sans, Silkscreen) and IBM Plex Mono; stepped/notched pixel borders; hard offset shadows; ASCII art or ASCII dividers; glitch text; typewriter text other than the section 7 hero tagline; blinking caret in the wordmark; custom pixel cursors; UI sounds other than the section 8 focus sound; dashed gutter rails; filled-square section markers; any 3D or three.js scene.

## 12. Design QA checklist

- [ ] Only neutral grays plus the AF red; no other hue in the chrome.
- [ ] Red appears only where section 6 allows.
- [ ] Both themes reviewed at 360, 768 and 1280px; contrast re-measured.
- [ ] Fonts load locally (F5.6, with Inter Tight fallback); no third-party font request.
- [ ] None of the section 11 items present (grep and visual check).
- [ ] No-JS: site readable, OS theme respected, all links work.
- [ ] Reduced motion honoured.

## 13. Deferred (later tickets, not P0-B1R)

`Figure` component and project-page restructure (idea, how it works, screens, demo, repo), diagram AF node, photo gallery, OG image.
