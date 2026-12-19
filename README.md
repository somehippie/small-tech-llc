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

The practices sit in a ChannelStrip, laid out like channels on a desk, one
soloed at a time, under "How I work" on the menu page. Each practice keeps its
own channel colour. The solo bar sliding in when you pick a channel is the only
motion on the site.

The home page says what Paolo does in the first phone screen, for people
skimming: the headline ("Starting a project? Making a purchase? Call me
first."), one line on how he works, the two buttons, and a ruled strip with
"First call free" and "No commissions from sellers". Under it, the situations people come with (buying a car, buying a
home, credit cards and bills, starting a big project, feeling overwhelmed, work
and AI), each opening its part of the menu; three steps named in words (Call,
Plan, Decide); a short "Who you'll talk to"; and how to start a conversation.
The brief stays folded under its heading until someone opens it or arrives to
fill it in. The deeper material has its own pages: the full menu, and About.

On phones (720px and under) the design system sets smaller, narrower headlines
(display 44px at 108% width, h2 27px at 104%) and the main buttons run the full
width. The two questions in the headline are a softer lead-in (`.lead-in`)
before "Call me first." These phone sizes were added to this copy of the design
system first; carry them back to the shared system.

The hero photograph is The Orb, a perforated pavilion, shot by Paolo
Bonaccorsi: on phones a 5:2 band edge to edge above the headline, on wider
screens a 4:5 panel beside it with its credit as a caption. Below the hero,
every section shares one grid: the heading in a narrower left column, the
content in the right. The masthead is one row, the wordmark and the three links
(Menu, About, Contact); on the narrowest phones the links wrap under the
wordmark. The theme switch sits in the footer of every page.

The About page, `artifacts.html`, opens with where the practice comes from, then
links to plain-language guides hosted on claude.ai and to open-source tools. Artifacts are ruled entries rather than
boxed cards. Each states the date its facts were last checked, so when a guide
is revised, update that date here too. An entry tied to one of the practices
carries that practice's channel colour as a small knob; anything else gets a
plain label.

The services page, `services.html`, is the full menu, sorted by situation, with
an index of the situations at the top. Each service is a `<details>` folded to
its title and one line (`.service-sum`); the full write-up opens under it, with
the practice's knob or a plain label first. On desktop a folded service reads
as a menu line: the title on the left, its one line on the right. All pages
share the masthead, footer, theme switch and stylesheets.

## Interactive layer

Everything below works on GitHub Pages with no server, sends nothing anywhere,
and adds no motion. Without JavaScript the pages read as before: the console and
the brief stay hidden and the plain email button does the job.

| Feature | Where | How it works |
|---|---|---|
| Menu console | `services.html` | Search the menu; words match from their start, and a search opens the services it finds (clearing it folds them again). Links can narrow it to one practice or group (`?solo=ai`, from the "How I work" links and the ChannelStrip); "Show everything" clears both. The address keeps the filter (`?solo=ai&q=files`), so a filtered menu can be shared. `/` jumps to the search box. "Print this menu" (desktop only) prints what is showing, every write-up open, in the light theme. The Network section isn't part of the menu: it isn't counted and it hides while a filter is on. |
| Folded services | `services.html` | A link to a service (`#svc-home-buying`) opens it; a link to a situation with one service (`#buying-a-car`) opens that one. Without JavaScript the services still fold and open. |
| Contact | every page | Email and Instagram now. "Book a free call" and "Call or text" are in the markup, hidden: put the booking page's link and a `tel:` number in their `href` and remove `hidden`. Once booking shows, it is the main button and email steps back. |
| Ask about this | `services.html` | Each service links to the brief with that service already picked and the brief open (`index.html?about=credit-cards#contact`). |
| The brief | `index.html#brief` | Folded under "Or fill in a short brief" until opened; a link with `#brief` or any pre-fill opens it. A few choices and two short answers become an email the visitor reads, then sends from their own app, or copies. Links can pre-fill it: `?about=`, `?practice=`, `?when=`, `?q=`. |
| On-device subject line | the brief | Shows only where Chrome's built-in Summarizer is already on the computer. It never starts the model download, and the text never leaves the browser. |
| Agent tools (WebMCP) | every page | Feature-detected tools an AI agent in the visitor's browser can call: `small_tech_contact`, `small_tech_services`, and on the home page `small_tech_draft_inquiry`, which fills the brief but never sends. Inert in browsers without WebMCP. |
| Structured data | home and services | schema.org JSON-LD: the business, Paolo, and the service catalog. |
| `llms.txt` | root | A plain summary of the site for AI tools, linked from the footer. |
| `404.html` | root | GitHub Pages serves it for any missing path. |

When you add or rename a service, update four places: the entry in
`services.html` (a `<details class="service">` with its `id="svc-…"`,
`data-practice` and a one-line `.service-sum`, under the right situation), its
line in the JSON-LD catalog at the top of `services.html`, the option in the
brief's list in `index.html`, and its line in `llms.txt`. A new situation also
needs a row in the home page's "What I help with" and a link in the menu's
index.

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
404.html             not-found page, served by GitHub Pages for missing paths
design/tokens.css    design system tokens and type classes
design/components.css  st flavor roles, buttons, ChannelStrip
design/components/ChannelStrip/  component notes and example
styles.css           page layout only, no colours or fonts
site.js              ChannelStrip solo, theme switch, screenshot viewer,
                     menu console, the brief, WebMCP tools
llms.txt             plain summary of the site for AI tools
sitemap.xml          the two pages, for search consoles
LICENSE              MIT, scoped to styles.css and site.js only
assets/pavilion.jpg  hero photograph (1200x1200, 249 KB)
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
| `index.html`, `services.html`, `404.html`, `llms.txt` | All rights reserved, Paolo Bonaccorsi. |
| `assets/pavilion.jpg` | All rights reserved, Paolo Bonaccorsi. |

`index.html` and `services.html` stay reserved even though they link to the two
MIT files. They are markup interleaved with copy, and the two are not cleanly
separable, so they do not carry the MIT label.

This repository is public so the site can be served by GitHub Pages. That is not
an invitation to reuse the copy or the photography.
