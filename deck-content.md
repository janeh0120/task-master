# Deck Content — Web Task 1: Project Management Dashboard (v7)

> This file is the deck to edit. The Claude slides (https://claude.ai/artifact/UYhwxeoH6abB4ReSA25k1E) are behind sign-in, so this markdown is the copy. Slide text below still says **Relay**. The prototype is named **TaskMaster**.
> **Headline** = the one line to remember. **Body** = keep it short. **Visual** = what goes on the slide. **Note** = sticky-note annotation.
> `[FILL]` = needs a sketch or a screen. Names, dates and numbers are **illustrative**.
>
> **Three core ideas, plus the required flows built simply. Everything else is parked on one slide.**
> 1. **AI baseline plan** → Flow 1: create and manage a project
> 2. **Passive tracking + evidence card** → Flow 2: view and update task status
> 3. **Cross-team dependencies** → shown in the task panel
> Required, kept simple: **Timeline + People** → Flow 3

## What to record

Slides 0–9 and 16–17 are argument. They need no product footage. Slides 10 and 11 can be a sketch and one before/after. Only 12–15c need the prototype, and only as a few stills plus two short clips. The rest of the product can stay rough.

| Slide | Capture | Already works | Leave unfinished |
|---|---|---|---|
| 12 Visual system | The style board, not a flow | `relay-style.dc.html` | — |
| 13 Set up by talking | One clip: prompt with the two files → one reply → Open workspace | Start, chat, wizard, handoff | Every follow-up being perfect. "Set it up yourself" |
| 13b Draft and share | One still of the draft with the side panel, plus the Share dialog | Draft board, panel, Share | Managing every later edit from the panel |
| 13c Edit without the AI | Three stills: Add task, owner menu, Project details | Those three forms | Notifications, every field state |
| 14 Evidence card | One still at week 9: board plus the Sponsor outreach panel | Import opens week 9 with the evidence card | Dragging the progress bar, live Sheets, the comments thread |
| 14b Dependencies | One still: Build website panel, dependency stack | The stack is in that panel | Every task's dependencies |
| 15 Timeline | One still of the plan | The plan view (tracks, buffers, "1 more week") | The older team-load chart this slide still describes. Change the slide copy instead of rebuilding that chart |
| 15b People | One still | The People view | Tuning every person's bar |
| 15c Ask | Optional still of one suggested answer | The panel and the three suggestions | A general chat |

Do not build for the deck: an empty manual project, real tool connections, Slack or Discord, the attention queue, team-health analytics, or a finished state for every task. Parked ideas stay on slide 9 as a list.

---

### 0 — Title
**Headline:** Relay: plan with an experienced partner, track without the meetings.
**Sub:** Revolut Design Home Task · Web Task 1
**Thesis:** *Less time reporting work. More time moving it forward.*

### 1 — The brief, and my focus
**Headline:** Three required flows, built simply, and three ideas on top.
| Required flow | How it's covered |
|---|---|
| Create and manage a project | **Core idea 1:** describe it to Relay; it asks what's missing and drafts the workspace. You review, then share with the team. Later changes go through the Relay panel |
| View and update task status | **Core idea 2:** linked tools update status; nudges come with evidence. **Core idea 3:** each task shows which other team's work it's waiting on |
| Track progress and workload | **Timeline:** one load band per team against the hours it has. **People:** each person's tasks against their weekly hours |

---

## 1. Empathize & Define

### 2 — Where this comes from
**Headline:** I've seen the same problems in three places.
- **Hackathon club (co-president):** planned by copying last year's timeline; tracked across Notion, Sheets, Discord and Notes; found out about problems late.
- **IBM:** logging progress in the team's tracker was a chore that took time from the work.
- **Intuit:** tickets rolled over sprint after sprint; meetings re-read the board.

### 3 — The problem
**Headline:** Plans start as guesses, and progress is only visible if someone reports it.
1. **No baseline.** First-timers don't know how long things take.
2. **Tracking costs time.** Meetings, pings and manual updates.
3. **Delays look like someone's fault.** When one team waits on another, the late task's owner gets blamed for a delay they didn't cause.
**Problem statement:** *Teams working toward a deadline need a realistic starting plan and an honest view of progress, without spending their time reporting.*

### 4 — Competitive audit
**Headline:** The pieces exist, mostly for software teams, and most still make people report.
| | Plan | Track | Gap |
|---|---|---|---|
| Jira, Notion, monday | Manual | Manual updates | "Creates too much admin" |
| Asana AI, ClickUp Brain | AI draft from your prompt | Manual | Structures what you type; no outside experience |
| Linear, LinearB, Rovo | Manual | From Jira and Git activity | Software work only; reports *up* to managers |
**Relay's bet:** outside knowledge for first-timers, tracking that covers non-software work (Sheets), and the owner sees the evidence first.
**Note:** Desk research from public reviews and docs; some sources are competitors.

### 5 — Who it's for
**Headline:** Teams working toward a dated goal.
- **Lead:** "Give me a realistic plan, and tell me where we stand without chasing people."
- **Member:** "Don't make me write updates. If I'm off pace, show me why."
**Scenarios (illustrative):** a student org planning a January hackathon (5 teams) · a 3-person startup applying to YC in 10 weeks.

---

## 2. Ideation & Logic

### 6 — Principles
1. **A baseline, not a promise.** AI drafts; the team edits.
2. **Evidence or silence.** No notification without evidence behind it.
3. **Facts, not judgments.** "12 of 40 contacted," never "low performer."

### 7 — Directions and rejected ideas
| Idea | Verdict |
|---|---|
| Board-first tracker | Every existing tool; someone still updates it by hand |
| Timed check-ins | Rejected: no evidence behind them, so they become nagging people ignore |
| AI predicts every task's duration | Rejected: false precision; the baseline shows its assumptions instead |
| Productivity scores | Rejected: activity has many causes; destroys trust |
| **Plan → Track → Adjust ✓** | One idea per required flow |

### 8 — User flows
1. **Create (Flow 1):**
   1. Describe the project in one prompt box and attach last year's plan.
   2. Relay asks follow-ups (people and contacts, then dates and hours, then dependencies); a wizard alongside shows progress.
   3. Relay asks for read-only tool access (optional).
   4. Relay offers **Open workspace**. A draft is visible only to you.
   5. Edit the draft directly or ask Relay.
   6. **Share with team**: everyone is told what they own.
2. **Track (Flow 2):** a linked Sheet or repo moves cards automatically (manual status always works) → if pace drifts, the owner gets an evidence card → *still on track · move date · ask for help*.
3. **Dependencies:** open Tech's "Build website" → Design's "Website mockups" appears inside it (status, owner, projected date) → if Design slips, Tech's date moves too, and the card says why.
4. **Workload (Flow 3):** Timeline → spot the team band that goes past its hours → expand it to see the tasks → open one, add a helper or move a date. People → each person's tasks against their hours.
5. **Manage:** reopen the Relay panel any time to add context ("Lena can only give 3 hours a week"); it updates the board and tells you what's affected.

### 9 — Parked ideas
**Headline:** Good ideas I deliberately left out to keep the concept focused.
- Lead-only buffer behind target dates
- Lead's attention queue on Home
- Slack and Discord delivery
- Team health analytics (the bonus)
**Note:** "Each one is worth doing, but together they hid the core idea."

---

## 3. Low-fidelity

### 10 — Wireframes
**Visual:** `[FILL]` grey-box Create, Board + task panel, People.

### 11 — What changed
**Headline:** Three iterations that changed the design.
**1. From timed reminders to evidence.**
- **v1:** a check-in question halfway to every due date.
- **Final:** a nudge only when linked data shows drift, with the evidence on the card.
- *Why:* timed messages without evidence get ignored and teach people the tool is noise.

**2. Setup: from a form to a conversation, with one focus at a time.**
| Version | What it was | What was wrong |
|---|---|---|
| v1 | One text field → AI summary → separate review and connect screens | Felt like filling in a form; missed contacts and dependencies |
| v2 | Guided chat that asks follow-ups | Better, but review was still a separate step |
| v3 | Chat on the side while the board filled in live | Too busy: two things changing at once |
| **Final** | Centered prompt → chat + wizard → Relay offers "Open workspace" → draft with the chat as a side panel → **Share with team** | One focus per stage; the AI drafts, the lead edits, and nothing reaches the team until the lead shares |

- *Note:* "An 'Open project overview' button in the wizard read as 'finalize' and sat where nobody looks. Moving it into the chat and adding a separate Share step fixed both."
- `[FILL]` Screenshots of v1 and v3 next to the final version.

**3. Visual: from SaaS defaults to building blocks.**
- **v1:** blue accent, team dots, orange for warnings. Orange meant both "Sponsorship" and "behind."
- **Style board v1:** status drawn by the line (dash-dot, dashed), an AI glow for Relay, 2-stud blocks.
- **Final:** status by fill only, alerts in ink, no glow. Bricks only where work sits on other work (dependencies), not as decoration on team cards or charts.
- *Note:* "Every round removed something: the glow, the dashes, the borders, the ticket, bricks on everything. What's left is colour for teams, fill for progress, and blocks only for dependencies."
- `[FILL]` The style board next to a before/after board screenshot (the pre-restyle prototype is saved).

---

## 4. Visual execution

### 12 — Visual system: Building blocks
**Headline:** Work builds on work, so the UI is made of blocks.
**Visual:** the style board (team colour swatches, the three fill states, the dependency stack, the weekly load stacks).
**Four rules:**
1. **Colour = team.** Six flat, bold colours that mean nothing else.
2. **Alerts are ink.** Behind pace, Moved and over capacity are black, so they never fight the team colours.
3. **The fill is the status.** Tint = to do, fills from the left = in progress, solid = done. No outlines, no status pills.
4. **Highlight the number.** The figure that matters gets a lime highlighter.
- **Blocks mean dependencies.** The brick (with studs) appears only where one task sits on another. Team progress and load use plain bars and flat segments.
- **Relay is marked by a sparkle** (lime on ink) and answers as formatted text, not chat bubbles; only your own messages are bubbles.
- **Two levels of controls:** the top bar holds the app and you (logo, profile); project actions (Relay, Share, ···) sit as icons next to the project name.
- **Type:** Fraunces for headings (fixed low optical size, so strokes stay sturdy), Inter for UI, IBM Plex Mono for tags and numbers.
- **Grid:** 1440 frame, 12 columns, 8 pt spacing.
- **Accessibility:** ink text on every team colour (contrast ≥ 4.5:1); status is always fill plus a word; drag has a click alternative; targets ≥ 24 px.
- *Note:* "Co-presidents get an ink tab but stone fills, so ink still only ever means 'look at this.'"

### 13 — Core idea 1: Set up by talking ✓ Flow 1 `[screens from prototype]`
**Visual (3 frames):**
1. **Start:** one centered prompt box, with "Hackathon 2026 timeline.xlsx" and "Sponsor outreach" attached; "Set it up yourself" and "Import a project" below.
2. **Setup:** the chat in the middle and the setup steps on the left, separated by a thin full-height line, both sitting directly on the page (Project and deadline ✓ · People and contacts ✓ · Dates and hours · Dependencies · Connect tools (optional) · Review workspace). Relay is asking, as formatted text rather than a bubble: "Who's on each team? For each person: name, role, and the best way to reach them."
3. **Handoff:** a tool-permission card in the chat (Google Sheets, GitHub, Figma: read only), then Relay's offer: "That's enough to build your workspace: 13 tasks, 12 people and 3 dependencies. It stays a draft until you share it." [Open workspace]
- *Note:* "Relay asks for what tracking needs later: contacts for nudges, hours for workload, dependencies for delays."
- *Note:* "Every follow-up is something a first-timer wouldn't know to include."

### 13b — Draft workspace and Share ✓ Flow 1 `[screen from prototype]`
**Visual:** the board, with the same conversation continued in a full-height panel on the right: "Here's your workspace. It's a draft, so edit anything directly or tell me what to change." Suggested requests: *Move Website mockups to Dec 15 · Lena can only give 3 hours a week · Add a task.* Next to the project name: the sparkle (Relay), **Share** (a filled ink icon while it's a draft) and ···. Share → "12 people will get a message, by their preferred contact, about what they own and when it's due."
- *Note:* "Seeing it is low-stakes; sharing is the commitment. That's where the confirmation goes."
- *Note:* "The panel closes and reopens. Managing the project later is the same conversation."
- *Note:* "Project actions sit with the project's name; the top bar is only for the app and your profile."

### 13c — Managing the project directly ✓ Flow 1 `[screens from prototype]`
**Headline:** Relay is the fast path, but every basic edit is one click away.
**Visual (3 small frames):** the **Add task** form at the top of To do (name, owner, due date); the task panel's **owner picker** ("Lena · Sponsorship ▾"); and **Project details and team leads** (name, event dates, ready-by date, goal, one lead per team).
- *Note:* "Reassigning a task notifies both people. After sharing, a date or lead change only reaches the people it affects."
- *Note:* "Covers the brief's 'details, deadlines, team assignments' without needing to talk to the AI."

### 14 — Core idea 2: Passive tracking + evidence card ✓ Flow 2 `[screen from prototype, week 9]`
**Visual:** the board (To do / In progress / Done) under a row of team progress cards: folder-tab cards in team colours, in-progress cards filled partway, and a few tagged "Auto · Google Sheet." The task panel is open: the owner with a profile picture, a short description, status as a dropdown, one due date with "Projected Dec 25 · 5 days late" highlighted, a draggable progress bar, the tracking source (Google Sheets logo · "counts rows where Status = Contacted, target 40"), and the evidence card as a plain ink card with the key number highlighted:
> **Sponsor outreach is behind pace**
> ==12 of 40== sponsors contacted · 7 days left
> At this pace: about 5 days late
> *From: Sponsor outreach Sheet*
> [Still on track] [Move date] [Ask for help]
- *Note:* "No evidence, no nudge. Every message shows what it's based on."
- *Note:* "Linked tools move cards for you; a manual change always wins. Drag the bar if the tool is wrong."
- *Note:* "Comments on the task: @Lena for an update, or @Relay to check the Sheet and reply with what it found."

### 14b — Core idea 3: Cross-team dependencies ✓ Flow 2 `[screen from prototype, week 9]`
**Visual:** the board with Tech's "Build website" task panel open. Its **Dependencies** section is a stack of bricks: Design's "Website mockups" at the bottom (60% filled), with "Build website" (tagged "This task") sitting on it. Each brick fills by progress and opens its task. The card on the board carries a small "Depends on Design" tag.
> **Build website moved 4 days later**
> Depends on: Website mockups (Design) · 4 days behind
> *Nudge sent to Design, not to you.*
- *Note:* "The delay explains itself. Tech isn't blamed for Design's slip."
- *Note:* "It's a link, not a subtask: Design still owns its task."
- *Note:* "This is the only place bricks appear: a task literally sits on the one it depends on, and can't really start until the one below is solid."

### 15 — Timeline: team load over time ✓ Flow 3 `[screen from prototype]`
**Visual:** per team, a column of flat segments for each of the 13 weeks to the event. Four segments reach the ink line, which is the hours the team said it has; segments above it turn into hatched ink. Past weeks are solid, coming weeks are tinted. "Sponsorship · 8 h/week · over in 3 weeks" (highlighted). Sponsorship is expanded to show its task bars, filled by status, with Sponsor outreach's projected delay hatched.
- *Note:* "Stack height = estimated weekly hours of the active tasks, scaled to each team's own capacity (4 segments = its hours), so a big team doesn't always look busy."
- *Note:* "Shape first, detail on demand: click a team for its tasks, click a task for the panel."
- *Note:* "A crunch reads as a tower poking through the ceiling. It's planned load from estimates, not precise numbers."

### 15b — People ✓ Flow 3 `[screen from prototype]`
**Visual:** per person, grouped by team: open and done tasks, current work, load against weekly hours as a bar in the team colour (has time · balanced · stretched, with "stretched" highlighted).
- *Note:* "Load is measured against the hours each person said they have. Nobody is ranked."

### 15c — Ask Relay (optional slide) `[screen from prototype]`
**Visual:** at week 9, the full-height panel answers "Why did Build website move?", "Who has time this week?" and drafts an update for the co-presidents, shown as a formatted bulleted list rather than a chat bubble.
- *Note:* "The same assistant that set the project up explains it later, using the plan and the tracked data."
- *Note:* "Its answers are content to act on (an update, a list of people with time), so they read like a document, not a chat line."

---

## 5. Close

### 16 — Limits and next steps
- **Activity isn't progress,** so the owner confirms before anything is escalated.
- **Integrations take setup.** Without them, status is manual and Relay stays silent rather than guessing.
- **AI baselines can be wrong,** so assumptions are visible and the plan is editable.
- **Workload depends on estimates.** The Timeline shows planned load, not measured effort; estimates should be refined as tools report progress.
- **I'd test:** do first-timers trust the baseline? Does the chat setup feel faster than a form? Do evidence cards get acted on? Do teams hold fewer status meetings?

### 17 — Summary
**Headline:** Plan with an experienced partner. Track without the meetings.
- Three required flows, built simply.
- Three ideas on top: set up by talking to an AI partner, tracking with evidence, and delays that explain themselves.
- Workload you can see coming: team load over time, against the hours people actually have.

---

### Appendix notes (not slides)
- Sources: `process-doc.md` §10. Put a small sources line on slide 4.
- Checklist: problem (3) · research (4) · rejected ideas and iterations (7, 11) · grid and visual system (12) · non-designer logic (8, 13, 13c, 14, 14b, 15).
- Prototype frames to capture (recapture all: the prototype was restyled): Start · Setup (mid-chat) · Handoff offer · Draft workspace + panel · Share dialog · Board week 9 with an evidence card · Sponsor outreach panel scrolled to comments · Build website panel (dependency stack) · Add task form · Project details dialog · ··· menu open · Timeline at week 9 (Sponsorship expanded) · People. Also the style board for slide 12.
- Name "Relay" is a working name.
