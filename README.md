# Small Tech LLC

The website for Small Tech LLC, a one-person practice for people starting a
project or making a purchase, across AI training, personal finance and
creative direction.

**Live:** https://somehippie.github.io/small-tech-llc/

## About

A three-page static site built on the "st" flavor of Paolo Bonaccorsi's design
system. The character comes from a mixing desk: a grey faceplate, colour-coded
channel knobs, engraved labels. One typeface, Archivo, does all the work, and
its width axis is the voice: expanded for headlines, condensed for labels and
buttons. Pine is the only accent.

Each practice keeps its own channel colour, shown as the knob on every
service's tag. The menu dropped its "How I work" ChannelStrip in December 2026,
so the three taps sliding in as they answer is the only motion on the site.

The home page says what Paolo does in the first phone screen, for people
skimming: the headline ("Starting a project? Making a purchase? Call me
first."), one line on how he works, the two buttons, and a ruled strip with
"First call free" and "No commissions from sellers". Under it, the situations people come with (buying a car, buying a
home, credit cards and bills, starting a big project, feeling overwhelmed, work
and AI), each opening its part of the menu; three steps named in words (Call,
Plan, Decide, set large); "Who you'll talk to", with the thesis set as a
statement; and "Start a conversation" on a field of the Orb's sky, where three
taps draft a first message. The deeper material has its own pages: the full
menu and About, and a toolbox to be found.

On phones (720px and under) the design system sets smaller, narrower headlines
(display 44px at 108% width, h2 27px at 104%) and the main buttons run the full
width. The two questions in the headline are a softer lead-in (`.lead-in`)
before "Call me first." These phone sizes were added to this copy of the design
system first; carry them back to the shared system.

The home page opens on a cover: The Orb in Mountain View, a perforated pavilion
shot by Paolo Bonaccorsi. On phones and tablets a tighter square shot of it (from his 3072 px
original, served at 1200 or 2000 px) runs edge to edge as a still band and the words start under it. On PC screens (981px and wider) the words and the same square photo share the
content column, 5 to 7 like the sections below, so the page stays balanced at any width; every
screen draws the photo at its own size or smaller. On wider screens the photo's credit sits under it on the right. Below the cover, sections
are set apart by space and their headings rather than rules. The masthead is one row, the wordmark and three links
(Menu, About, Contact), plus Toolbox once a visitor has found it. At 480px and under
four links don't fit beside the wordmark, so Contact then steps out: every page ends
with the contact section. The theme switch sits in the footer of every page.

The About page, `artifacts.html`, opens with where the practice comes from, then
links to plain-language guides hosted on claude.ai and to open-source tools. Artifacts are ruled entries rather than
boxed cards. Each states the date its facts were last checked, so when a guide
is revised, update that date here too. An entry tied to one of the practices
carries that practice's channel colour as a small knob; anything else gets a
plain label.

The toolbox, `toolbox.html`, holds the ideas and methods Paolo lives and works by,
in the order he gave them. Each tool is the menu's row again (icon, title, one line)
and opens to its parts, each a name and a sentence (`.tool-parts`). The life tree is
drawn as a tree with plain rules (`.tree`). Entries are short on purpose; he plans to
write more about each, maybe as case studies or small articles.

The toolbox is an easter egg for now, with three ways in: the egg-shaped opening in the
Orb on the home page (`.egg`, a faint toolbox that turns solid when touched), and its
icon with no name in a thin outline (`.toolbox-key`), beside "See the full menu" on the
home page and under the Network at the end of the menu. Finding it sets `toolbox` in
`localStorage`, which adds its link to the top bar in that browser, and the first visit
is greeted with "You found my toolbox." It stays out of `llms.txt` and `sitemap.xml`
until Paolo features it.

The services page, `services.html`, is the full menu, sorted by situation, with
an index of icons at the top, one per service. Each service is a `<details>` folded to
its title and one line (`.service-sum`); the full write-up opens under it, with
the practice's knob or a plain label first. On desktop a folded service reads
as a menu line: the title on the left, its one line on the right. All pages
share the masthead, footer, theme switch and stylesheets.

## Interactive layer

Everything below works on GitHub Pages with no server and sends nothing
anywhere. Without JavaScript the pages read as before: the console and the three
taps stay hidden and the plain email and Instagram links do the job.

| Feature | Where | How it works |
|---|---|---|
| Menu console | `services.html` | An index of icons sits at the top, one per service and one for the Network; picking one jumps to it and opens it. With a mouse or the keyboard on a wide screen, the line above the icons shows the one-line summary of the icon in hand (phones show a hint instead, and every icon has its name). Links can narrow the menu to one practice or group (`?solo=ai`, so older shared links still work); "Show everything" clears it. The address keeps the filter, so a narrowed menu can be shared. "Print this menu" (desktop only) prints one sheet, in the light theme: the summary, every title and its one line in two columns, the Network, contact details, and a code that opens the full menu online. The write-ups stay online. The Network section isn't part of the menu: it isn't counted and it hides while a filter is on. The menu had a search box until Dec 2026; with 16 services it went unused, so it was taken out. |
| Folded rows | `services.html`, `toolbox.html` | A link to a service (`#svc-home-buying`) or a tool (`toolbox.html#tool-life-tree`) opens it; a link to a situation with one service (`#buying-a-car`) opens that one. Printing the toolbox opens every tool and folds them again after. Without JavaScript the rows still fold and open. |
| Contact | every page | "Start a conversation" on the sky field, with email and Instagram as plain links. "Book a free call" and "Call or text" are in the markup, hidden: put the booking page's link and a `tel:` number in their `href` and remove `hidden`. On the menu and About pages, "Set up a free call" goes to the three taps on the home page. |
| Three taps | `index.html#contact` | What's going on, which one, and when become a first message the visitor reads, then sends by email, copies, or sends on Instagram (copied first). Each step slides in as it answers a tap; reduced motion turns that off. Links can start it part-way: `?about=<service id>` (the menu's "Ask about this"), `&when=week`, or `?q=` from a menu search that found nothing. Old `#brief` links land on it. |
| Ask about this | `services.html` | Each service links to the three taps with that service filled in, at "when" (`index.html?about=credit-cards#contact`). |
| Agent tools (WebMCP) | every page | Feature-detected tools an AI agent in the visitor's browser can call: `small_tech_contact`, `small_tech_services`, and on the home page `small_tech_draft_inquiry`, which fills the three taps but never sends. Inert in browsers without WebMCP. |
| Structured data | home and services | schema.org JSON-LD: the business, Paolo, and the service catalog. |
| `llms.txt` | root | A plain summary of the site for AI tools, linked from the footer. |
| `404.html` | root | GitHub Pages serves it for any missing path. |

When you add or rename a service, update six places: the entry in
`services.html` (a `<details class="service">` with its `id="svc-…"`,
`data-practice` and a one-line `.service-sum`, under the right situation), its
line in the JSON-LD catalog at the top of `services.html`, its entry in
`SMALL_TECH_SERVICES` at the top of the three taps in `site.js` (and in the
taps' `FOR_SERVICE` map if one of the taps fits it), its line in `llms.txt`,
its icon (a `<svg class="service-icon">` first in its summary, pointing at a
Lucide symbol in the sprite at the top of `services.html`; copy a new one from
lucide.dev, stroke settings come from `styles.css`), and its tile in the icon
index at the top of the menu (`.menu-index`), with the same icon and a short name,
in the menu's order. Each Network line carries an icon too (`network-icon`, inside
its `<dt>`). A new situation gets a row in the home page's "What I help with" only
if Paolo wants it there ("Learning a new skill" is in the menu only).

When you add a tool to the toolbox, update two places: the entry in
`toolbox.html` (a `<details class="service">` with its `id="tool-…"`, a `.service-sum`
line and its `.tool-parts`), and its icon in the sprite at the top of that page. The
printed menu's code points at this address; make a new one if the site moves.

Two settings depend on where the site lives. `404.html` has
`<base href="/small-tech-llc/">`; change it to `/` if the site moves to its own
domain. WebMCP in Chrome is in an origin trial: to switch it on for every
visitor, register the site's origin for the WebMCP trial in the Chrome Origin
Trials console and add the token to the head of each page as
`<meta http-equiv="origin-trial" content="TOKEN">`.

## Stack

No build step, no dependencies, no framework. Flat files served as-is.

| | |
|---|---|
| Fonts | Archivo with the width axis, via Google Fonts |
| Hosting | GitHub Pages, deployed from `main` at root |
| Theming | Design system tokens (`design/`), light and dark, following the system preference; a switch in the masthead overrides it, remembered in `localStorage` |

## Structure

```
index.html           home page: markup, copy and the brief
services.html        services page: markup, copy and the menu console
toolbox.html         the toolbox: ideas and methods, one folded row each
artifacts.html       About, and the published guides and tools
404.html             not-found page, served by GitHub Pages for missing paths
design/tokens.css    design system tokens and type classes
design/components.css  st flavor roles, buttons, ChannelStrip
design/components/ChannelStrip/  component notes and example
styles.css           page layout only, no colours or fonts
site.js              theme switch, screenshot viewer,
                     menu console, the brief, WebMCP tools
llms.txt             plain summary of the site for AI tools
sitemap.xml          home, menu and About, for search consoles
LICENSE              MIT, scoped to styles.css and site.js only
assets/pavilion.jpg  the phone shot as a fallback and search image (1200x1200, 370 KB)
assets/pavilion-1200.webp the cover on phones (1200x1200, 284 KB)
assets/pavilion-2000.webp the cover on tablets, big phones and HiDPI PCs (2000x2000, 547 KB)
assets/*-thumb.webp  artifact thumbnails; the .png beside each is the fallback
```

## Local development

Open `index.html` in a browser. That is the whole workflow.

To check it over HTTP instead of `file://`, which matters if you are testing
relative asset paths:

```bash
python -m http.server 8000
# then visit http://localhost:8000
```

## Deploying

Pages rebuilds automatically on every push to `main`. A deploy takes roughly
thirty seconds. The CDN caches for ten minutes, so hard-refresh when verifying a
change.

## Accessibility

Every text colour is checked against its background. All values meet WCAG AA at
minimum, and most reach AAA. Dark surfaces sit at or above the `#121212` floor
recommended for dark themes, which avoids the halation that pure black causes
under off-white text.

## Rights

Licensing is split by file.

| | |
|---|---|
| `styles.css`, `site.js` | **MIT License.** See [LICENSE](LICENSE). Reuse freely. |
| `index.html`, `services.html`, `toolbox.html`, `artifacts.html`, `404.html`, `llms.txt` | All rights reserved, Paolo Bonaccorsi. |
| `assets/pavilion.jpg`, `assets/pavilion-1200.webp`, `assets/pavilion-2000.webp` | All rights reserved, Paolo Bonaccorsi. |
| The menu and toolbox icons (the sprites at the top of `services.html` and `toolbox.html`) | ISC License, Lucide Icons and Contributors. Notice in [LICENSE](LICENSE). |

`index.html` and `services.html` stay reserved even though they link to the two
MIT files. They are markup interleaved with copy, and the two are not cleanly
separable, so they do not carry the MIT label.

This repository is public so the site can be served by GitHub Pages. That is not
an invitation to reuse the copy or the photography.
