# TaskMaster

A project management dashboard for a Revolut product design internship task. Two parts are being worked on: a clickable prototype and a slide deck that explains it.

## Where things are

| Path | What it is |
|---|---|
| `prototype/` | The current prototype |
| `deck/` | The current slide deck |
| `process-doc.md` | Every design decision with its reason (D-01 onwards) |
| `index.html`, `js/` | The older prototype, which is what the live Vercel site shows |
| `relay-*.dc.html`, `slides.md`, `deck-content.md` | Older drafts, kept for reference |

Both were exported on 15 December 2026. They do not sync with the versions in Claude.

## Prototype

Open `prototype/index.html` in a browser. There is nothing to install.

- `index.html` holds the styles (in `<head>`) and the markup (inside `<script id="dc-template">`).
- `js/app.js` holds all data and behaviour in one `Component` class.
- `js/runtime.js` is the small script that renders the template. It rarely needs changing.

How the template works:
- `{{ name }}` prints a value returned by `renderVals()` in `app.js`. It only looks up names, including dotted ones like `{{ task.title }}`. Work out anything else in `app.js` first.
- `<sc-for list="{{ items }}" as="item">` repeats its contents. `<sc-if value="{{ flag }}">` shows or hides them.
- Do not put `sc-for` inside a `<table>`. Use divs with table roles.
- `this.setState({...})` updates the screen.

To see the project mid-way, go through setup, share it with the team, then choose "..." and "Prototype: skip ahead to week 9".

## Deck

Each slide is one file in `deck/slides/`. `deck/deck.json` sets the order and `deck/deck.css` holds the shared styles. After any change, run:

    node deck/build.mjs

Then open `deck/index.html`. Do not edit that file by hand, because the script replaces it.

- Slides are 1920 x 1080 with 128px margins. Nothing except the page number goes below y = 920.
- No text under 24px.
- Speaker notes are in an `<aside>` at the end of a slide and stay hidden.
- To make a PDF, print `deck/index.html` from Chrome with background graphics on.

## Design rules

- Colour always means a team: Design `#C792F5`, Tech `#8BA8F0`, Sponsorship `#FF7A4D`, Logistics `#22D9A3`, Social `#E8FF63`, Co-presidents `#B9B1A2`.
- Dark brown `#4A4036` with lime text marks something that needs a look. A lime button is the main next step.
- Fraunces for headings, Inter for text, IBM Plex Mono for dates and labels.
- No helper text in the prototype. If a screen needs explaining, simplify the screen.
- Keep to the main ideas: one shared plan, links between teams, progress from real work.
- Write in plain words. Never invent research, quotes or numbers.
- Log each design decision as a new row in `process-doc.md`.

## Known gaps

- Text on the Design, Tech and Sponsorship colours is below the 4.5:1 contrast target.
- Team names in the Overview table are 20px high. The target is 24px.
- The deck links to the Vercel site, which still shows the older prototype.
