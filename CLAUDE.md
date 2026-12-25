# Small Tech LLC site

Static site for Small Tech LLC, Paolo Bonaccorsi's California practice across A&R and artist development, AI training, personal finance coaching, and creative direction. Four pages share one masthead, footer and stylesheet: `index.html` (home), `services.html` (the full menu of services), `toolbox.html` (the ideas and methods he lives and works by) and `artifacts.html` (About), plus `404.html`. Hosted on GitHub Pages. No build step: `index.html`, `services.html`, `toolbox.html`, `artifacts.html`, `404.html`, `styles.css`, `site.js`, `llms.txt`, `sitemap.xml`, `assets/`, favicons. The README's "Interactive layer" section lists what `site.js` does and the places a service lives.

## Design system

This site uses the shared Paolo Bonaccorsi design system, "st" flavor.

| Source | Path |
|---|---|
| Local copy (always read this first) | `design/tokens.css`, `design/components.css`, `design/components/ChannelStrip/README.md` |

The files in design/ are a trimmed copy of the design system containing only this site's flavor. Missing files, missing other-flavor rules and comment differences are intentional. Stop and ask only if a token value or a rule this site uses differs from the live system.

## Rules

Link `design/tokens.css` and `design/components.css` before `styles.css`, and set `data-flavor="st"` on `<body>`. `styles.css` keeps only page layout; it must not define colours or fonts of its own. Load Archivo from Google Fonts with the width axis: `family=Archivo:wdth,wght@62..125,100..900`.

Use only `st-` tokens through the shared roles (`--paper`, `--surface`, `--surface-2`, `--ink`, `--ink-soft`, `--ink-faint`, `--rule`, `--accent`, `--on-accent`). Do not add new colours, fonts, font sizes, spacing values or radii. Use the type classes `st-display` (once per page), `st-h2`, `st-h3`, `st-body`, `st-label`, `st-small`. Width is the voice: expanded headlines, condensed labels; components.css already sets the stretch.

The four practices use the ChannelStrip component (`design/components/ChannelStrip`), one channel each, colour classes `ch-ar`, `ch-ai`, `ch-fin`, `ch-cd`. Keep those colours fixed to those practices everywhere. Channel colours are marks only, never text.

Radius follows meaning: `radius-sm` for buttons and inputs, `radius-md` for channels and panels, `radius-knob` for knobs only. No box shadows.

Motion: the channel solo bar is the only animation on the page. Remove the scroll reveals, the progress bar and anything in `site.js` that only exists to animate.

Buttons use `btn btn-primary` and `btn btn-secondary`, sentence case, labels that name what happens, no arrows.

## Approved bends (Paolo, Dec 2026)

These depart from the rules above on purpose; keep them unless Paolo says otherwise. The sky field (`--st-sky` and its partners in `design/tokens.css`, roles `--sky`, `--on-sky`, `--sky-soft`, `--sky-rule`, `--sky-2`) is the one extra colour, used only for "Start a conversation" at the end of a page. Two extra sizes: `st-word` (the steps) and `st-statement` (the thesis). Besides the channel solo bar, one animation: each step of the three taps slides in as it answers a tap, off under reduced motion. The home page opens on a still photo of The Orb (no cut-out into the photo): his square shot (3072 px original, served at 1200 or 2000 px) runs edge to edge on phones and tablets with the headline under it; on PC screens (981px and wider) the words and the square photo share the content column, 5 to 7 like the sections below, so the page stays balanced at any width. Every screen draws the photo at about its own pixel size or smaller, so it stays sharp. No dragging, panning or parallax. Since Dec 20 the menu has no "How I work" ChannelStrip: the practices show only as the knob on each service's tag, so the taps' slide-in is the only animation; use the ChannelStrip again wherever the practices appear as a set. Since Dec 23 the menu uses line icons (Lucide, one sprite at the top of `services.html`): one per service and network line in `--ink-soft`, and an index of them at the top of the menu whose summary line changes on hover or focus. Keep them one colour and always beside their names. Since Dec 25 the toolbox uses the menu's rows and icons, one per tool in Paolo's order (no numbers), and draws the life tree with plain rules in `--ink-faint`. The toolbox is an easter egg: no link in the masthead until a visitor finds it, through the egg-shaped opening in the Orb photo (a faint toolbox, solid when touched) or its unnamed, thinly outlined icon beside "See the full menu" on the home page and at the end of the menu (the only icon allowed without its name); keep it out of `llms.txt` and `sitemap.xml` until Paolo features it. The menu opens with a summary of what the business is, and prints as one sheet (Letter and A4); in print each text style steps down one size (`design/tokens.css`).

## Retired patterns, do not reintroduce

Mono eyebrow labels with a dash, uppercase tracked kickers, 01 to 04 numbering, fade-up reveals, the scroll progress bar, the radial gradient wash, the blurred sticky header, Inter, JetBrains Mono.

## Voice

Plain, specific, a little dry; first person singular, sentence case. Keep existing copy unless asked. Never mention Paolo's other businesses on this site, with one exception: the Home-buying math service links to his real estate site, and that line must carry his name and CA DRE number.

## Workflow

Before committing, open `index.html`, `services.html` and `toolbox.html` locally and check light and dark at 390px and 1280px widths. Keep the masthead, nav and footer the same on every page. Keep keyboard focus visible and respect reduced motion. Do not push without Paolo's go-ahead.
