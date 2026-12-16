# Process Doc — Revolut Design Home Task (Web Task 1: Project Management Dashboard)

> **What this file is:** the running source for the final case study / presentation.
> Each section maps to a phase in the recruiter's framework (Empathize → Ideate → Lo-fi → Visual → Present).
> **Status tags:** `[DRAFTED]` = content exists from prior thinking · `[TODO]` = still to do · `[DECIDED]` = locked in the Decision Log · `[OPEN]` = needs a call.
> Illustrative numbers, names and tasks used in mockups are **assumptions**, not facts about the real club, and are labelled as such.

**Last updated:** 2026-12-13
**Time budget:** 5 hours total (self-imposed; the official deadline is 5 days)

> ### Current concept (v4) — read this first
> **Relay** (working name): *plan with an experienced partner, track without the meetings.*
> **Thesis:** Less time reporting work. More time moving it forward.
> **Audience:** teams working toward a dated goal (a student org's hackathon, a startup's YC application).
> **Three core ideas:**
> 1. **AI baseline plan** (Flow 1): describe the goal, team, hours and fixed dates; AI drafts milestones and tasks with its assumptions shown; the lead edits and assigns.
> 2. **Passive tracking + evidence card** (Flow 2): linked tools (Google Sheets, GitHub) move cards; nudges only when evidence shows drift, owner first. No evidence, no nudge.
> 3. **Cross-team dependencies** (shown in the task panel): Tech's task embeds the Design task it's waiting on, so delays explain themselves without blame.
>
> **Required, kept simple:** People / workload (Flow 3).
> **Parked:** lead-only buffer, attention queue, Slack/Discord delivery, team-health bonus.
> **Deck:** `deck-content.md` (v4). **How we got here:** §15.

---

## 0. The brief (source of truth)

**Prompt — Web Task 1: Project Management Dashboard ("TaskMaster", name/logo can change)**

Minimum required flows (high fidelity):
1. Create and manage a new project (details, deadlines, team assignments)
2. View and update task status within a project (to-do, in progress, completed)
3. Track team members' progress and workload

Optional bonus: simple analytics dashboard (project metrics, team performance statistics).

To consider: intuitive and scalable for complex projects · clear overview of project status and team performance · innovative, user-centered solutions.

**What reviewers say they assess (from the task PDF):** presentation of the assignment, research, concept, execution, deliverables. They ask for *"as many flows as possible"* while showing the work behind decisions, and to keep Revolut's approach in mind: **simple, clean and effective**.

**Deliverable:** Figma or PDF, high fidelity, short explanatory text allowed. Prototype not required.

**Reviewer context:** per the recruiter, reviewers see the design challenge first; resume/portfolio may not be part of the first review. → The case study must stand on its own.

### Tensions with the brief `[RESOLVED]`
- "As many flows as possible" vs a 5-hour budget → all three required flows, built simply, plus three core ideas; everything else parked (D-22).
- Task status and "team performance" vs avoiding false precision and scoring → status stays as required; workload is shown against each person's stated hours, with no ranking (D-05, D-23).

---

## 1. Empathize & Define (Research)

### 1.1 The "Why" — problem statement `[DRAFTED]`

**Problem statement (current):**
Teams working toward a deadline need a realistic starting plan and an honest view of progress, without spending their time reporting.

**The three problems:**
1. **No baseline.** First-timers don't know how long things take; copying last year's timeline is a weak template.
2. **Tracking costs time.** Knowing where things stand means meetings, pings and manual board updates.
3. **Delays look like someone's fault.** When one team waits on another, the late task's owner gets blamed.

**Core insight:** the work already leaves evidence (rows in a Sheet, merged pull requests). Use it instead of asking people.

*Earlier framing (kept for history):* "Small, volunteer-led teams need shared awareness of work, uncertainty and capacity…" with the insight "leaders need to know where the organization needs attention." See §15.

**Pain points (from lived experience, hackathon club co-presidency):**
- Coordination was spread across Notion (free plan limits hit quickly), Google Sheets, Discord and Apple Notes; no single view of the work.
- Co-presidents were both managers *and* individual contributors; work fell back on them.
- Leads didn't always take ownership; leaders noticed late and didn't reassign or step in fast enough.
- Other members were likely underused; leaders lacked the visibility and lead time to bring them in, train them and give them meaningful ownership.
- Uneven urgency: leaders highly stressed, some members/leads less so.
- Volunteers can't be required to give more time the way employees can.

**Supporting insight (IBM consulting project), used as a failure-mode example, not the main scenario:**
- A PM-built tracking tool slowed the team down: clunky, and logging progress became a chore that took time from doing the work.
- "In progress" ≠ "will be done on time." Deadlines are set while unknowns remain.
- Better status reporting doesn't fix uncertainty, dependencies or people problems; those need human judgment (check-ins, reassigning sensitively, negotiating scope).

**Supporting insight (Intuit, 2-week sprints):**
- Tickets routinely rolled over into the next sprint; the 2-week boundary didn't change how fast work actually got done. Sprint review became re-reading Jira tickets, not making decisions.
- Takeaway: a calendar timebox doesn't create information. The useful signal was the **rollover itself**, a fact the tool already had but nobody acted on.

**Personal insight (estimation):**
- "I say I've got it, and only realise I can't as the deadline gets close." The first estimate isn't the failure; it's that **re-estimating happens too late, alone, and admitting it feels costly.** This matches the commentary on Basecamp's Hill Charts: teams hide uncertainty because nobody wants to say "I don't know how to solve this."
- Known pattern: the *planning fallacy* (people underestimate their own task times even when they know similar tasks overran). A standard counter is the "outside view": look at how long similar work actually took, not how long it feels like it will take.

**Product thesis** `[DECIDED]`: "Less time reporting work. More time moving it forward."
**Tagline:** "Plan with an experienced partner. Track without the meetings."

### 1.2 Competitive audit `[DRAFTED — desk research, 2026-12-13]`

**Method:** desk research on public reviews (G2, Capterra), product docs, and practitioner writing. Audited against the **three pain points**, not against feature lists. *Caveat for the deck:* these are review snippets and vendor pages, not interviews. Several sources (ClickUp, ONES) sell competing tools, so they're biased. **To do:** open the free tiers of Linear, Asana and Basecamp and take 2–3 screenshots for the slide.

**The three pain points being audited:**
1. **Timelines are guesses.** Deadlines are set while unknowns remain; "in progress" doesn't mean "will make it."
2. **Capacity is invisible.** It's hard to know who can take more and who is overloaded, especially with volunteers whose availability changes.
3. **The player-coach problem.** The lead is also an individual contributor and has to decide when to step in, delegate or support, while working both at a high level and in the details.

| Tool | Pain 1: uncertainty | Pain 2: capacity | Pain 3: player-coach | What users complain about |
|---|---|---|---|---|
| **Jira** | Estimates and time tracking exist, but users report roll-ups and workload views ignoring sub-task estimates | Possible but configuration-heavy | Not modelled | Status reporting gets pushed *up* from the people doing the work; "a management tool, not a developer tool"; too flexible and therefore unintuitive; small teams hire consultants to set it up |
| **Notion** | DIY only | No native workload or capacity view (per reviews; verify) | Not modelled | Dozens of hours to set up and maintain; "a beautiful mess" unless everyone follows the rules; usage limits on the free plan (matches the club's own experience) |
| **Linear** | **Has it:** project updates with On track / At risk / Off track health, shown on the project overview | Cycle-based, built for engineering teams | Not modelled | Built for software teams; assumes a disciplined, paid team |
| **Asana** | Project status updates | **Has it:** Workload view of task load per person | Not modelled | Users want capacity %, alerts *before* someone is overloaded, and better team-health views; advanced features are behind paid tiers; steep learning curve |
| **monday.com** | Status columns | **Has it:** Workload view (items vs capacity) | Not modelled | "When used poorly, it creates too much admin"; needs an internal champion to set up; complexity and overwhelming features |
| **Basecamp (Hill Charts)** | **Closest prior art:** work goes "uphill" (figuring it out, uncertain) then "downhill" (executing). The position is set by how the owner *feels*, not by task counts | — | Not modelled | Commentary notes teams hide uncertainty in the uphill phase because nobody wants to tell management "I don't know how to solve this" |

**Volunteer / student-org context:**
- Clubs run on stitched-together tools (sign-up sheets, group chats, email, Notion, Sheets) because "no specialized tool fit" (matches the club's Notion + Sheets + Discord + Notes setup).
- Continuity across leadership changes is a known challenge for student orgs (Asana's own student-org help page).
- Volunteer-management software exists, but it's about recruiting, scheduling and onboarding volunteers, not coordinating the work itself.

**Player-coach literature (management writing, not research):**
- The model risks overwork for the lead, weaker development for team members, and drift into anxious micromanagement (Korn Ferry).
- Delegation should be a deliberate case-by-case decision; *not* delegating usually traces to trust, skill or commitment gaps (American Management Association).
- The goal is a team that can stand on its own, not an indispensable lead.

### 1.2b Newer players and their angles `[DRAFTED — desk research, 2026-12-13]`

| Product | Angle | Relevance to us | Lesson |
|---|---|---|---|
| **Motion** | AI auto-schedules tasks into your calendar and **predicts delays** before they happen | This is the "AI predicts capacity" idea, already built | Depends on time estimates and calendars (employee work). Reviews: pricey, strong at scheduling, thin as full PM |
| **Reclaim.ai** (acquired by Dropbox, Aug 2024) | AI calendar scheduling to protect focus time | Same family as Motion | AI scheduling is being absorbed into bigger platforms |
| **Height** (shut down Sept 2025) | "Autonomous" project tool: AI triages bugs, prunes backlog, updates specs | AI doing the PM's job | Cautionary tale. No official reason given; commentary says it was hard to monetise. **Don't claim it failed because of autonomy** |
| **Linear agent; Onplana, Dart** | AI agents as teammates: assign issues to an agent, auto-triage | Trend: AI does the admin | Supports "AI for admin, humans for judgment." Onplana/Dart details come from listicles, unverified |
| **Fabric** | Builds docs and context from a team's existing activity | Matches Principle A (visibility from work already happening) | Passive capture is an active direction |
| **Range, Geekbot, DailyBot** | Async check-ins replace standup meetings (Slack/Teams; DailyBot also on Discord) | Lightweight updates already exist | All run on a **calendar ritual** (daily/weekly), not triggered by events |
| **Tability** | OKR check-ins: progress + **confidence** (green on track / yellow at risk / red off track), confidence trends, "no more than 2 yellows in a row" | **Closest to our confidence idea.** Credit it | Weekly cadence, goal level, team-wide; the answer isn't routed into a decision |
| **Sunsama** | Daily planning ritual; a workload counter from time estimates **warns you before you overcommit** | Closest to "I say I've got it, then can't" | Individual only; the warning never reaches a lead or teammate who could help |

**Landscape map for the deck (placement is my judgment, label it so):**
- X axis: **who it serves**, from the individual's day to the team / lead.
- Y axis: **how it handles uncertainty**, from the machine predicting or automating to surfacing human judgment.

| | Individual | Team / lead |
|---|---|---|
| **Machine predicts / automates** | Motion, Reclaim | Height, AI agents |
| **Human judgment surfaced** | Sunsama | Tability, Linear updates, Range, Basecamp Hill Charts |

Our spot: **team / lead + human judgment**, the crowded-looking quadrant. The difference has to come from *who* (the lead who also does the work, in a volunteer org), *when* (asked at the point the truth is knowable, not on a weekly schedule) and *what next* (the answer leads to step in / hand off / back up).

### 1.2c AI planning and passive forecasting already exist `[DRAFTED — 2026-12-13]`

| Capability | Who already does it | Limits for our audience |
|---|---|---|
| **AI drafts the project plan from a prompt** | Asana AI (tasks, milestones, owners, dates, dependencies); ClickUp Brain (timeline from a description or workspace) | Generic drafts; vendor claims unverified |
| **Predicts completion from activity** | Linear (projected date from weekly velocity, about ±40% range); LinearB (Monte Carlo on delivery history); Jellyfish, Plandek (Jira/Git data); Forecast.app (end-date prediction) | Needs **history** and **software data** (Jira, GitHub). Linear and LinearB say open-ended or new work can't be forecast well |
| **Writes status updates from activity** | Atlassian Rovo (Progress Tracker agent, AI status updates from Jira/Confluence) | Paid plans; needs setup with Automation; output goes *up* to stakeholders |

**What's left for Relay (be honest, it's narrow):**
1. **Non-software work.** Sponsorship in a Sheet, logistics, design: forecasting tools mostly read Jira and Git.
2. **No history.** New teams and one-off goals have no velocity to forecast from, so the owner's judgment matters more.
3. **The forecast goes to the owner first, as a question.** Existing tools report to managers; Relay asks "at this pace, about 3 days late: still on track?"
→ This is an interaction stance, not new tech. Claim it that way.

### 1.2a What the audit told us at the time `[HISTORY]`

*This was the player-coach positioning (D-09), later replaced. Current positioning: AI planning and passive forecasting already exist (§1.2c); Relay's bet is outside knowledge for first-timers, tracking that covers non-software work, and the owner seeing the evidence first.*

1. **Uncertainty signals are not new.** Linear's health indicator and Basecamp's Hill Charts already do this, and Hill Charts do it more thoughtfully than a 3-level tag. → A confidence tag is **table stakes, not the edge.** Credit them in the deck.
2. **Capacity views exist, but they model employees.** Asana and monday measure assigned items or hours against a set capacity. That assumes contracted hours and accurate estimates, neither of which a volunteer org has. Users of those tools still ask for *earlier warnings*.
3. **Nobody models the player-coach.** Every tool assumes the manager sits *outside* the work, watching. None treats the lead's own plate as part of the capacity picture, or makes "step in vs delegate vs support" an explicit decision. **This is the clearest gap.**
4. **Setup and reporting overhead is the most consistent complaint**, across Jira, Notion and monday. It's the IBM failure mode, confirmed by public reviews.

**Honest scope check:** no tool, ours included, can make estimates accurate or do the people-management. The credible claim is narrower: **help the lead notice sooner, and make step-in / delegate / support a deliberate decision instead of a stressed default.**

**Positioning sentence (draft):**
"Linear and Basecamp help teams admit uncertainty, and Asana and monday show who's busy, but they all assume a manager watching from outside. [Product] is for the lead who is also doing the work: it shows where the organization needs them, and helps them decide whether to step in, hand off, or back someone up."

**Candidate success measures (for the "what I'd test" slide):** time from a problem appearing to the lead noticing it · share of open work sitting with the leads · number of members who own at least one meaningful piece of work.

### 1.3 Personas / scenarios `[DECIDED]`

**Lead** (co-president, first-time founder, team lead)
> "Give me a realistic plan to start from, and tell me where we stand without chasing people."

**Member**
> "Don't make me write updates. If I'm off pace, show me why."

**Scenarios (illustrative; label as assumptions in the deck):**
- A student org planning a January hackathon: 5 teams (Design, Tech, Social, Logistics, Sponsorship), website launch, applications, sponsorship target, school funding.
- A 3-person startup applying to YC in 10 weeks, each working about 15 hours a week.

**Audience:** teams working toward a dated goal (event, launch, application, campaign). Out of scope: ongoing operational work like support (D-15).

### 1.4 How Might We statements `[DRAFTED]`
- HMW give first-timers a realistic plan without pretending to predict the future?
- HMW know where work stands without asking people to report it?
- HMW make a delay explain itself, so nobody gets blamed for someone else's slip?

---

## 2. Ideation & Logic (the "messy middle")

### 2.1 Design principles `[DECIDED]`
1. **A baseline, not a promise.** AI drafts; the team edits. Every estimate shows its assumptions.
2. **Evidence or silence.** No notification without evidence behind it (D-19).
3. **Facts, not judgments.** "12 of 40 contacted," never "low performer."

*Earlier principles (history): low-friction visibility, confidence over false precision, facilitate conversations, accountability without surveillance, make contribution easier. Principles 2 and 3 above carry the first and fourth forward.*

### 2.2 Concepts explored `[DECIDED]`

| Concept | Description | Verdict |
|---|---|---|
| A. Board-first tracker | Kanban + Gantt + charts as home | Every existing tool; someone still updates it by hand |
| B. Attention-queue home | Home = "where the lead is needed" (v1–v2) | Strong idea, but it needed manual signals to work; parked |
| C. Timed check-ins | A one-tap question halfway to every due date (v2) | Rejected: no evidence behind them, so they become nagging |
| **D. Plan → Track → Adjust ✓** | AI baseline, passive evidence, evidence-based nudges, dependencies that explain delays (v3–v4) | Chosen; one idea per required flow |

### 2.3 Rejected ideas (checklist item #3) `[DRAFTED — add visual ones as they happen]`

| Rejected idea | Why it was tempting | Why it was rejected |
|---|---|---|
| Volunteer engagement / productivity score | Easy to quantify "who's not pulling weight" | Surveillance; low activity has many causes (unclear expectations, confidence, other commitments, training); damages trust in a volunteer org |
| Mandatory weekly status form | Guarantees data | The IBM failure mode: reporting becomes the chore that slows work |
| Link hub (one place for Sheets/Figma/GitHub links) | Solves "where is everything" | That's an index, not coordination; doesn't help leaders decide where to step in |
| Built-in chat | Teams live in Discord already | Duplicates existing tools; scope creep |
| Auto-escalation / "AI manager" that flags people | Feels innovative | Judges motivation without context; the intervention should be a human conversation |
| Budget / sponsorship CRM | Real part of the leaders' job | Different product; dilutes focus |
| AI as an oracle predicting every task's duration *(rejected; AI drafts a baseline with visible assumptions instead, D-12/D-18)* | Directly targets "nobody knows how long things take"; plausible for admin or dev-style tasks | The unknowns that blow up timelines are exactly what a model can't see; a volunteer org has little history to learn from; the bottleneck for volunteers is availability, not task effort; a machine number *looks* authoritative, adding false precision; "AI says this should take you 2h" judges the person (breaks Principles C and D) |
| Timed midpoint check-ins (one question halfway to every due date) | Simple; no integrations needed | Without evidence they become nagging that people learn to ignore; replaced by evidence-based nudges (D-19) |
| _[add a UI-level rejected idea from sketching, e.g. a layout you dropped]_ | | |

### 2.4 Feature prioritization `[DECIDED]`

| Priority | Feature | Why |
|---|---|---|
| **Core 1** | AI baseline plan (create + manage) | Flow 1; gives first-timers a starting point |
| **Core 2** | Passive tracking + evidence card | Flow 2; removes reporting, nudges only with evidence |
| **Core 3** | Cross-team dependencies in the task panel | Explains delays without blame; no extra screen |
| **Required, simple** | People / workload against stated hours | Flow 3 |
| **Parked** | Lead-only buffer, attention queue, Slack/Discord delivery, team-health bonus | Good, but together they hid the core idea (D-22) |
| **Out** | Chat, budget, CRM, built-in sheets, per-person scores | Different products, or rejected |

### 2.5 Information architecture `[DECIDED]`
```
Relay
├── Projects (list + switcher)
└── Project
    ├── Plan: AI baseline (create and edit)
    ├── Board: tasks by status → task side panel (dependencies, evidence)
    ├── People: tasks and load per person, by team
    └── Settings: details, teams, linked tools
```

### 2.6 User flows `[DECIDED]`
1. **Create (Flow 1):** describe the goal, team, hours and fixed dates → AI drafts milestones, tasks and assumptions → edit → assign owners → done.
2. **Track (Flow 2):** a linked Sheet or repo moves cards automatically (manual drag always works) → if pace drifts, the owner gets an evidence card → *still on track · move date · ask for help*.
3. **Dependencies:** open Tech's "Build website" → Design's "Website mockups" appears inside it (status, owner, projected date) → if Design slips, Tech's date moves too and the card says why; the nudge goes to Design.
4. **Workload (Flow 3):** People → each person's tasks against their weekly hours → reassign.

---

## 3. Low-fidelity sketching

### 3.1 Wireframes `[TODO]`
Grey-box snapshots for:
- [ ] Plan (brain dump → AI baseline)
- [ ] Board + task panel (evidence card, dependency)
- [ ] People

### 3.2 Iterations: what changed and why `[DRAFTED — add one visual]`

| What | First version | Final version | Why it changed |
|---|---|---|---|
| Nudges | A timed check-in halfway to every due date | A nudge only when linked data shows drift, with the evidence on the card | Timed messages without evidence get ignored and teach people the tool is noise |
| Home | Attention queue as home | The plan and board are the main screens; the queue is parked | The queue relied on manual signals; evidence from linked tools does the job directly |
| Scope | ~10 features across 8 screens | 3 core ideas across 3–4 screens | Too many small features hid the core idea |
| Visual style | Neutral SaaS: blue accent, team dots, orange for warnings | "Building blocks": flat team colours, status shown by fill, alerts in ink, bricks for progress and load (D-32 to D-36) | Orange meant both "Sponsorship" and "warning"; status pills and percentages added noise |
| Status styling | Dash-dot = planned, dashed + filling = in progress, plus an AI glow for Relay | Fill only: tint → fills from the left → solid. No outlines, no glow | The user's review: the glow wasn't wanted; a line and a colour together were too much at once |
| Bricks | 2 studs on every block | 4 studs, one shape with one fill; in stacks, studs only on the top brick | 2 studs didn't read as Lego; separate pieces and studs on every brick were noisy |
| `[FILL]` | A visual before/after from your sketches (e.g. the evidence card) | | |

---

## 4. Visual execution (UI principles)

### 4.1 Visual direction: "Building blocks" `[DECIDED — D-32 to D-36]`
- **Why blocks:** work builds on work. Tasks stack on the tasks they depend on, a team's week is a stack of planned hours, and progress fills a block until it's solid.
- **Four rules:**
  1. **Colour = team.** Six flat, bold colours, and colour never means anything else.
  2. **Alerts are ink.** "Behind pace," "Moved," over-capacity hatching and the evidence card are black, so they never compete with team colours.
  3. **The fill is the status.** Light tint = to do, fills from the left = in progress, solid = done. No outlines and no status pills.
  4. **Highlight the number.** The figure that matters gets a lime highlighter: *12 of 40*, *7 days left*.
- **Relay has no special treatment:** plain paper and ink, with an AI sparkle mark (lime on ink). No AI glow.
- From the user's 7 references: Lego-like blocks, flat shapes, bold chips and folder tabs, colour as team, highlighted numbers.

### 4.2 System `[DECIDED — applied in the prototype]`
- **Grid:** 1440 px frame, 12 columns, 8 pt spacing.
- **Type:** Fraunces 600 for headings, set at a fixed low optical size (`opsz 18`) so thin strokes stay sturdy at large sizes. Inter for UI text. IBM Plex Mono for tags, dates and numbers. H1 44 / H2 24–28 / Body 14–16 / Tag 10–11 mono caps.
- **Colour:** paper #F4F1EA, card #FFFDF8, ink #1C1C1C, muted #6B675E, highlighter #E8FF63. Teams: Design #C792F5, Tech #8BA8F0, Sponsorship #FF7A4D, Logistics #22D9A3, Social #E8FF63, Co-presidents ink tab with stone fills (#B9B1A2), so ink stays reserved for alerts. Tints are the team colour at 35% over card.
- **Components:** folder-tab task card, brick (body plus 4 studs as one shape, clipped fill), weekly brick stack with an ink capacity line, ink evidence card, pill buttons and tabs, mono tags.
- **No borders:** separation comes from fill, not strokes. The only lines left are data lines (capacity, today).
- **Contrast:** WCAG AA. Ink text on every team colour and tint; white text only on ink. Status is fill plus a word (column, tag), never colour alone.
- **Name:** "Relay" is a working name. The user plans to rename it (new name pending, D-07).

### 4.3 Final screens `[BUILT in the prototype — export frames for Figma/PDF]`
| # | Screen | Covers | Done |
|---|---|---|---|
| 1 | Start → setup chat → draft workspace → Share (create and manage) | Flow 1, core 1 | [x] prototype |
| 2 | Board + evidence card | Flow 2, core 2 | [x] prototype |
| 3 | Task panel with dependency | Flow 2, core 3 | [x] prototype |
| 4 | Timeline + People / workload | Flow 3 | [x] prototype |

---

## 5. Presentation (the narrative)

### 5.1 Deck order `[DECIDED]`
See `deck-content.md` (v4): title → brief and focus → origin → problem → audit → who → principles → directions and rejected ideas → flows → parked ideas → wireframes → what changed → visual system → core idea screens (1, 2, 3) → People → limits → summary.

### 5.2 Annotations to place in Figma `[DRAFTED]`
- "Every estimate shows its assumptions. Change one and the plan updates."
- "No evidence, no nudge. Every message shows what it's based on."
- "Linked tools move cards for you; a manual change always wins."
- "The delay explains itself. Tech isn't blamed for Design's slip."
- "Load is measured against the hours each person said they have. Nobody is ranked."

### 5.3 Limits and next steps `[DRAFTED]`
- Activity isn't progress, so the owner confirms before anything is escalated.
- Integrations take setup; without them, status is manual and Relay stays silent rather than guessing.
- AI baselines can be wrong, so assumptions are visible and the plan is editable.
- The evidence is one person's experience. Next: test with 2–3 club leads or founders. Do first-timers trust the baseline? Do evidence cards get acted on? Do teams hold fewer status meetings?

---

## 6. Recruiter checklist

| # | Check | Where it's covered | Status |
|---|---|---|---|
| 1 | Problem stated clearly | §1.1; deck slide 3 | Done |
| 2 | Evidence of research / competitive analysis | §1.2–1.2c, §10; deck slide 4 | Done (add screenshots) |
| 3 | At least one rejected idea, with reasons | §2.2, §2.3; deck slide 7 | Done (add one visual) |
| 4 | Clean UI on a 4pt/8pt grid | §4.2 | To do (in Figma) |
| 5 | A non-designer can follow the logic | Deck slides 1, 8, 14 | Drafted |

---

## 7. Decision Log

> Append a row every time a design decision is made. Format: what was decided, what else was considered, and why. This becomes the "why" behind each slide.

| ID | Date | Decision | Alternatives considered | Rationale | Status |
|---|---|---|---|---|---|
| D-01 | pre-12-13 | Chose **Web Task 1: Project Management Dashboard** | Other web/mobile prompts | Builds on a lived scenario with little domain research; web prompts allow more functional depth than mobile ones that lean on "delight" | Decided |
| D-02 | pre-12-13 | **Hackathon club** is the primary scenario; IBM is a supporting insight only | IBM as primary; blend both | More approachable, less corporate, easier to tell briefly; the IBM dependency problem is different and shouldn't be merged in | Decided |
| D-03 | pre-12-13 | **Not** a generic PM tool, link hub, chat, CRM, budget tool or surveillance tool | Broader platform | Focus; each is a different product or a known failure mode | Decided |
| D-04 | pre-12-13 | Primary problem: **low-friction leadership visibility into progress, uncertainty and capacity**; accountability and intervention are supporting | Volunteer accountability, delegation or intervention as the lead | Strongest link between both experiences and the prompt | Superseded by D-11 / D-17 ("find out sooner") |
| D-05 | 2026-12-13 | Status on tasks, confidence on milestones, capacity on people; "team performance" shown as team-level metrics (completion, on-time rate), with per-person progress and load but no ranking | Status only; confidence on every task; replace status with confidence | Meets the brief's status and performance asks without false precision or scoring people | Decided (deck v2, 2026-12-13) |
| D-06 | 2026-12-13 | Scope of the analytics bonus | Full analytics page; skip; light "org health" trends | Light team-health view; no per-person leaderboards | Decided (deck v2, 2026-12-13) |
| D-07 | — | Product name / logo | Keep "TaskMaster" | — | Open |
| D-08 | 2026-12-13 | Home screen = attention queue (Concept B) | Concepts A, C | Leads' first question is "where am I needed?"; board and People stay first-class | Decided (deck v2, 2026-12-13) |
| D-09 | 2026-12-13 | **Positioning: the product's edge is the player-coach lead**, not the confidence signal | Edge = confidence/uncertainty signals; edge = volunteer capacity alone | Audit shows uncertainty signals already exist (Linear health, Basecamp Hill Charts) and workload views exist (Asana, monday). No tool models the lead who is also doing the work, or the step-in / delegate / support decision | Decided (adopted in deck, 2026-12-13) (revised v2: player-coach is now a supporting feature, "My work" on Home; the hero is "find out sooner") |
| D-10 | 2026-12-13 | Claim scope: "notice sooner, decide deliberately," not "solve estimation or people management" | Promise better estimates or automated management | No tool can make estimates accurate or replace judgment; the narrower claim is credible and testable | Decided (adopted in deck, 2026-12-13) |
| D-11 | 2026-12-13 | Core stance on time: **"Don't predict better. Find out sooner."** Design for early, cheap, blame-free re-forecasting and for observed facts (slips, rollovers), not for accurate estimates | AI duration/capacity prediction; better estimation fields; sprint cadence | Estimates are unreliable even for the person doing the work (lived experience, Intuit rollovers, planning fallacy). What can be designed is *when* the truth surfaces and how costly it is to say | Decided (adopted in deck, 2026-12-13) |
| D-12 | 2026-12-13 | **Project creation = brain dump → AI-drafted work-back plan** (fixed dates, team count, goals and last year's timeline in; milestones, team workstreams and cross-team syncs out; the lead edits before anything is assigned) | Plain setup form; copying last year's timeline | Last year's plan is a useful *input* but a poor template. AI drafts, humans own: the credible role for AI, versus prediction (rejected). It replaces the setup screen rather than adding one | Decided (deck v2, 2026-12-13) |
| D-13 | 2026-12-13 | **Link to where the work lives, don't rebuild it**: the plan links to the existing sponsor Sheet, Figma, etc.; at most it creates an empty Google Sheet from a template | Built-in spreadsheets and docs; AI generating outreach lists and content | Avoids becoming Notion; keeps scope to coordination. Generating content is a different product | Decided (deck v2, 2026-12-13) |
| D-14 | 2026-12-13 | **Observed pace, owner confirms**: integrations (e.g. GitHub, Google Sheets) show the pace of work; Relay projects "at this pace, about 3 days late" and *asks the owner* at the midpoint instead of flagging them | Prediction from self-reports only; automatic escalation from activity data | Cuts reporting effort, but activity is not the same as progress (rows in a sheet aren't confirmed sponsors), so a human confirms. Show 1–2 integrations as illustration; don't spec them all | Decided (deck v2, 2026-12-13); shown as annotation only |
| D-15 | 2026-12-13 | **Audience = teams working toward a goal with a date** (event, launch, campaign, client deliverable): student clubs, startups shipping a launch, agencies, nonprofits. The hackathon club stays as the example scenario | Volunteer orgs only; any team including ongoing operations | Startups run as a series of dated goals even without a playbook; with less history the AI draft is rougher and the midpoint check-ins matter more. Ongoing operational work (support, recurring tasks) is out of scope | Decided (deck v2, 2026-12-13) |
| D-16 | 2026-12-13 | **Hybrid: a background agent for members, a dashboard for leads.** Check-ins and nudges reach members in Discord/Slack; leads use the web dashboard for the shared picture and decisions | Agent only (chat); dashboard only | Chat is bad at overviews and side-by-side comparisons; teams need one shared picture; leads need to see *why* something was flagged and correct it; the plan is something people edit. But members shouldn't have to open another app | Decided (deck v2, 2026-12-13); shown as annotation only |
| D-17 | 2026-12-13 | **One hero idea: find out sooner** (midpoint check-in → attention queue → step in / hand off / back up); required flows built as solid, conventional screens; projects list added | Spreading effort across AI plan, integrations, agent and player-coach | Critique §13: too many ideas, the value was invisible in mockups, and the brief's basics were underserved | Superseded by D-18 (deck v3) |
| D-18 | 2026-12-13 | **Positioning = Plan → Track → Adjust.** Plan: AI drafts a baseline timeline as an experienced partner, using outside knowledge, team size and hours. Track: progress collected passively from integrations. Adjust: when reality drifts from the baseline, the owner is asked first, then the lead decides | Midpoint check-in as the hero (D-17) | The user's framing is clearer and covers first-timers (startups, new clubs); the check-in becomes the Adjust step | Decided (user, 2026-12-13); deck v3 |
| D-19 | 2026-12-13 | **Nudges are evidence-based, never timed.** A message is sent only when the data shows drift, and it shows that evidence ("12 of 40 sponsors contacted, 1 week left; at this pace about 5 days late"), why you're seeing it, and useful actions (still on track · move date · cut scope · ask for help). No evidence means no nudge | Timed midpoint check-ins; weekly reminders | Timed messages without evidence get ignored after a few times and teach people the tool is noise (user insight). Evidence makes the message credible and actionable | Decided (user, 2026-12-13) |
| D-20 | 2026-12-13 | **Target date for the team, buffer for the lead.** Members see a target date and plan toward it; the lead also sees the buffer (e.g. +7 days) up to the latest acceptable date. Fixed deadlines (event day) are visible to everyone and can't move. Nudges to the owner are measured against the target; the lead is only alerted when the *buffer* starts being used up. Lead setting: show the buffer to the team, on or off (default off) | Ranges only; a single deadline; buffer visible to everyone | Mirrors how the co-presidents actually ran deadlines (set a week early, expect pushback). Gives the team a clear date while the lead stays calm and doesn't intervene too early. Related to buffer management in Critical Chain project management. Trade-off: if the team discovers a hidden buffer, they may start treating targets as soft; the toggle leaves that call to the lead | Parked (v4 focus, D-22) |
| D-21 | 2026-12-13 | **Cross-team dependencies shown as "waiting on" links.** The downstream task's panel embeds the upstream task (e.g. Tech "Build website" shows Design "Website mockups": status, owner, projected date); cards carry a "Waiting on Design" tag; the timeline draws a connector. When the upstream task slips, the downstream projection shifts and its evidence card explains why ("moved because Design mockups are 4 days behind"); the nudge goes to the upstream owner | True nesting (subtask under another team's task); no dependencies | Explains *why* something is late and protects the downstream person from blame. Kept as a link rather than nesting, because nesting implies one team owns the other's task | Decided: core idea 3 (D-23) |
| D-22 | 2026-12-13 | **Focus on three core ideas, one per required flow:** AI baseline plan (Flow 1), passive tracking + evidence card (Flow 2), workload against real hours (Flow 3). Everything else goes on one "parked ideas" slide (buffer, dependencies, attention queue, Slack/Discord delivery, team health bonus) | Keep all features (v3) | Too many small features hid the core idea and wouldn't fit the time; one idea per flow is easy for a non-designer to follow | Decided (user, 2026-12-13) |
| D-23 | 2026-12-13 | **Core idea 3 = cross-team dependencies** (shown in the task panel on the board, no extra screen). Workload (Flow 3) stays as a plain, conventional People screen rather than a core idea | Workload against real hours as core idea 3 | Dependencies are more distinctive, explain delays without blame, and strengthen the evidence card ("waiting on Design"). Workload is still required by the brief, so it stays, kept simple | Decided (user, 2026-12-13) |
| D-24 | 2026-12-14 | **Project creation is a guided chat that builds a knowledge base.** A short header explains what to share; Relay then asks follow-ups until it knows the people (name, role, preferred contact), goals and dates, hours, and dependencies (including external ones). A "What Relay knows" checklist fills in alongside. The review screen shows the result as editable People, Goals and Dependencies, with the chat on the right for changes: edit directly or ask Relay | One-shot text field → AI summary (prototype v1) | Matches how people actually describe a project (in pieces); the follow-up questions make sure nothing needed for tracking and notifications is missing (e.g. contacts); the side chat keeps AI help available after the draft without forcing it | Decided (user, 2026-12-14) |
| D-25 | 2026-12-14 | **Relay's chat stays on the right for the whole setup, and the workspace builds itself on the left as you answer.** Describe, review and connect tools merge into one screen: empty dashed slots (Project, People, Goals, Dependencies, Progress tracking) fill in turn by turn, with the newest highlighted. Relay asks for tool permissions in the chat, and the tool cards appear on the left. Setup ends with an explicit "Looks right, open the board." On the board, the chat becomes a collapsed "Ask Relay" panel (why something moved, who has time, draft an update) | Separate describe → review → connect screens (D-24) | Watching the plan form makes the AI's work visible and correctable on the spot; one fewer step; one pattern throughout (edit directly or ask). Kept a clear confirm moment so approval is explicit; the board chat is collapsed so it doesn't crowd the columns; the left side works without the chat | Decided (user, 2026-12-14) |
| D-26 | 2026-12-14 | **Start with a centered composer; then the chat moves to a right sidebar, and the real board fills in on the left.** The first screen is one prompt box with file attachments (like starting a Claude project), with "Set it up yourself" and "Import" below. After the first send, the sidebar holds a setup checklist (project, people and contacts, dates and hours, dependencies, tools, optional), the chat, and "Confirm and start the project." The left shows the actual board and people: cards appear unassigned and undated, then gain owners, dates, "Waiting on" chips and "auto" tags as answers come in. Tool permissions are asked inline in the chat. "Edit plan" removed; changes go through Ask Relay or the task panel | Persistent side chat filling form sections (D-25) | What you build is what you then use, so there is no separate review form. The checklist shows progress and what is missing at a glance. A familiar starting point lowers the barrier | Decided (user, 2026-12-14) |
| D-27 | 2026-12-14 | **Setup is chat plus a wizard rail; the overview comes only at the end, with Relay as a closable side panel.** During setup, the chat is the main area. The wizard on the left shows 5 steps (project, people and contacts, dates and hours, dependencies, tools, optional), each with a one-line summary once done. "Open project overview" appears when the required steps are done. The overview opens at week 1 with the Relay panel open; the panel can be closed and reopened from the header ("Ask Relay"), and it is where you add context that updates the board (move a date, change hours, add a task). A prototype toggle skips to week 9 to show tracking | Board filling in live beside the chat (D-26) | D-26 felt too busy: two things changing at once. One focus per stage: talk first, then see the result. The side panel keeps the AI available for iterating without crowding the board | Decided (user, 2026-12-14) |
| D-28 | 2026-12-14 | **Relay offers the handoff in the chat; opening the workspace is a draft, and "Share with team" is the commit.** When the required steps are done, Relay's message carries an "Open workspace" button where the user is already looking; the wizard only shows progress (step 6, "Review workspace"). The same conversation continues in the right-side panel over the draft workspace ("Draft · only you can see this"). The top-right "Share with team" opens a confirmation ("12 people will get a message…"); tracking and nudges start only after sharing | A wizard button, "Open project overview," in the left rail (D-27) | That button read as "finalize" and sat in the wrong place (actions are expected bottom or top right). Separating seeing it from committing it makes opening the workspace low-stakes; the carried-over thread shows it is the same agent; sharing is the moment with real consequences (people get notified), so it gets the confirmation. Also a stronger story: the AI drafts, the lead edits, and nothing reaches the team until the lead shares it | Decided (user, 2026-12-14) |
| D-29 | 2026-12-14 | **Timeline view next to Board and People, with a weekly load row per team.** Tasks are bars grouped by team across the 13 weeks to the event: solid for in progress, outlined for to do, faded for done, and a striped orange extension for projected delay. A "today" line and the event week are marked. Under each team, a "Team load" strip shows planned task hours that week ÷ the hours the team said it has (red at 100% or more). Clicking a row opens the task panel. Also from comments: the board title and tabs moved below the top bar, the Draft tag and subheading were removed, and "Needs your attention" shows only when it has items | Board columns only (status, no time) | Flow 3 asks for workload; columns show status but not when work piles up. The timeline makes crunch weeks and dependency chains visible per team (e.g. Sponsorship at 100% in early December), which is where a lead plans ahead | Decided (user, 2026-12-14) |
| D-30 | 2026-12-14 | **Timeline shows workload as one "load ribbon" per team; task bars only when a team is expanded.** Band thickness = planned hours that week (the sum of each active task's estimated weekly hours, which already covers everyone on it), smoothed so it tapers. It is scaled to the team's own capacity: dashed lines mark the hours the team said it has, and anything past them shows orange. Each team row reads e.g. "8 h/week · over in 3 weeks"; hovering a week lists hours and tasks; clicking a team expands its bars (titles on the bars), and a bar opens the task panel. Projected delays stretch the ribbon too | A percentage cell per week, plus a task list column (D-29) | The percentages felt mechanical and the task list was too dense. A shape reads at a glance; scaling to each team's capacity keeps big teams from always looking busy; detail on demand. It stays at team level (no ranking). Shown as planned load from estimates, not precise numbers | Decided (user, 2026-12-14); drawn as brick stacks since D-36 |
| D-31 | 2026-12-14 | **The deck matches the prototype (deck v5).** Updated: the Flow 1 copy (chat setup → draft → share), slide 8 flows (with a Manage step), slide 11 (a second iteration: setup v1 → final, with the reasons), slide 13 (3 setup frames), new 13b (draft workspace + Share), 15 Timeline, 15b People, an optional 15c Ask Relay, the colour rule (orange = behind or over only), limits (estimates) and a list of prototype frames to capture | Deck v4 (static plan screen, People only) | Keeps the presentation in step with the built flow; the setup iterations are the strongest evidence of process | Done |
| D-32 | 2026-12-14 | **Proposed visual direction: "Building blocks"** (style board next to the prototype; not yet applied). Four rules: (1) colour = team only: six flat, bold colours (Design #C792F5, Tech #8BA8F0, Sponsorship #FF7A4D, Logistics #22D9A3, Social #E8FF63, Co-presidents ink); (2) alerts are ink (black chips with lime text, hatched ink for over-capacity), so they never compete with team colours; (3) the line is the status: dash-dot = planned, dashed and filling with team colour = in progress, solid block = done; (4) a gradient glow is used only for Relay, so AI output is recognisable. Dependencies are drawn as stacked blocks with studs (the downstream task sits on the upstream one); the timeline load becomes per-week stacks of 2-hour blocks under an ink capacity line; cards get a folder tab in the team colour; the evidence card becomes a perforated "ticket"; Fraunces serif for titles, Inter for UI, Plex Mono for labels and data, with a lime highlighter for key numbers; warm paper background | v1 styling: neutral SaaS, blue accent, team dots | From the user's 7 references: building blocks fit "work builds on work" (dependencies, load); bold flat colour makes teams scannable; drawing status with the line removes status pills; keeping alerts monochrome solves the clash between orange-as-warning and orange-as-team | Superseded by D-33 to D-36 |
| D-33 | 2026-12-14 | **Style direction revised after review.** (1) No AI glow: Relay is plain paper and ink (an ink "R" mark); rule 4 becomes "highlight the number" (lime highlighter on key figures). (2) In progress is calmer: a solid outline plus a slim team-colour progress bar, instead of a dashed outline with a colour fill. Planned stays dash-dot; done stays a solid block. (3) Blocks have 4 evenly spaced studs and flatter, brick-like proportions. (4) Fraunces set at a fixed low optical size, so the thin strokes stay sturdy in big headings (as they look in the team names) | D-32 as first proposed | The user's feedback: the glow wasn't wanted; colour plus dashes was too much at once; 2 studs didn't read as Lego; the big heading's hairline thin strokes looked off | Decided (in-progress styling later replaced by D-34) |
| D-34 | 2026-12-14 | **No outlines at all: the fill is the status.** Planned = a light tint of the team colour; in progress = the block fills up from the left as tools report; done = a solid block. Outlines, dashes and borders are removed from cards, blocks, studs, chips, the chat input and the ticket's perforation (the punched notches stay) | D-33: dash-dot for planned, a solid outline plus a bar for in progress | The user's feedback: any dotted line or border weight was still too much. Fill alone carries the status, and it fits the brick metaphor (a block being built). Later the ticket styling was removed entirely (user comment): the evidence card is a plain ink card | Decided |
| D-35 | 2026-12-14 | **Bricks have one shape and one fill.** Each brick (its body and 4 studs) is one SVG shape, and progress is a single fill clipped to it. In the load chart only the top brick of each week's stack shows studs, and the bricks below sit 2px apart | Separate stud and body pieces; studs on every brick | The user's feedback: four rectangles sitting on a larger one didn't read as a single block, and studs on every brick were visually noisy | Done |
| D-36 | 2026-12-14 | **Prototype restyled to "Building blocks."** Paper, card and ink palette with the new team colours. Fraunces (fixed optical size) for headings, IBM Plex Mono for tags and numbers. Task cards carry a folder tab with the team; status is fill only (tint = to do, fills from the left = in progress, solid = done). Team progress is a row of bricks filled by % done. The timeline is weekly brick stacks against an ink capacity line, with hatched ink above it. Alerts, the evidence card and Relay's mark are ink; key numbers get the lime highlighter. Co-presidents keep an ink tab, but their fills use stone (#B9B1A2) so ink stays reserved for alerts | Blue and grey SaaS styling; smoothed load ribbons | Applies the approved style board. The stone fill fixes a clash: an ink-filled card would be unreadable and would look like an alert | Done (user asked to apply, 2026-12-14); not yet checked in a real render |
| D-37 | 2026-12-14 | **Bricks are only for dependencies.** The task panel has one "Dependencies" section drawn as a brick stack: the upstream task at the bottom, this task on it, and anything waiting on it above. Each brick fills by progress and opens its task. Board tags read "Depends on Design." Team progress is plain cards with a bar; timeline load is flat segments with no studs; the style board's swatches have no studs | Bricks used for team progress, load and swatches | The user's feedback: the metaphor only means something where work actually sits on other work; elsewhere it's decoration | Done |
| D-38 | 2026-12-14 | **Lighter top bar; full-height Relay panel.** Ask Relay is an icon button (AI sparkle); a "···" menu holds project details, connected tools, export and the prototype week toggle. "Share with team" stays the one labelled button while the project is a draft, then becomes a share icon. The Relay panel spans the full window height, and the top-bar buttons move left of it. Relay's mark is an AI sparkle (ink square, lime sparkle) instead of an "R" | Two labelled buttons plus a prototype toggle in the top right; an "R" mark | The user's feedback: the buttons carried too much weight and weren't always relevant, and a sparkle reads as AI more clearly. Share stays labelled in the draft because it's the commitment step (taste call, open for review) | Done |
| D-39 | 2026-12-14 | **Smaller polish from comments.** Task status is a dropdown (filled like the card) instead of a segmented toggle; "Add files" is an outlined secondary button; the setup steps and chat sit directly on the page (no card fill), separated by a full-height thin line | Segmented toggle, filled buttons and cards | The user's comments | Done |
| D-40 | 2026-12-14 | **Relay answers as formatted text, not in bubbles.** Only the user's own messages are bubbles (ink). Relay's replies sit on the page as paragraphs and real bulleted lists, next to the sparkle mark in setup and full width in the side panel | Both sides as chat bubbles | The user's feedback: Relay's output is content to read and act on (plans, dates, updates), so it should read like a document, not a chat line. This also makes the two speakers easy to tell apart | Done |
| D-41 | 2026-12-14 | **Project actions sit with the project name; deck updated to v7.** The top bar holds only the logo and the user's profile. Relay (sparkle), Share (a filled ink icon while it's a draft, then a plain icon) and ··· are icons beside "Hackathon 2027." Deck v7 covers this, the brick-only-for-dependencies rule (slides 11, 12, 14b, 15), the status dropdown, the full-height Relay panel, formatted Relay replies and the setup layout; the frame list adds the dependency stack and the ··· menu | All actions in the top bar; deck v6 | Scope: app-level controls (you) vs project-level actions (this project), as the user suggested | Done |
| D-42 | 2026-12-14 | **Richer task panel.** The owner is on their own line with a profile picture (illustrated example avatars for all 12 people, also used in People). A short task description. One due date; a projected date appears only when the task is late. Progress is draggable and sets the status (0 = to do, 100 = done); for tracked tasks a manual value wins until the next real change. A tracking row names the integration and what it counts, with Connect or Link a tool. A comment thread at the bottom supports @people (they're notified) and @Relay, which checks the linked tool and replies, or asks the owner when nothing is linked. Also: chat avatars removed, user bubbles in darker beige, project icons without fills | Owner inline with the tag; Target and Projected cards; read-only progress bar; no comments | The user's feedback: the owner and the person-to-person conversation belong on the task; people know more than the tools do, so progress must be adjustable; one date is clearer, with lateness flagged only when it exists | Done; not yet checked in a real render |
| D-43 | 2026-12-14 | **Direct controls for managing the project (closes the Flow 1 gap).** (1) The task owner is a picker in the task panel; reassigning moves the task to the new owner's team and notifies both. (2) "Add task" at the top of To do: name, owner (sets the team) and due date. (3) "Project details and team leads" in the ··· menu: name, event dates, ready-by date, goal, and a lead picker per team. After sharing, changes only notify the people they affect. Ask Relay is also a labelled button with a side-panel icon, and the integrations use the tools' logos | Managing only through Relay; the menu item was a placeholder | The brief asks to "create and manage" a project with "details, deadlines, team assignments." Relay is the fast path, but the basic edits must be direct and discoverable | Done; not yet checked in a real render |
| D-44 | 2026-12-15 | **Reframed around one problem: "done" is never defined.** Problem statement: teams can't see real progress without chasing people, because "done" is never defined. Three pain points from my time as co-president: (1) updates said "almost done" until too late; (2) I waited instead of reassigning work; (3) last year's timeline was a benchmark, never a plan. Features answer them: checkpoints anyone can check (1); tools tick what they can see, people sign off on quality, with a Reassign action (2); past actuals shown as a benchmark, while the plan stays the team's (3). Deck cut to one sentence per slide | AI that infers progress from files; turnover as the headline; a 15-slide deck with dense labels | Inferring "done" from a repo isn't believable; checkpoints with sign-off are. Turnover is one case, not the whole market. The user wanted a straightforward deck | Deck rebuilt; prototype not yet updated to checkpoints |
| D-45 | 2026-12-15 | **The problem is tracker upkeep.** New problem statement: leads only see real progress when teams keep their tracker up to date, and that upkeep is extra work most teams skip. Pain point 1 is now the per-team Sheets that not every team kept updated. Three pain points map one-to-one to three features: (1) a few outcome checkpoints per goal, most ticked by tools, with the team's own tasks left to its VP; (2) a step-in signal when a checkpoint slips (Reassign, Move date, Remind), which names a blocking team, so dependencies fold in here; (3) past projects as benchmarks, never the plan. Tagline: "The tracker that keeps itself" | "Done is never defined" as the root cause; dependencies as a fourth feature | From the co-president experience: teams skipped the Sheets because upkeep was admin work, the same as Jira in companies. Leads also shouldn't micromanage how teams split work. One feature per pain point reads clearly | Deck updated; prototype not yet |
| D-46 | 2026-12-15 | **Dependencies back as pain point 4, from IBM.** Pain points 1–3 are labelled Hackville hackathon; pain point 4 ("When another team's work slipped, ours stalled, and it was hard to see why") is labelled Large team at IBM. Its feature slide uses the real Hackville case: Design asked for an extra week, so Tech's date moved a week. The persona names both experiences | Dependencies folded into the step-in signal | On a large team at IBM, other teams' delays stall the user's work; it's not a conflict, but the reason needs to be visible. Two sources also show the idea scales from a small club to a large company | Deck updated |
| D-47 | 2026-12-15 | **Timeline concept: one row per piece of work, coloured by team, not one lane per team.** Dependencies are drawn at setup as smooth curved arrows that pass behind the bars, so they never cover text. Collaboration ("works with") is its own row in both team colours, e.g. Feasibility check: Design + Tech, instead of markers drawn over other rows. Fixed dates are ink lines. When someone asks for more time, Relay previews the ripple: only the affected chain stays in focus, the old position shows as "was here", the clash with a fixed date is highlighted, and a decision card asks the co-presidents to move the date, absorb it or cut scope. After approval, each moved bar says why. Built as a concept artboard (Timeline.dc.html), not yet in the clickable flow | Team lanes with elbow connectors and purple check-in markers crossing rows | User feedback: the markers hid text and the tight elbows made it unclear what pointed where. Gantt tools such as Asana, Linear and TeamGantt use a row per item with curved connectors, and colour can carry the team | Concept on canvas; not verified in a render |
| D-48 | 2026-12-15 | **Timeline grouped by workstream; shared work named in text; gray = projected delay.** Sections: Brand and creative direction, Sponsorship, Website. Each bar keeps its team colour, and arrows can cross sections, e.g. Branding → Sponsor package. Work shared by two teams is a split bar with each team's short name inside, plus both team names under the task title, so it never relies on colour. While a change is pending, each affected item gets a gray striped tail the length of the delay; arrows start from the tail's end; the clash with a fixed date is highlighted. No "was here" ghosts. After approval, bars move and carry "+1 wk" with the reason | Rows by team or a flat list; purple/blue halves alone; ghost bars labelled "was here" | User feedback: grouping by the kind of work reads better; purple and blue are hard to tell apart; gray should explain the delay without labels. The team colour palette itself still needs an accessibility pass (user will rework) | Concept artboard updated; not verified in a render |
| D-49 | 2026-12-15 | **Dependencies hidden by default; hover reveals one chain.** Each bar that waits on something shows a small badge at its start (e.g. "← Budget · Branding"). Hovering or selecting a bar draws only its chain, upstream and downstream, in ink, and fades the rest. The ripple preview draws only the affected chain. Rows are taller (54px) for breathing room | Drawing every arrow at all times | User found the always-on arrows unreadable with rows close together. Research: Jira Plans offers always-on badges or lines on hover; Linear draws end-to-start lines that turn red on a clash; Asana draws all lines and users ask for clearer ones; monday.com highlights the critical path | Concept artboard updated; not verified in a render |
| D-50 | 2026-12-15 | **Exploration: the plan as snap-together stacks (inspired by block-coding editors).** One vertical stack per workstream; time runs down the page and block height = duration. Three connection types: snapping below (order within a workstream), a slot inside a block naming another team's work ("needs [Branding]"), and a hat that starts a stack ("when [Branding] is done"). Shared work is a white block with both teams named. A delay grows a block by a gray striped week and everything snapped under it slides down, so the ripple needs no arrows. Separate artboard (Stacks.dc.html), alongside the Gantt concept, not replacing it yet | Stacked bricks only (no horizontal link); arrows between Gantt bars | User: bricks stack vertically but dependencies need horizontal linkage too; block-coding connections (stack, slot, hat) cover both and fit the playful brand. Uses Relay's own palette and shapes, not a copy of any product's look | Exploration artboard; not verified in a render |
| D-51 | 2026-12-15 | **Stacks get calendar-style zoom: Week, Month, Quarter.** Week shows everything (name, team, date, slots, hats). Month keeps block shapes and names only; a slot shrinks to a dot in the other team's colour. Quarter keeps colour and shape only; each stack ends with one label, and only milestones and fixed dates are named. Order and colours stay the same at every level. User prefers the stacks direction over the Gantt | Scaling everything down uniformly; a separate summary view | User asked how it reads when shrunk, like a calendar's month vs week view; each step out should drop a layer of text, not just get smaller | Exploration artboard; not verified in a render |
| D-52 | 2026-12-15 | **Stacks are now the prototype's Timeline tab.** Plan / Team load toggle: Plan is the new default (six workstream stacks built from the board's tasks and dates); Team load keeps the earlier hours-per-week view for flow 3. Week / Month / Quarter zoom. Connections: hat (Website starts after Brand guidelines), slot (Build website needs Set up hosting), dashed wait block (Launch posts wait until Collect sponsor logos is done). Clicking a block opens its task panel. A banner shows Maya's request for 1 more week; See the impact previews the ripple (gray week, Build slides, clash with Applications open on Jan 5) with a decision card: move the date, squeeze Tech, or cut scope; Approve updates task dates and leaves +1 wk chips; Ask Design keeps the request open | Replacing the load view outright | The brief's third flow (workload) still needs the load view; the plan answers the dependency pain point | Simulated in Node (all states, no missing bindings); not verified in a render |
| D-53 | 2026-12-15 | **Requested time is a lighter tint of the team's colour, not gray stripes.** The extra week sits under the block in a pale version of its team colour, divided from the planned part by a dashed line in the full colour, with plain "+1 wk requested" text and no label pill | Gray diagonal stripes with a white label tag | User: a lower-opacity team colour looks better and keeps it tied to whose work it is. The dashed divider keeps it visible when the block itself is already a tint (not started yet) | Exploration board and prototype updated; not verified in a render |
| D-54 | 2026-12-15 | **Track headers replace curved hats.** The block that starts each stack is flat on top (still snaps to the first block below) and names the track, with what starts it underneath: "Website · starts after [Brand guidelines]", "Tech prep · starts Nov 2". The separate column labels above the stacks are gone at Week and Month zoom; Quarter keeps short labels because its headers are too thin for text | Curved 'hat' cap with "when the project starts" | User: the dome read as too literally Scratch, and naming the track says more than a generic start event | Exploration board and prototype updated; not verified in a render |
| D-55 | 2026-12-15 | **Timeline is the product's focus, and each column is a track of work, not a team.** Tracks: Brand and promotion, Sponsorship, Website, Applications, Event day. Blocks keep their team colour, so a track shows its mix of teams; each track header lists the teams in it as small squares. Co-president work sits inside the tracks it serves (Confirm budget is in Event day, between Venue and Catering) rather than in a column of its own. The prototype now opens on Timeline, and the tabs read Timeline, Board, People | Columns per team (Co-presidents, Logistics, Tech prep) | User: teams are intertwined, and co-president work cuts across layers; tracks match how the plan is actually reasoned about. Timeline as the focus: it is the clearest differentiator and answers pain points 2 and 4 directly; Board and Team load stay for the brief's status and workload flows | Simulated in Node; not verified in a render. Deck not yet re-centred |
| D-56 | 2026-12-15 | **Zoom levels match management levels.** Quarter/Month/Week show the blocks co-presidents set (chunks of work with due dates). A new Team level zooms into one track: each block splits into pieces per person, one column per person, so work happening at the same time sits side by side and a "→ name" chip marks a handoff to the next person (including across teams, e.g. Tom → Maya for logo formats). Blocks a lead hasn't split say so and name who decides. Reached from a zoom button on each track header or the Team segment; track pills switch tracks; side note says who set what | Showing every person's tasks at every zoom; a separate per-person page | User: co-presidents assign the big chunks and VPs break them down for their team; zooming is the natural way to move between those levels while keeping VPs' autonomy (the breakdown is theirs) | Simulated in Node; not verified in a render |
| D-57 | 2026-12-15 | **Deck re-centred on the timeline: 3 pain points ↔ 3 features.** Pain 1 (IBM): another team's slip stalled us with no visible reason → each track is a stack showing what it needs from other teams. Pain 2 (Hackville): we set deadlines and gave teams Sheets that went unused → co-presidents plan big blocks, leads zoom in and split them. Pain 3: I waited instead of stepping in → the ripple shows before anything moves, with a decision. New problem: teams depend on each other's work, but no one sees how one delay reaches the rest of the plan until it's too late. Solution line: "See how one team's delay reaches everyone, and decide before it lands." Flows slide reworded for the timeline. Dropped from the deck: the history-as-benchmark pain/feature and the self-ticking checkpoints (neither is in the prototype) | Keeping 4 pain points and the "tracker that keeps itself" headline | User: the timeline is the product's focus; keep to a few core ideas; every feature shown is one the prototype has | Published; not verified in a render |
| D-58 | 2026-12-15 | **Exploration: tracks of work as a horizontal roadmap** (inspired by a reference roadmap UI the user shared). Time runs left to right; each title sits on its bar, so there's no label column; bars are solid for done and hatched for what's left, with an ink tick at today's progress; tracks are light bands with their team squares. Dependencies are thin elbow lines that drop from a block and run into the start of the next one, and tracks are ordered so lines run downward. Opening a block (▾) shows who does what as indented sub-rows. Ripple: requested and projected extra time are dashed outlines in the team colour; the rest fades; a decision bar follows. Separate artboard (Roadmap.dc.html), next to the stacks | — | User liked the reference's clarity; compare against the vertical stacks before choosing | Exploration artboard; not verified in a render |
| D-59 | 2026-12-15 | **Fewer views: two tabs and two zoom levels.** Tabs are Timeline (the core) and Board; People is folded into Board as a section under the columns, which also carries workload. Removed the Plan / Team load toggle and the Week / Month / Quarter / Team segments. The timeline has two levels, Project (all tracks) and Team (one track, who does what), reached by pinching or ⌘/Ctrl + scroll over a track, the zoom button on a track header, or a small − / + control. The header says which level you're on. Stacks vs roadmap layout still undecided | Many tabs and toggles | User: too many features; the timeline is the core; zoom should feel like zooming, not picking a tab | Simulated in Node; pinch/scroll needs a real browser check (if the page can't block the browser's own zoom, the − / + control still works) |
| D-60 | 2026-12-15 | **Removed the per-team "X of Y tasks done" strip from the top of the workspace.** Progress now lives where it means something: each block's fill and due date on the timeline, and the ripple when a date is at risk | Team progress cards with task counts | User: task counts aren't progress, since tasks differ in size and length; the strip took prime space above the core view | Simulated in Node; not verified in a render |
| D-61 | 2026-12-15 | **Task panel dependencies use the timeline's block style.** The studded bricks are replaced by the same snap blocks as the timeline (notch on top, tab below), read top to bottom: the task it starts after, this task, then the tasks that wait on it, each labelled. Blocks still fill with progress and open their task | Studded bricks stacked bottom-up with offsets | User: the panel should match the visual language chosen for the timeline | Simulated in Node; not verified in a render |
| D-62 | 2026-12-15 | **Zoom is a plain Project / Team toggle.** Removed the − / + control and the hint text explaining pinch and scroll. Pinch or ⌘/Ctrl + scroll still switches levels, without on-screen instructions | − / + control with a level title and instructions | User: over-explained; a toggle is clear enough, and zoom is a bonus | Simulated in Node; not verified in a render |
| D-63 | 2026-12-15 | **Outlined Relay icon; roomier Ask Relay panel.** The filled double sparkle is replaced by an outlined star with two small plus marks, everywhere it appears. The panel gets 24px side margins and 24px between messages, more padding inside messages, and a hairline above the composer | Filled sparkle; 18px margins, 12px gaps | User: the filled sparkle reads as generic AI; the panel felt cramped | Not verified in a render |
| D-64 | 2026-12-15 | **Shorter setup copy:** "Describe your project and add any files you have. Relay turns it into a plan." | Two longer sentences with examples, ending in "builds your board" | User: keep it to a few words; "plan" now fits better than "board" since the timeline is the core | Copy only |
| D-65 | 2026-12-15 | **No sparkle icon (supersedes D-63's icon).** The Ask Relay button and panel header are text only; Relay's comment avatar is a plain ink square with a serif R | Outlined sparkle | User: drop the AI sparkle entirely | Not verified in a render |
| D-66 | 2026-12-15 | **No legend on the timeline.** Meaning has to come from the blocks themselves: snapping and the "starts after" header line for order, team squares plus names for shared work, inline "+1 wk" during a request. Watch: the dashed "waiting" outline is the least self-explanatory; if needed, label it on the block | Legend row under the timeline | User: a well-designed view shouldn't need a legend | Not verified in a render |
| D-67 | 2026-12-15 | **Track header is the zoom target; no zoom icons.** The whole header is clickable, with a hover tint and a zoom-in cursor; its screen-reader label stays. Timeline sits on the page background instead of a card | Magnifier button on every track header; timeline on a white card | User: clicking a header should obviously show detail, so the icons add noise; the card background wasn't needed | Not verified in a render |
| D-68 | 2026-12-15 | **Exploration board for navigation (Nav.dc.html).** Shows today's stacked tabs against three fixes: (1) breadcrumb in place of the Project / Team toggle, zooming by clicking a track (recommended); (2) Timeline / Board as icons in the header; (3) no tabs, with Board as a Tasks & people side panel. Undecided | Two pill rows stacked (Timeline / Board above Project / Team) | User: the two tab systems feel redundant; asked to see the options visually | Wireframes only; not verified in a render |
| D-69 | 2026-12-15 | **Chose option 2: layout as icons, Track / Team as the only toggle.** Timeline and Board are an icon switch in the header next to Ask Relay. Above the timeline, a Track / Team toggle sets how detailed it is. "Project" became "Track", because the project is the whole thing (Hackathon 2027); the back link reads "← All tracks" | Two stacked pill rows (Timeline / Board, Project / Team) | User picked option 2: two layouts, then filter by track or team; "Project" clashed with the project name | Simulated in Node; not verified in a render |
| D-70 | 2026-12-15 | **Track / Team groups the whole timeline; clicking a column zooms into it.** Track shows one snapped column per track, with dependencies, to answer whether the plan is on schedule. Team shows one column per team, with blocks at their own dates (plain rounded rectangles, not snapped), to answer whether a team is overloaded or idle: gaps are waiting, side-by-side blocks are a crunch. Blocks where another team helps also appear in the helping team's column, e.g. "Maya helping Sponsorship". Zooming into a team shows one lane per person with their pieces across every track; an empty lane means nothing is scheduled. The ripple works in both groupings | Track = all tracks, Team = one zoomed-in track | User: the two should be parallel ways to organise the same plan, each with its own click-in | Simulated in Node (both groupings, both zooms, ripple, approve); not verified in a render |
| D-71 | 2026-12-15 | **Header split by level.** Project actions (Ask Relay, Share, More) share one outlined-pill style in the header. View controls (Timeline / Board icons, a divider, Track / Team) sit in one toolbar row under the title, both in the same grey pill style. Maya's request is a dark toast that stays until acted on; quick confirmations stack above it. The zoomed-in side note was removed | Layout icons mixed in with the action buttons; Ask Relay with an icon; the request as an inline banner | User: the header mixed icons, buttons and toggles across different levels | Not verified in a render |
| D-72 | 2026-12-15 | **One dropdown for grouping and isolating, on both layouts.** The toolbar is the layout icons plus one dropdown labelled with its state ("Tracks: All", "Teams: Design"). The menu has a Group by switch (Track / Team) and a Show list (All, or one track or team, with team colour squares). On the timeline, picking one zooms in, just like clicking its header. On the board, the status columns stay, cards are grouped under small track or team headings, and picking one filters to it. The state is shared, so switching layout keeps your view | Two toggles side by side (layout + Track / Team) and no way to filter the board | User: the board should group and filter too; two adjacent toggles you combine is a weak pattern; wanted a way to isolate one track | Simulated in Node; not verified in a render |
| D-73 | 2026-12-15 | **No hours, capacity or load anywhere.** Removed: the Team load chart; the load column and hours note in the people table; "People with time this week" suggestions in the task panel; hours in setup (chat, the step name "Dates", roles without h/wk); Relay's "Lena can only give 3 hours" edit (now a reassignment) and "Who has time?" question (now "What's waiting on another team?"); "over its hours" in the ripple options; the deck's flows card. Workload is now answered by grouping the timeline by team | Hours-based load shown in several places | User: we no longer track availability, and the leftovers confuse | Simulated in Node; internal hour fields kept but never shown |
| D-74 | 2026-12-15 | **Progress is counted, never estimated.** The draggable % slider is gone. With a connected tool, Relay counts progress ("12 of 40 sponsors contacted", "6 of 10 screens marked Ready") and nobody updates it. Without one, the task's pieces from the team view become a checklist: ticking one off moves progress ("2 of 3 pieces done") and status, and the board and timeline fills follow. A task not yet split shows only its status, with a note that the lead can split it or a tool can be connected | Self-reported 0–100% slider | User: a dragged % doesn't honestly reflect progress | Simulated in Node; not verified in a render |
| D-75 | 2026-12-15 | **Product name is TaskMaster, as in the brief; no logo.** Renamed throughout the prototype, including the assistant ("Ask TaskMaster", @TaskMaster). The top bar is the wordmark only. Also: the panel is titled "Ask TaskMaster" and its button has the sidebar icon back. Canvas board titles, exploration boards and the deck still say Relay | "Relay" working name with a block logo | User: match the brief's name | Copy and markup only |
| D-76 | 2026-12-15 | **Exploration board: workload and project health without estimates (Health.dc.html).** Rejected % availability and story points, because both ask people to predict. Workload: (A) what's on someone's plate (pieces taken on, "3 at once" when they overlap) plus (B) a weekly one-tap check-in, Free / Normal / Swamped, that resets each Monday; together they suggest who to ask. Health: (A) days of buffer before each fixed date (Applications open Jan 5: 3 days, was 7), computed from due dates and dependencies; (B) the weekly buffer trend as the warning; (C) optional pieces finished by their date, per team, as the analytics bonus. Recommended: workload A+B, health A+B, C optional. Not yet in the prototype | Availability %, story points, task counts | User: availability and effort can't be predicted for part-time volunteers; Jira's estimation doesn't hold up either | Board only; not verified in a render |
| D-77 | 2026-12-15 | **Board redone around assignment and dates (supersedes D-76's options).** Workload: (A) the owner picker lists people free on the task's dates first and shows overlaps in days (pattern from Float, Oracle PeopleSoft); (B) choosing someone busy asks once: start after their current task, keep both, or pick someone else (pattern from Broadcom Clarity). Health: (A) fixed dates as lines across the timeline, with a hatched buffer in days at the end of each chain that leads to one (Linear target line, Gantt float); (B) in the delay view the overrun past the line turns orange with "4 days late" (Jira Plans conflict badge). Parked: fever charts, velocity forecasts, capacity settings | D-76's "3 at once" lanes, Monday check-in, buffer stat line and trend chart | User: overbooking should be prevented when work is assigned, since nobody in the club holds several things at once; buffer shown as a stat line didn't read well. Research showed mature tools draw buffer on the timeline or flag conflicts rather than reporting a number | Board only; not verified in a render |
| D-78 | 2026-12-15 | **Built D-77 into the prototype.** (1) The task panel's owner is now a listbox: "Free on Dec 20 – Dec 28" first (own team first), then "Busy on some of these dates" with what they're on, until when, and "Overlaps N days". Busy means owning a task or a split piece whose plan dates overlap; no hours. Picking someone free reassigns at once. Picking someone busy shows a note once: Start after <date> (keeps the task's length and moves its due date; says what waits on it), Keep both, or Pick someone else. (2) Track view: the Website and Applications tracks lead to Applications open, so a lime hatched block after their last task shows the buffer (3 and 16 days). In the delay preview the Website overrun past the line is hatched orange, "4 days late". The date label reads "Applications open · Jan 5 · 3 days of buffer" (or "4 days short"), in either grouping | Hatch in the team grouping too (no clear chain end there) | Same as D-77 | Simulated in Node (picker, ask, start later, buffer at week, month and team zoom, delay preview); not verified in a render |
| D-79 | 2026-12-15 | **Closed three gaps against the problem statement.** (1) Pace signal: importing a project opens it mid-flight (tracked progress on). Website mockups is 6 of 10 screens, likely Dec 20 (2 days late), so Build website likely lands Jan 4. On the timeline a dashed segment after Build website reads "likely Jan 4 · 1 day left", the date label reads "1 day of buffer", and late blocks show "likely <date>". You see the buffer shrink from tracked evidence before Maya asks; her +1 week request then shows 4 days late. Setup by chat or by hand still opens a fresh plan. (2) Leads split blocks: in a track's team view every open block has "+ Add a piece": piece name, who (each person marked free or busy until a date), from and to within the block. Busy people get the same overlap note as the owner picker ("Add anyway"). New pieces show in the person lanes and count towards busy. (3) Fixed dates come from Project details: Ready by (Jan 12) and Event (Jan 16) are drawn as lines with Applications open. Sponsorship and Event day lead to Ready by (15 and 7 days of buffer); Website and Applications lead to Applications open. Labels step sideways when dates sit close | Week-9 toggle in the header; a modal for pieces | Problem statement is seeing a delay before it lands, which needs tracked evidence, not just a request; pain 2 needs leads to plan at their level; one fixed date undersold the scalability ask | Simulated in Node; not verified in a render |
| D-80 | 2026-12-15 | **Deck updated to the current features and renamed TaskMaster.** Cover and solution slides drop the old logo. Pain 1 slide: stacks plus the reason for a delay ("likely Jan 4, not Jan 2 · waits on Website mockups: 6 of 10 screens ready"). Pain 2 slide: co-presidents set blocks, leads split them into pieces, with the add-a-piece form showing free and busy people. Pain 3 slide: two states, tracked pace (1 day left before Applications open) and Design's +1 week (4 days late), beside the decision card. Flows slide: fixed dates, counted progress, overlap on assignment. Known misalignments: the owner overlap check serves the brief's workload flow rather than a pain point; pace only shows on the import route; buffer covers chains that lead to a fixed date, not every cross-track wait | Separate slides per feature | Keep three feature slides, one per pain point | Not verified in a render |
| D-81 | 2026-12-15 | **Canvas prototype synced from the local repo.** Warm brown ink (#4A4036) instead of near-black, smaller type scale, 36px buttons, taller track headers, and a short "thinking" state in the setup chat. Date labels no longer state the buffer; short buffer segments are unlabelled | Keeping the canvas on the earlier styling | The repo is what the hiring team will see, so the canvas should match it | Checked in a browser: import route, timeline and setup chat |
| D-82 | 2026-12-15 | **Deck rewritten from slides.md, with a 6-slide appendix.** First-person titles and copy on the 13 main slides; the longer feature paragraphs are speaker notes. Appendix: audit, longer flows, rules and rejected directions, what changed, visual system, limits. Lines about hours per person were reworded to overlap from planned dates, and the "needs attention" queue was dropped from the left-out list, because the prototype has no hours and does have that section | All copy on the slides; appendix wording as written | One idea per slide, and the deck has to match what reviewers click | Checked in a browser preview |
| D-83 | 2026-12-15 | **Deck opening reframed as a persona and user journey.** Leads with Jane as co-president of Hackville (role, team, goal), then a four-step journey marking where it breaks, then the two Hackville pain points. A new slide compares that profile with a team member at IBM, followed by the IBM pain point. Each pain point ends with an "I want…" line | One combined context slide; IBM pain point first | The audience can follow one person's situation, and two opposite seats (high authority and low stakes, low authority and high stakes) show the idea is not only for clubs | Checked in a browser preview; role details need Jane's confirmation |
| D-84 | 2026-12-15 | **Deck appendix rebuilt to skim, led by visuals.** Plain titles: Competitor analysis (logos, one finding each, linked source type, one takeaway), User flows (prototype screenshots), Design decisions for dependencies, workload and task status (challenge, rejected concept, final), Visual direction (references and why colour), Visual exploration (Lego to Scratch to final blocks), Constraints, Next steps. Rejected concepts are real captures of the exploration boards and earlier prototype | Sentence headings, text-only tables, one combined decisions slide | User: the appendix is for skimming, the headings read like AI, and decisions need visuals to make sense | Checked in a browser preview. Capterra and G2 findings come from search excerpts; no Reddit threads could be opened |
| D-85 | 2026-12-15 | **Each required flow now answers one pain point.** Create and manage a project ← teams' Sheets went out of date. View and update task status ← at IBM, a delay had no reason on it. Track progress and workload ← I saw someone behind but not what it affected, so I held off. One layout for all three: flow name, Problem, Design, then numbered visuals | Three feature slides followed by a separate slide listing the brief's three flows | User: the flows and pain points read as separate things; aligning them is more concise | Deck is 23 slides, from 24. The three-track stacks view now appears only in the appendix |
| D-86 | 2026-12-15 | **Explanatory subtext removed across the prototype.** Rule: cut text that explains how a feature works; keep real data (late dates, overlaps, reasons) and what an action will do (who gets messaged). Gone from: start, import, tool access, add task, people, team timeline, decision card, owner picker, task panel, dependencies, project details, share | Helper lines under most features | User: the design should not need explaining, and nobody reads subtext, so it is noise | Canvas prototype only. The Vercel site and the deck screenshots still show the old text |
| D-87 | 2026-12-15 | **Task sidebar rebuilt as one set of labelled, editable fields.** Co-president feedback: nobody could tell what was editable, and the description had no label. Now every row has the same label column and the same filled field: assignees, status, due, waits on, description, tracked by. Title and pieces of work are edited in place. A task has one owner plus any number of assignees; adding one uses the same free/busy picker as choosing an owner. Edits carry through to the board, people and timeline. Progress from a connected tool stays read-only, because it is counted, not typed. | Read-only panel with a few hidden controls; separate edit mode; several equal owners | User: as co-president I should be able to edit the entire task, and labels and styling should be consistent. One owner stays so it is clear who answers for the task | Canvas prototype only. The Vercel site and the deck screenshots still show the old panel |
| D-88 | 2026-12-15 | **Sidebar fields look like plain text until you hover.** At rest the panel reads as a summary. Hovering (or tabbing to) a field shows its fill and its control: dropdown arrow, calendar or ✕. Text actions (Add assignee, Add a piece, Link a tool) stay visible. On touch screens, which have no hover, the icons always show. | Always-filled fields (D-87); separate edit mode | User: liked how tools like Jira show a field is editable on hover, so the panel isn't always in editing mode | Canvas prototype only. Vercel site and deck screenshots still show the old panel |
| D-89 | 2026-12-15 | **Sidebar consolidated: each fact appears once.** Waits on merged into Dependencies, where you now add or remove them. Tracked by merged into Progress, because the tool is where the count comes from. The dark "behind pace" card and the "Moved 2 days later" note merged into Due. | Keep Waits on as a field and drop the blocks; keep the separate alert card | User: Waits on is the same as Dependencies. The blocks stayed because they also show which tasks come after | Canvas prototype only. Vercel site and deck screenshots still show the old panel |
| D-90 | 2026-12-15 | **A predicted late date shows what it is based on.** Under the date: the late task causing it, then the count from the connected tool, the time left, the file and when it was checked. Each step opens the task or source. | A tooltip; a separate explanation panel; showing only the predicted date | User asked how to show where a suggested delay comes from. People can check the reason before they act on it | Canvas prototype only. Vercel site and deck screenshots still show the old panel |
| D-91 | 2026-12-15 | **Tasks can be dragged between statuses on the board.** The target column gets a dashed outline, and anywhere in the column counts as a drop. Esc cancels, and a plain click still opens the task. Marking a task Done says which tasks can now start. A status change never alters a count that comes from a connected tool. | Changing status only in the sidebar | User: tasks should be draggable between statuses. The Status field in the sidebar stays for keyboard and touch | Canvas prototype only; mouse and pen only, not touch. Vercel site not updated |
| D-92 | 2026-12-15 | **Needs your attention: explored, not decided.** Rule: every item has an action, and anything without one stays out ("Build website moved" is a result of the late mockups, so it sits inside that request). Status tags replaced by a sentence and the person it's from. Four options on one board: one list, one at a time, building blocks, a column on the board. Suggested: one list. | Side-by-side cards (uneven with 3 items); notifications tab (hidden); the small bar on the timeline (easy to miss) | User: it needs more visual weight, should always be a full row, and each item should have an action on it | New canvas board only. The prototype keeps the current version until an option is picked |
| D-93 | 2026-12-15 | **Board cards simplified.** The "Auto · GitHub" tag is gone, since the tool already shows under Progress in the task sidebar. Names are now profile pictures, owner first, up to four and then "+1". Tags are left only for problems: Behind pace and Depends on. | Keep the names; show only the owner | User: the tool tag isn't needed on the card, and pictures instead of names | Names show on hover and are read out by screen readers. Canvas prototype only |
| D-94 | 2026-12-15 | **Needs your attention: leaning to A (one list), at the top of the page.** Seeing several items at once lets the user choose what to act on first. It takes a lot of space, but this is the most important information on the page and what we want acted on first, so it earns the top spot. | B, one at a time: looks good, but reads as a hero section, not something urgent, and the carousel hides the other items. C, building blocks: overuses the block motif. D, a column on the board: the nicest looking at that width, but it suggests the items can be dragged like tasks | User's review of the four options in D-92 | Open question, raised by D: should these simply be tasks assigned to the co-presidents (agree on something, close it, follow up with someone)? To settle before any design work |
| D-95 | 2026-12-15 | **Needs your attention is one list of decisions, kept separate from tasks (option A).** An item appears only if someone is stuck until you decide or step in. Now: Maya's request for 1 more week (Choose a plan / Decline) and Sponsor outreach running late (Message Lena / Move to Dec 25). Soonest due date first, three shown and then "Show more", gone when empty. Same list above the board and the timeline; it replaces the timeline's bottom bar and its separate decision panel. Every action has Undo. | Make them tasks for the co-presidents (the open question in D-94); keep the two cards with Moved / Behind pace tags | Approving something is never "In progress", it would get buried on the board, and it would skew workload and progress. Real work, like Confirm budget, stays a task. "Build website moved" is a result, so it shows inside Maya's request | Messaging someone removes the item; the message says it returns after 2 days with no reply, but the prototype doesn't act out the return. The "Ask Design" button was dropped. Canvas prototype only |
| D-96 | 2026-12-15 | **People table counts everyone assigned to a task, not only its owner.** Open, Done and Current work now match the faces on the board cards. Also fixed the table showing one blank row in the browser. | Count owners only | User spotted the empty table. Once filled, it showed Alex with no work while on Confirm budget, which would mislead anyone checking workload | Canvas prototype only |
| D-97 | 2026-12-15 | **People is its own view again, next to Timeline and Board (reverses that part of D-59).** Each person's current work is now a list of real tasks: click one to open it, with its due date and On track or "Likely N days late". Counts use the board's words: To do, In progress, Done. Only the line under the headings stays. | Keep it under the board; a separate page; rename Open to In progress | User: the breakdown sat below every task, and current work should be tied to a task, its due date and whether it's on track. A third view fits because it's the same tasks sorted by person. Open also counted tasks not started, so it became two columns | The view filter is hidden here. Timing uses the same prediction as the cards. Canvas prototype only |
| D-98 | 2026-12-15 | **Select anything on the page and ask TaskMaster about it, or have it act.** A select icon in the chat lets you click tasks, people, tracks and columns on any view. Each gets a number on the page and a matching chip in the message. Questions get answered; requests (dates, status, people, messages) change the plan straight away, and plan changes have Undo. Files can be attached. **Both sidebars now move the page over instead of covering it.** | Keep typing task names; a separate annotation mode with sticky notes; keep the overlay | User wanted to point at something and ask or act, which only works if the page stays visible beside the chat. Pointing is quicker than describing which task you mean | Replies are scripted from the project's data, not a live AI. Attached files show by name but aren't read. On phones the chat shrinks to the bottom while selecting. Canvas prototype only |
| D-99 | 2026-12-15 | **Chat opens without a greeting or divider line.** Just the suggestions and the message box. | Keep "Here's your draft. What should change?" | User: the text and line aren't needed. The suggestions already show what you can ask | The import message stays, because it says what was changed. Canvas prototype only |
| D-100 | 2026-12-15 | **Added an Overview view, which also covers the analytics bonus (it was parked in D-22).** Four parts: progress (tasks done, days to the event, done against what was due by now), tasks due each week, days to spare before each fixed date and the task that finishes last, and each team's tasks, timing and next due date. | A full analytics page; ranking people; a trend over time | The audit against the brief showed nothing gave a clear overview of project status and team performance. Every number comes from the same tasks and dates as the other views. No trend line, because the prototype has no real history to plot. No ranking of people (D-06) | Teams stay in a fixed order. Click a team to see its board, or a task to open it. The timeline is still the first view you land on. Canvas prototype only |
| D-101 | 2026-12-15 | **Removed the Fixed dates section from the Overview. One plain line in Progress replaces it:** "Build website will likely finish Jan 4, just 1 day before applications open." | Keep the section; reword it | I questioned whether the section was helpful. Its labels only made sense if you knew how the plan works, half of it said nothing was wrong, and the timeline already shows the same gap | The line shows only when a date has 2 days or less to spare, or will be missed. Click it to open the task. Changes D-100. Canvas prototype only |
| D-102 | 2026-12-15 | **"Needs your attention (2)" moved into the Overview, beside Progress, in place of "Tasks due each week".** It no longer shows on the timeline, board or people views. A red count on the Overview icon shows on every view instead. | Keep the panel above every view (D-95); keep the weekly chart | I didn't find the weekly chart helpful. Decisions belong next to progress, and the count means the other views keep their space without hiding that something is waiting | The count goes down as things are dealt with, and disappears at zero. Trade-off: choosing a plan no longer previews its effect on the timeline, because the two are on different views. Changes D-95 and D-100. Canvas prototype only |
| D-103 | 2026-12-15 | **Shared projects open on the Overview; drafts still open on the timeline.** | Always open on the timeline; always open on the Overview | Once work has started, the first questions are how it's going and what needs me. While setting up, the job is checking the draft plan, which is what the timeline is for | In the prototype, sharing a project and skipping ahead to week 9 both land on the Overview. Changes the last note in D-100. Canvas prototype only |
| D-104 | 2026-12-15 | **Removed "33 days to the event" from Progress.** | Keep both numbers | Progress now has one headline number, the tasks done, and the line below it names the date that is actually at risk | Changes D-100. Canvas prototype only |
| D-105 | 2026-12-15 | **The selected view shows its icon and name; the others are icons that show their name on hover.** | Icons only; icon and name on all four; icons that widen on hover | The switch used to change the layout of the same tasks. Now each view does a different job, so you need to know where you are and what each icon opens | The name appears under the icon, so the icons don't move while you aim at them. It also shows on keyboard focus. Touch screens have no hover, so there only the selected view is named. Canvas prototype only |
| D-106 | 2026-12-15 | **The profile button shows your illustrated face instead of the letter Y.** | Keep the letter | Everyone else in the project has an illustrated face, so yours should match | It's the same face already used for "You" on tasks and comments. Canvas prototype only |
| D-107 | 2026-12-15 | **Deck now shows the whole process, not just the result.** Added: four directions with three rejected, priorities, user flow map, lessons from the first clickable version, annotated timeline and Overview, visual system, measured accessibility, and the attention options (appendix). Competitor analysis moved into the main story with a "What works" column. Each flow step has a short "why" note | Keep the process in the appendix; draw wireframes after the fact (rejected: none were made, so the early clickable version is shown and labelled as that) | The recruiter framework asks for research, rejected ideas, iteration, accessibility and annotations. Known gaps stay visible: text on Design 4.3, Tech 4.3 and Sponsorship 3.9 is under 4.5:1, and Overview team links are 20px high | Deck |
| D-108 | 2026-12-15 | **"1 likely late" in the Teams table opens the late task.** If a team has more than one late task, the label opens the board showing that team. The label is now 24px high | A plain label (you had to work out which task it meant) | A warning should lead straight to the thing it warns about | Overview |
| D-109 | 2026-12-15 | **Wording pass with the no-ai-slop checklist.** Replaced the repeated "Why a X: Y" notes with plain sentences, removed "X, not Y" contrasts and neat closing lines, and untangled the problem statement. Six lines changed in the prototype | Rewriting every slide (rejected: most wording was already plain and personal) | The notes sounded like a formula and weakened the reasoning | Deck, prototype |
| D-110 | 2026-12-15 | **Deck reframed around three problems.** Teams can’t see how their work connects (flow 1), progress updates take time and aren’t accurate (flow 2), delays are noticed too late (flow 3). One slide introduces them with the photo, one matches each to its solution, and each flow opens with its problem. Journey, three pain point slides and problem statement removed; IBM comparison moved to the appendix | Keeping one slide per pain point (rejected: ten slides passed before the solution was explained) | The problem and solution were not clear enough, and the flow slides named different problems from the opening | Deck |
| D-111 | 2026-12-15 | **The How might we question covers all three problems.** "How might we show how teams’ work connects, keep progress accurate without extra updates, and catch delays early?" | Keeping the earlier question (rejected: it left out progress updates) | The question should lead straight into the three solutions | Deck |
| D-112 | 2026-12-15 | **All three flow slides share one layout.** Title at the top left, problem and solution below it in the same words as the solution slide, and the right side left open for a visual | Three annotated screenshots per flow (rejected: too much to read on one slide) | Repeating the same words and layout makes each flow easy to match to its problem | Deck |
| D-113 | 2026-12-15 | **The main prototype link opens the current prototype.** Selecting items for Ask TaskMaster and dragging board cards are also fixed in the hosted version | Keep the older prototype on the main link | The deck links there, so people were seeing a version without the four views or the select tool | Hosted prototype |
| D-114 | 2026-12-15 | **Removed the late-date warning from Progress on the Overview.** Progress now shows only the task counts, plus the line comparing done with due when no fixed date is tight | Keep the warning in both places (D-101) | I felt it wasn’t needed, because Needs your attention already covers it | Overview. If you decline Maya’s request, the delay still shows as “likely late” in the Teams table |
| D-115 | 2026-12-15 | **In the chat, only a new TaskMaster reply fades in.** Messages already there stay still, in both project setup and the side panel | Replay the fade on every click (how the hosted version behaved) | I noticed all the text disappearing and reappearing on every send. Movement should point to what’s new | Setup chat and Ask TaskMaster |
| D-116 | 2026-12-15 | **Timeline blocks only show the lines they have room for.** The title always stays, then the due date, then the owner, then a likely late date, then percent done. In a short block, a linked task loses its outline and becomes a dot and a name | Make short blocks taller. Shrink the text. Leave the last line cut off | I spotted text cut in half on short blocks. Block height means time, so the text has to adapt, and the rest is one click away | Timeline |
| D-117 | 2026-12-15 | **Key dates are closing blocks, not lines with floating labels.** Applications open, Ready by and Event are solid bars of the same height with the name and date inside. Applications open only spans the tracks or teams whose work leads to it | Make the three lines the same thickness and keep the labels. Draw Applications open across every track | I noticed the lines were uneven and the labels looked stuck on. In Scratch, a stack ends with a cap block: a notch on top, a flat bottom, nothing below. The bar also shows which work has to finish for that date | Timeline |
| D-118 | 2026-12-15 | **Each flow gets two slides, with one short screen recording on each:** create and manage, view and update, progress and workload. One line under each clip says what it shows | One slide with one long clip. One slide with two clips side by side. One clip per flow, which left out half of each flow | I noticed the first version showed editing a project but not creating one. One clip at a time is easier to follow and talk over | Deck, flow slides |
| D-119 | 2026-12-15 | **The Create clip shows every setup step ticking off, with no outlines drawn on top** | Starting zoomed in on single parts. Skipping the people and dates questions. A dark outline around the part to look at | I wanted it to be clear that TaskMaster needs a few details before it can build the plan. The outline looked like an ugly part of the product, not a highlight | Deck, flow slides |
| D-120 | 2026-12-15 | **When a date or owner changes on the timeline, blocks slide to their new place and every block that changed gets a lime outline that fades.** The chat reply also names who is affected and by how many days | Blocks jumping straight to the new size. A straight box around the block, which cut across the notches. A dark outline, which already means selected | I noticed it was hard to see what had changed. Outlining the affected blocks too shows how one team's date reaches another | Prototype, Timeline; deck, Manage clip |
| D-121 | 2026-12-15 | **A card dropped on the board glides into its slot, fills up, and gets the same lime outline as the timeline.** The other cards slide to make room | The card and everything around it jumping at once | The same kind of change should look the same in both views, so people learn it once | Prototype, Board; deck, Update clip |
| D-122 | 2026-12-15 | **Changes approved on the Overview are outlined the next time the timeline is opened,** once | Only outlining changes made while the timeline is open | A plan is approved on the Overview, so without this nothing on the timeline showed which blocks had moved | Prototype, Timeline; deck, Progress clip |
| D-123 | 2026-12-15 | **Each clip's still image shows its key moment,** such as the three plans in Progress | Using the first or last frame | PDFs and thumbnails can't play video, so the still has to make the point without it | Deck, slides 8 to 13 |
| D-124 | 2026-12-16 | **TaskMaster has a logo: two blocks locked together, in one colour.** It sits beside the name in the top bar and on the browser tab (replaces the "no logo" part of D-75) | A block with a face, in several colours and then one. A tick. Two blocks that make a T. A single plain block | It uses the timeline's own block shape, so it shows work connecting. One colour keeps it from looking like any one team | Prototype top bar, `logo/`, deck slides 1, 5 and 15 |
| D-125 | 2026-12-16 | **The deck cover is the title as a stack of locking blocks** | The plain dark cover. Two giant blocks clicking together. Blocks with faces | More playful, and it introduces the block idea before the timeline does. It matches the logo, which has no face | Deck, slide 1 |

---

## 8. Open questions
1. Product name (D-07): the user wants to rename "Relay". The new name is pending; rename it in the prototype, style board, deck and this doc when it's chosen.
2. How does linking a Sheet become progress? A small mapping step ("count rows where Status = Contacted, target 40") would make passive tracking credible (gap G5, §14).
3. Where does a member see their evidence card: in-app only, or also email? (Keep it simple: in-app.)

---

## 9. Time log (5h budget)
| Block | Planned | Actual | Notes |
|---|---|---|---|
| Research, concept, decisions | 1 h | | Done in this doc |
| Wireframes (3 screens) | 30 min | | |
| Hi-fi: Plan, Board + card + dependency, People | 2 h | | |
| Polish, annotations, export | 1 h | | |
| Deck assembly | 30 min | | |

---

## 10. Sources (competitive audit, 2026-12-13)
- Linear — Project updates (health: On track / At risk / Off track): https://linear.app/docs/project-updates
- Basecamp — Hill Charts: https://basecamp.com/hill-charts · Shape Up ch. 12: https://basecamp.com/shapeup/3.4-chapter-12
- Elezea — Tracking development uncertainty with Hill Charts: https://elezea.com/2018/04/tracking-development-uncertainty-with-hill-charts/
- The New Stack — Why developers hate Jira: https://thenewstack.io/why-developers-hate-jira-and-what-atlassian-is-doing-about-it/
- LinearB (DEV) — Jira is a microcosm of what's broken: https://dev.to/linearb_inc/jira-is-a-microcosm-of-what-s-broken-in-software-development-4lj3
- Atlassian Community — Jira time management thread: https://community.atlassian.com/forums/Agile-discussions/Jira-Time-Management-Fundamentally-Broken-Let-s-help-fix-it/td-p/1951259
- ONES — Reddit on Jira (competitor, biased): https://ones.com/de/blog/reddit-jira-pros-cons-scalability-integration-project-management/
- ClickUp — Notion scaling limits (competitor, biased): https://clickup.com/blog/notion-scaling-limitations/
- Capterra — Notion reviews: https://www.capterra.com/p/186596/Notion/reviews?page=22%5C
- G2 — Asana reviews: https://g2.com/products/asana/reviews?page=7 · Capterra — Asana: https://capterra.com/p/184581/Asana-PM/reviews/?page=6
- Capterra — monday.com reviews: https://www.capterra.com/p/147657/monday-com/reviews/?page=2 · monday.com review: https://www.capterra.com/resources/monday-com-review
- Asana — Running student organizations: https://help.asana.com/s/article/running-student-organizations
- BoosterHub — volunteer "link chaos" (vendor): https://boosterhub.com/blog/beyond-sign-up-genius-why-booster-clubs-need-integrated-volunteer-management
- Join It — student org management systems: https://joinit.com/blog/best-student-organization-management-system
- Korn Ferry — Player-coach tips: https://kornferry.com/insights/this-week-in-leadership/5-tips-to-pull-off-the-role-of-player-coach
- AMA — Deliberate delegation: https://www.amanet.org/articles/deliberate-delegation-when-to-say-no-and-when-to-let-go/

**Newer players (§1.2b):**
- Motion — Project manager: https://usemotion.com/project-manager · Geekflare review: https://geekflare.com/software/motion-review/ · ClickUp review (competitor): https://clickup.com/blog/motion-review/
- Reclaim acquired by Dropbox — TechCrunch: https://techcrunch.com/2024/08/22/dropbox-acquires-index-ventures-backed-ai-scheduling-tool-reclaim-ai
- Height shutdown — AlternativeTo: https://alternativeto.net/news/2025/3/height-project-management-tool-to-shut-down-by-september-2025 · Height 2.0 launch: https://www.businesswire.com/news/home/20241008197812/en
- AI-native PM startups (listicles): https://fabric.so/blog/ai-startups-redefining-teamwork · https://www.ppm.express/blog/10-best-ai-project-management-tools-in-2026 · https://www.seedtable.com/best-project-management-startups
- Range check-ins: https://www.range.co/product/check-ins · Async standup tools roundup: https://dev.to/pickuma/the-best-async-standup-tools-for-distributed-engineering-teams-in-2026-3m9a
- Tability — Check-ins: https://guides.tability.io/docs/tutorials/track-progress-with-check-ins · Net Confidence Score: https://www.tability.io/features/net-confidence-score · Weekly method: https://www.tability.io/okrs/run-the-week
- Sunsama — Daily planning basics: https://help.sunsama.com/docs/daily-planning-the-basics · Official guide: https://sunsama.com/blog/the-official-daily-planning-guide

---

## 11. Deck
Condensed, slide-ready content lives in `deck-content.md` (v4: three core ideas (AI baseline, passive tracking + evidence card, cross-team dependencies) + a simple People screen; other ideas parked on slide 9).

---

## 12. Idea bank (2026-12-13)

### 12.1 Ways to estimate time better (or need estimates less)
| # | Idea | One sentence | In the concept? |
|---|---|---|---|
| E1 | Outside view | Base the guess on how long similar past tasks *actually* took, not on how long this one feels. | Later (needs history) |
| E2 | Ranges, not points | Ask for best / likely / worst case so the uncertainty is visible instead of hidden in one date. | Maybe |
| E3 | Split "figuring out" from "doing" | Only commit to a date once the approach is known; before that, timebox the exploration. | Yes (milestone framing) |
| E4 | Break it down | Tasks longer than ~2 days hide unknowns, so split them until each piece is small enough to see. | Light (setup tip) |
| E5 | Fixed time, flexible scope | Decide how much time the work is *worth*, then cut scope to fit instead of letting the date slide. | Yes (milestone check) |
| E6 | Count throughput, not hours | Forecast from how many tasks a team actually finishes per week, which needs no per-task estimates. | Yes (team health) |
| E7 | Availability first | For volunteers, ask "how many hours do you have this week?" before "how long will this take?" | Yes (capacity) |
| E8 | Midpoint re-estimate | Ask the owner again halfway to the due date, when they know far more than at the start. | **Yes (core)** |
| E9 | Private calibration | Show each person, privately, how their past estimates compared to reality so they self-correct. | Later |
| E10 | Buffer at the milestone | Put slack on the milestone rather than padding every task, so it's visible and shared. | Yes |
| E11 | Treat waiting as time | Tasks that depend on another team or person get explicit waiting time added. | Light (dependency tag) |
| E12 | Pre-mortem | Before committing, ask "if this is late, what's the most likely reason?" to surface hidden risks. | Maybe (setup prompt) |
| E13 | Group estimate | Have 2–3 people estimate independently and compare; big disagreement signals hidden unknowns. | No (too heavy for volunteers) |
| E14 | AI as memory, not oracle | AI surfaces similar past tasks and their real durations rather than predicting a number. | Later |

### 12.2 When a lead should step in, and how
Response types: **Contribute** (do some of it) · **Follow up** (private conversation) · **Align** (get people on the same page) · **Redistribute** (hand off / bring someone in) · **Hold back** (don't intervene).

| # | Signal | Response | One sentence |
|---|---|---|---|
| S1 | Owner taps "need a hand" | Contribute / back up | Someone asked for help, so respond fast with a person, not a comment. |
| S2 | Milestone slipped twice | Follow up | Two slips is a pattern; ask privately what's changed (scope, time, clarity) before reassigning. |
| S3 | Past midpoint, no movement, no reply | Follow up (gentle) | Check in as a person ("how's it going?"), not as a takeover, because silence has many causes. |
| S4 | Blocked on another team for days | Align | Lead-to-lead conversation to unblock, since the owner usually can't fix a cross-team wait alone. |
| S5 | Rework or back-and-forth on the same task | Align | Repeated revisions mean people disagree on the goal, so realign on what "done" means. |
| S6 | Scope grows on a milestone | Align | When tasks keep being added, renegotiate scope or date explicitly instead of absorbing it. |
| S7 | Critical task, owner "stretched" | Redistribute (pair) | Add a second person *before* it's late when a single point of failure is overloaded. |
| S8 | Owner goes "away" | Redistribute | Availability changed, so hand off without blame and note who picks it up. |
| S9 | Member says "I have time" and gets nothing for a week | Redistribute (delegate) | Unused offers of help are the cheapest capacity, and ignoring them loses volunteers. |
| S10 | Close to deadline, "getting tight," lead has the skills and time | Contribute | Step in directly when it's urgent and you can do it faster than you can explain it. |
| S11 | Lead's own workload over their availability | Redistribute (lead's work) | The lead should hand off *their own* tasks before stepping into anyone else's. |
| S12 | All green, deadline near, little done | Follow up | "Everything's fine" with no finished work is a warning sign, so ask what's left. |
| S13 | Same team struggles repeatedly | Follow up (with the team lead) | A recurring pattern points to role fit, training or support, which needs a private conversation. |
| S14 | New member joins | Contribute (pair) | Pair them with someone on a real task early so they gain ownership instead of waiting. |
| S15 | One slip with a reason given, otherwise on track | Hold back | Trust the owner; stepping in here signals distrust and kills ownership. |
| S16 | Quiet but making progress | Hold back | Low chatter isn't a problem; progress is the signal that matters. |

---

## 13. Concept critique (2026-12-13) `[HISTORY — fixes applied in v2–v4]`

### Weaknesses
| # | Weakness | Why it matters |
|---|---|---|
| W1 | Too many ideas (AI plan, integrations, agent, attention queue, midpoint check, team health, player-coach) | A reviewer can't name the one idea; dilutes the story and the 5-hour budget |
| W2 | The value lives in things a static mockup can't show (AI, integrations, background agent) | The actual screens may look ordinary |
| W3 | "Members never open Relay" vs a brief that is a dashboard | The dashboard can look thin if most of the value happens in chat |
| W4 | Each piece exists somewhere (Tability/Linear check-ins, AI plan generators, burn-up projections) | "The combination is new" is a fragile claim |
| W5 | Integrations require setup | Contradicts "low friction," especially for volunteers |
| W6 | Watching Sheets and GitHub activity | Reopens the surveillance concern |
| W7 | Evidence is one person's experience | No user validation |

### Where it misaligns with the brief
| Brief says | Risk | Fix |
|---|---|---|
| "Manage projects" (plural) | Concept is built around one event | Add a projects list / switcher |
| Flow 1 "create **and manage**" | AI brain dump covers create only | Show editing details, deadlines and team assignments |
| Flow 2 "view and update task status" | Board pushed one click down; members update via chat | Design the board at hi-fi as a first-class screen |
| Flow 3 "track team **members'** progress" | The "no scores" stance could read as hiding individuals | Show per-person progress and load, without ranking |
| "Comprehensive", "complex projects", "scalable" | Deliberately narrow tool | Call it "focused" explicitly; show filters and scale (more teams, projects) |
| "Team performance" | Reframed as health | Still show team on-time rate and completion |
| "Web-based dashboard" | Agent/chat parts are off-brief | Keep them as annotations, not screens |
| Revolut: "simple, clean, effective" | The concept is complex | One hero idea, everything else in support |

### Recommended fixes
1. **One hero idea:** find out sooner (midpoint check + attention queue). AI plan = how flow 1 starts; agent and integrations = one annotated slide.
2. **Make the required flows solid and conventional:** projects list, board, people view, project settings.
3. **Show "performance" on purpose:** team-level completion and on-time rate; per-person load with no ranking.
4. **Cheap validation:** one or two 15-minute chats (e.g. your co-president, a startup friend), or label the claims as assumptions.

**AI planning and forecasting (§1.2c):**
- Asana AI project plan: https://asana.com/templates/ai-project-plan
- ClickUp AI project plan / timeline generator: https://clickup.com/p/features/ai/project-plan-generator · https://clickup.com/p/features/ai/project-timeline-generator
- Linear project graph (projected completion): https://linear.app/docs/project-graph
- LinearB project forecast: https://linearb.helpdocs.io/article/fi3vb3llqd-project-forecast · https://linearb.io/project-delivery-tracker/
- Jellyfish delivery predictability: https://jellyfish.co/blog/when-is-it-going-to-ship-how-we-engineered-a-delivery-predictability-scoring-model/
- Plandek: https://plandek.com/landing/deliver/
- Forecast.app: https://www.forecast.app/control-projects-resources-budget-ai
- Atlassian Rovo progress tracker: https://www.atlassian.com/software/rovo/use-cases/progress-tracker · Jira AI: https://www.atlassian.com/software/jira/ai

---

## 14. Gap check against the brief (deck v3, 2026-12-13) `[HISTORY — G1, G3 resolved in v4; G5 still open; parked items no longer apply]`

### Must fix (the brief asks for these)
| # | Gap | Brief wording | Fix |
|---|---|---|---|
| G1 | Team assignments aren't shown in the create flow (now: owner picker, team leads, D-43) | "team assignments" | After the AI draft: assign a lead per workstream and owners per task (AI can suggest; the lead confirms) |
| G2 | Ranges could read as "no deadlines" | "deadlines" | Two kinds of date: **fixed deadlines** (event day, YC due date) as hard lines; **estimated milestones** as ranges inside them |
| G3 | Dependencies between teams dropped in v3 | "complex projects", "scalable" | Show "waiting on Sponsorship" links on the timeline and cards; the AI draft suggests cross-team syncs |
| G4 | No member view: where does an evidence card actually appear? | "track members' progress" (from the member side) | A "My work" view + notifications (in-app, with optional email/Slack) |
| G5 | Linking a tool isn't designed: how does a Sheet become progress? | (credibility of Track) | A small mapping step: choose the Sheet and column, then "count rows where Status = Contacted," target 40 |

### Should cover (shows maturity, small effort)
| # | Gap | Fix |
|---|---|---|
| G6 | No-integration state | Manual status works; the timeline shows "not linked" instead of a guess |
| G7 | AI draft states | Loading, "not enough info, add team size" prompt, regenerate a section |
| G8 | Privacy and consent | Members see which of their tools are linked and what Relay reads; owner-first stated in settings |
| G9 | Where hours come from | Members set their weekly hours when they join; editable any time |
| G10 | Adding and editing tasks | Quick add on the board and in the side panel (done in D-43: Add task in To do) |

### Scope warning
8 hi-fi screens + 2 signature visuals + states is more than the remaining time allows. Suggested hi-fi priority:
1. Create (AI baseline + assignments)
2. Timeline (baseline vs actual, with deadlines and dependencies)
3. Evidence card (+ member "My work")
4. Board
5. People

Projects list, settings, Home and Health can be mid-fi or a single combined slide.

---

## 15. Concept evolution (for the iteration slides)

| Version | Core idea | What changed it |
|---|---|---|
| **v0 — starting point** | A coordination workspace for volunteer-led orgs: shared awareness of progress, uncertainty and capacity | Original thinking from the club and IBM |
| **v1 — player-coach** | Built for the lead who is also doing the work; attention queue; step in / hand off / back up | Competitive audit: uncertainty signals and workload views already exist; nobody modelled the lead who also does the work |
| **v2 — find out sooner** | Timed midpoint check-ins feed the attention queue | Insight: estimates are unreliable even for the person doing the work (club, Intuit rollovers, planning fallacy). Player-coach felt too narrow |
| **v3 — Plan → Track → Adjust** | AI baseline plan; passive tracking from integrations; evidence-based nudges | User's own framing: AI as an experienced partner for first-timers; timed check-ins would be ignored without evidence |
| **v4 — focused** | Three core ideas: AI baseline, passive tracking + evidence card, cross-team dependencies; People kept simple | Too many small features hid the core idea and didn't fit the time |

**Story for the deck:** I started from my own frustration, tested it against existing tools, found my first angle was already covered, and moved to where the real gap was. Then I cut features until each idea had a clear job.

---

## 16. Clickable prototype (2026-12-14)
**Link (private):** https://claude.ai/artifact/PU9yWWGHd2DBRCDnyQ3ErN · source copy: `relay-prototype.dc.html`

**Flow covered (v6, D-28):**
1. **Start:** a centered prompt box with attached files, and "Set it up yourself" or "Import a project" below.
2. **Setup (Flow 1):** the chat is the main area, with a wizard rail of 6 steps (the last is "Review workspace"). Relay asks follow-ups, shows an inline tool-permission card, then offers **Open workspace** inside the chat.
3. **Draft workspace:** the same conversation moves to the right panel over the board ("Draft · only you can see this"). Edit directly or ask Relay (move a date, change hours, add a task). The panel can be closed and reopened with "Ask Relay."
4. **Share with team** (top right) → confirmation ("12 people will get a message…") → the project is live at week 1. A prototype toggle skips to **week 9** (Flow 2 tracking: attention strip, evidence cards, dependencies, helpers, Ask Relay questions).
5. **Timeline (Flow 3, D-29/D-30/D-36):** per team, a stack of bricks per week over 13 weeks. Four bricks = the hours the team said it has, marked by an ink line; bricks above it are hatched ink. Past weeks are solid, coming weeks are tinted, and "Today" is highlighted. Week tooltips list hours and tasks. Teams expand into task bars (filled by status); a bar opens the task panel.
6. **People (Flow 3):** grouped by team, load against stated hours, no ranking.

**Styling (D-36):** the whole prototype uses the Building blocks system (§4). The style board sits next to it on the canvas (`relay-style.dc.html`).

**Prototype choices:** a toggle on the board skips from week 1 to week 9 to show tracking; all data is illustrative. The parked lead-only buffer and team-health bonus are not in it; a row of team bricks (filled by % done) gives a light status overview.
