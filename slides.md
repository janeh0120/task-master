# TaskMaster — project management case study

Edit this file. It is the deck exported from Claude Design (`TaskMaster project management case study.html`), plus an appendix of work that is not on those slides yet.

The deck is 13 slides. The story is one delay moving through a plan. The appendix holds the competitive audit, the user flows, and the design decisions from the earlier outline, so that material can sit at the end of the deck instead of in the main sequence.

---

## The deck

### 1 — Title

Revolut Product Design Challenge
Web Task 1: Project Management Dashboard

### 2 — Where this comes from

I ran into this while co-running Hackville, and again on a large team at IBM. In both places, one team’s work was waiting on another team’s work, and the plan never quite showed that.

Visual: a photo of the hackathon, a photo of the team, a photo of the planning docs.

### 3 — At IBM, the delay had no reason on it

When another team slipped, our work stopped with it. We could see that we were stuck. What we could not see was which piece of their work we were waiting on, so the conversation turned into whose fault it was.

### 4 — At the hackathon, the plan lived in a Sheet nobody kept up

As co-presidents we set the deadlines, then gave every team its own Sheet to plan in. Filling that in was a separate job from doing the work, so some teams let it go, and the plan we were reading was already out of date.

### 5 — I could see someone was behind, and I still waited

Even when I knew a person had fallen behind, I held off. I did not yet know whether their slip would move the date the rest of us were counting on, so I had no clear moment to step in.

### 6 — The problem

Put those together and the pattern is the same. Teams depend on each other’s work, and the plan only shows how one delay reaches the rest of it once there is no time left to change course.

### 7 — The question

So the question I designed around is a practical one. How can a lead see the way work connects across teams, early enough to do something about a delay?

### 8 — TaskMaster

TaskMaster is that plan. A delay stays attached to the work it is waiting on, and the dates that cannot move tell the lead how much room is left to decide.

### 9 — A delay stays attached to the work it is waiting on

Each track is a stack, so you can read what a piece of work is sitting on.

Brand and promotion starts on Oct 19 with brand guidelines and Discord events, then waits for sponsor logos. Website starts once the brand guidelines are done. Maya’s mockups are at 6 of 10 screens in Figma, so they look likely to land on Dec 20. Build website is waiting on those mockups, and it also needs hosting, so Arjun’s date moves from Jan 2 to Jan 4, with that reason written on the block. Sponsorship runs alongside them: the deck, then outreach, then the logos the other track is waiting for.

### 10 — Leads split the blocks in the same plan

The co-presidents set those blocks. A lead then breaks a block into pieces for their own team, in the same plan, so the detail does not go off into a separate Sheet.

In the team view, Lena takes the tech companies and the follow-ups, while Tom covers local businesses over the same stretch. Tom collects the logo files and hands them to Maya, who checks the formats.

When Lena adds a piece to Collect sponsor logos, “Print-ready logo pack,” she can see who is free on those dates. Noah is free. Arjun is on Layout and styles until Dec 27, which overlaps the new piece by three days. She can cancel, or add it anyway.

### 11 — The fixed dates tell you when to decide

Some dates cannot move. Applications open on Jan 5, and the gap in front of that date is what shrinks when the work slips.

Today, mockups are still likely Dec 20 and Build website is likely Jan 4, which leaves one day before applications open. If Design takes the extra week they are asking for, Build website ends on Jan 9 and the plan is four days late. The lead sees that before saying yes, and can move Applications open to Jan 12, keep Jan 5 and give Tech eight days, or cut the site down to a holding page. They can approve the request, or ask Design first.

### 12 — The brief still asks for three flows

That decision is the heart of it. The same workspace also covers the three flows in the brief.

Creating the project means setting the tracks, the blocks, and the dates that cannot move, then letting each lead split their blocks into pieces. Status is updated on the board, or by the tools already connected, which count the work as it happens. Workload is the team view: you can see who is free, and who would overlap, before you assign a piece.

### 13 — Close

Those three moments are in the prototype.

[link to the shared prototype]

---

## Appendix

These sections are for the end of the deck. They are the research, the flows, and the decisions behind the 13 slides, and they are not on those slides yet. Names, dates, and numbers are illustrative.

### Competitive audit

I looked at the tools a team would already reach for. Most of them can hold a plan, and most of them still ask someone to type the status in.

| | Plan | Track | What I kept running into |
|---|---|---|---|
| Jira, Notion, monday | Someone builds it by hand | Someone updates it by hand | Reviews describe the updating as too much admin |
| Asana AI, ClickUp Brain | An AI draft from what you type | Still manual after that | The draft organises your prompt. It does not bring in experience from outside the prompt |
| Linear, LinearB, Rovo | Someone builds it by hand | Pulled from Jira and Git | Useful for software work, and the report goes up to a manager |

What I wanted from that was narrower. A first-time lead should get a starting plan that knows how this kind of project usually goes. Tracking should cover work that lives in a Sheet, not only in a repo. And when something is behind, the person doing the work should see the evidence before anyone else is told.

This is desk research from public reviews and docs. A few of the sources sell a competing product.

### User flows

The slides show the plan, the split, and the decision in front of a fixed date. These are the longer paths around that.

**Create.** You describe the project and attach last year’s plan. TaskMaster asks what is still missing, first the people and how to reach them, then the dates and hours, then what is waiting on what else, and a short list of steps sits beside the chat so you can see where you are. Connecting Sheets, GitHub, or Figma is offered and can be skipped. When there is enough to build from, you open the workspace. It stays a draft that only you can see. You can change it on the board or by asking in the panel, and when you share it, each person hears what they own.

**Track.** If a Sheet or a repo is connected, the cards move as the work does. You can still set a status by hand. When the pace slips, the owner gets a card that shows the evidence, and they can say they are still on track, move the date, or ask for help.

**Dependencies.** Opening Build website shows Website mockups inside it, with who owns it, where it stands, and when it is now likely to land. If the mockups slip, Build website’s date moves with them, and the card says so.

**Workload.** Grouping the plan by team shows who is free on the dates you are about to assign, and who would overlap. The People view lists each person’s tasks against the hours they said they have, without ranking anyone.

**Manage.** The same panel stays available after setup. Telling it that Lena can only give three hours a week updates the board and tells you what else moved.

### Design decisions

Three rules held the rest of the work. The first plan is a draft the team edits. A message only goes out when there is evidence behind it. And the thing on screen is a fact, such as “12 of 40 contacted,” rather than a judgment of the person.

A few directions looked right and then fell away. A board you fill in by hand is what the existing tools already are, and someone still has to update it. A reminder on a timer has nothing behind it, so people learn to ignore it. Predicting a duration for every task sounds precise and is not, so the plan shows the assumption instead. Scoring people on activity treats a quiet week as a verdict, and that is a good way to lose the team’s trust.

The design moved three times before it settled. Reminders on a schedule became a note that only appears when the linked work shows a slip, with the numbers on the card. Setup started as one text box, then a guided chat, then a chat running beside a board that was filling in at the same time. That last version asked you to watch two things at once. What stayed is a prompt, then the chat with its list of steps, then a draft you open when you are ready, with the conversation in a side panel, and a separate step to share it. Visually, the first versions used a blue accent, orange for warnings, dashed lines for status, and a glow anywhere the assistant had touched. Those came out. Team colour, a fill that grows as the work does, and ink for anything that needs a look were enough, and the brick shape is reserved for a task sitting on another task.

The colours follow from that. Six flat colours, one for each team, and they are not reused for alerts. Behind pace and over capacity are ink. A light tint is planned, the block fills while the work is in progress, and a solid block is done. The figure you need, like 6 of 10, sits on a lime highlight. Co-presidents use the ink colour for their tab and a stone colour for their fills, so ink on a block still means something needs attention.

Headings are Fraunces, the interface is Inter, and tags and numbers are IBM Plex Mono. The frame is 1440 wide, on a 12-column grid, with 8 pt spacing. A status is always the fill and a word. Targets are at least 24 px.

A few ideas stayed off the board so the delay would stay easy to see. A buffer only the lead can see, a queue of things needing attention on the home screen, sending nudges through Slack or Discord, and a view of team health would each be useful. Side by side they buried the thing the deck is about, which is seeing a delay early enough to decide.

If the deck needs a last word on what this does not do: activity in a tool is not the same as the work moving forward, so the owner confirms before anyone else is brought in. Connecting a Sheet or a repo takes setup, and without it the status stays manual. The first plan can be wrong, which is why the assumptions stay visible and the dates can be edited. The load on the timeline is what was planned, not hours that were measured. The things I would want to learn from people using it are whether a first-time lead trusts that first plan, whether talking through setup is actually faster than a form, whether the evidence cards get a response, and whether the team spends less time in status meetings.
