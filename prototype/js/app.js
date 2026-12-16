class Component extends DCLogic {
  constructor(...args) {
    super(...args);
    this.state = {
      step: 'start', origin: 'ai', managing: false, manualFilled: false,
      importPick: 'sheet', tab: 'timeline', sel: null, toast: '', undo: null, dismissed: {}, helped: {}, nudged: {}, needAll: false, tlNo: false,
      conn: { sheets: false, github: false, figma: false, chat: false },
      chatTurn: 0, chatLog: [], composer: this.samples()[0], files: ['timeline', 'sheet'], edits: {}, upd: {}, banner: '',
      askOpen: false, picking: false, askPicks: [], askFiles: [], askLog: [], askComposer: '', asked: {}, tlOpen: {}, tlView: 'plan', tlZoom: 'Week', tlRipple: false, tlOpt: 0, tlDone: '', tlMoved: {}, ownerOpen: null, ownerAsk: null, pf: null, appsDay: 78, week9: false, shared: false, shareOpen: false,
      people: this.seedPeople(),
      tasks: this.seedTasks(), pieces: this.seedPieces(), comments: {}, cDraft: '', addOpen: false, nt: { title: '', owner: 'You', due: '' }, newN: 0,
      detailsOpen: false, proj: { name: 'Hackathon 2027', event: 'Jan 16–17, 2027', ready: 'Jan 12, 2027', goal: 'A 2-day hackathon for about 300 hackers. Raise $15k from sponsors on top of $5k from the school.' }, pd: null,
      leads: { 'Co-presidents': 'You', Design: 'Maya', Tech: 'Arjun', Sponsorship: 'Lena', Logistics: 'Sam', Social: 'Priya' }
    };
  }
  samples() {
    return [
      "We're running a hackathon on Jan 16–17, 2027, for about 300 hackers. Two co-presidents plus five teams: Design, Tech, Sponsorship, Logistics and Social. Budget: a $15k sponsorship goal and $5k from the school. Attached: last year's timeline and our sponsor outreach sheet.",
      "Co-presidents: me (you@club.example) and Alex (alex@club.example).\nDesign: Maya (lead, Discord @maya), Noah (@noah).\nTech: Arjun (lead, arjun@club.example), Chen and Ola, both on Discord.\nSponsorship: Lena (lead, lena@club.example), Tom (@tom).\nLogistics: Sam (lead, @sam).\nSocial: Priya (lead, @priya), Kai (@kai).",
      "Those dates work.",
      "Tech can't build the site until Design's mockups are done. Social needs sponsor logos before the launch posts. The venue booking needs the school's event approval from the Student Life office."
    ];
  }
  replies() {
    return [
      "From your description and last year's timeline, I drafted 13 tasks across 6 teams. They're on the board now, without owners or dates yet.\n\nWho's on each team? For each person: name, role, and the best way to reach them (email, Slack or Discord).",
      "Got it: 12 people. I gave every task an owner based on their team and role. Check the board.\n\nNext, dates. From last year's timeline I suggest:\n• Budget confirmed: Dec 16\n• Website mockups: Dec 18\n• Sponsor outreach done: Dec 20\n• Website live: Jan 2\n• Launch posts: Jan 4\n\nWhat should change?",
      "Dates are on the board. Does any team depend on another, or on someone outside the club, like the school, the venue or a sponsor?",
      "Linked 3 dependencies.\n\nWant me to track progress from these tools? You can skip this."
    ];
  }
  avatar(name) {
    const A = { You: ['#EBD8F7', '#F1C7A5', '#2B1D14', 'long'], Alex: ['#D6DFF5', '#8D5A3B', '#4A4036', 'short'], Maya: ['#EBD8F7', '#E8B48F', '#5A3420', 'bun'],
      Noah: ['#EBD8F7', '#F3D2B8', '#B9782F', 'short'], Arjun: ['#D6DFF5', '#A56B45', '#4A4036', 'short'], Chen: ['#D6DFF5', '#EFCFA8', '#4A4036', 'bun'],
      Ola: ['#D6DFF5', '#6B4129', '#4A4036', 'curly'], Lena: ['#FFCFBC', '#F6D5BD', '#C9933A', 'long'], Tom: ['#FFCFBC', '#E9B892', '#6B3E22', 'short'],
      Sam: ['#B2F0DA', '#C68A62', '#2B1D14', 'curly'], Priya: ['#F7FEC4', '#B9784F', '#4A4036', 'long'], Kai: ['#F7FEC4', '#F0C9A6', '#3A2A1E', 'short'] };
    if (name === 'TaskMaster') {
      const sv = "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><rect width='64' height='64' fill='#4A4036'/><text x='32' y='43' text-anchor='middle' font-family='Georgia, serif' font-size='32' fill='#F4F1EA'>T</text></svg>";
      return 'data:image/svg+xml;utf8,' + encodeURIComponent(sv);
    }
    const [bg, skin, hair, style] = A[name] || ['#EFEAE0', '#E8B48F', '#3A2A1E', 'short'];
    const top = "<path d='M19.5 28c0-9.5 5.5-15 12.5-15s12.5 5.5 12.5 15c-3-5.5-7.5-8-12.5-8s-9.5 2.5-12.5 8z' fill='" + hair + "'/>";
    const back = style === 'long' ? "<path d='M17 30c0-12 6.5-19 15-19s15 7 15 19v22H17z' fill='" + hair + "'/>" : '';
    const extra = style === 'bun' ? "<circle cx='32' cy='12' r='5.5' fill='" + hair + "'/>" : style === 'curly' ? [[21, 22], [25, 16.5], [32, 14], [39, 16.5], [43, 22]].map(([x, y]) => "<circle cx='" + x + "' cy='" + y + "' r='5.5' fill='" + hair + "'/>").join('') : '';
    const sv = "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><rect width='64' height='64' fill='" + bg + "'/>" + back +
      "<path d='M11 64c2-11 10-17 21-17s19 6 21 17z' fill='#4A4036'/><rect x='28' y='37' width='8' height='11' rx='3' fill='" + skin + "'/><circle cx='32' cy='28' r='12' fill='" + skin + "'/>" + extra + top +
      "<circle cx='27.5' cy='29.5' r='1.3' fill='#4A4036'/><circle cx='36.5' cy='29.5' r='1.3' fill='#4A4036'/><path d='M28.5 34c2 1.6 5 1.6 7 0' stroke='#4A4036' stroke-width='1.2' fill='none' stroke-linecap='round'/></svg>";
    return 'data:image/svg+xml;utf8,' + encodeURIComponent(sv);
  }
  logo(k) {
    const L = {
      sheets: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'><path d='M5 1.5h9.5L20 7v14a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 21V3a1.5 1.5 0 0 1 1-1.5z' fill='#0F9D58'/><path d='M14.5 1.5V7H20z' fill='#87CEAC'/><rect x='7.5' y='10.5' width='9' height='8' rx='.5' fill='#fff'/><path d='M7.5 13.2h9M7.5 15.8h9M11 10.5v8' stroke='#0F9D58' stroke-width='1'/></svg>",
      github: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'><path fill='#4A4036' d='M12 .3a12 12 0 0 0-3.8 23.38c.6.12.83-.26.83-.57l-.02-2.04c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49 1 .11-.78.42-1.31.76-1.6-2.67-.3-5.47-1.34-5.47-5.94 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18a4.65 4.65 0 0 1 1.23 3.22c0 4.61-2.8 5.63-5.48 5.92.43.37.81 1.1.81 2.22l-.01 3.29c0 .32.21.69.82.57A12 12 0 0 0 12 .3'/></svg>",
      figma: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 38 57'><path d='M0 9.5A9.5 9.5 0 0 1 9.5 0H19v19H9.5A9.5 9.5 0 0 1 0 9.5z' fill='#F24E1E'/><path d='M19 0h9.5a9.5 9.5 0 0 1 0 19H19z' fill='#FF7262'/><path d='M0 28.5A9.5 9.5 0 0 1 9.5 19H19v19H9.5A9.5 9.5 0 0 1 0 28.5z' fill='#A259FF'/><circle cx='28.5' cy='28.5' r='9.5' fill='#1ABCFE'/><path d='M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0z' fill='#0ACF83'/></svg>",
      chat: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'><rect width='24' height='24' rx='6' fill='#5865F2'/><path d='M17.3 7.2a12.6 12.6 0 0 0-3.2-1l-.4.8a11.7 11.7 0 0 0-3.4 0l-.4-.8a12.6 12.6 0 0 0-3.2 1C4.7 10.2 4.2 13.1 4.4 16a12.8 12.8 0 0 0 3.9 2l.8-1.3c-.5-.2-.9-.4-1.3-.7l.3-.2a9 9 0 0 0 7.8 0l.3.2c-.4.3-.8.5-1.3.7l.8 1.3a12.8 12.8 0 0 0 3.9-2c.3-3.4-.5-6.2-2.3-8.8zM9.6 14.3c-.8 0-1.4-.7-1.4-1.6s.6-1.6 1.4-1.6 1.4.7 1.4 1.6-.6 1.6-1.4 1.6zm4.8 0c-.8 0-1.4-.7-1.4-1.6s.6-1.6 1.4-1.6 1.4.7 1.4 1.6-.6 1.6-1.4 1.6z' fill='#fff'/></svg>"
    };
    return L[k] ? 'data:image/svg+xml;utf8,' + encodeURIComponent(L[k]) : '';
  }
  taskInfo() {
    return {
      mock: ['Design the 10 website screens (home, schedule, FAQ, sponsors, apply) so Tech can build the site.', 'figma', 'Fi', 'Figma', 'Website file · counts frames marked "Ready for dev" (10 planned)'],
      brand: ['Logo, colours and type for the event, used by Design, Social and the sponsor deck.', 'figma', 'Fi', 'Figma', 'Brand file · pages marked Final'],
      build: ['Build and launch the event website from the approved mockups.', 'github', 'GH', 'GitHub', 'hackathon-website · merged pull requests linked to this task'],
      apps: ['The hacker application form and the confirmation emails.', 'github', 'GH', 'GitHub', 'hackathon-website · merged pull requests linked to this task'],
      host: ['Domain, hosting and deploys for the website.', 'github', 'GH', 'GitHub', 'hackathon-website · deploy status'],
      outreach: ['Contact 40 companies from the sponsor list to reach the $15k goal.', 'sheets', 'GS', 'Google Sheets', 'Sponsor outreach · counts rows where Status = "Contacted" (target 40)'],
      logos: ['Collect logo files from confirmed sponsors for the website and launch posts.', 'sheets', 'GS', 'Google Sheets', 'Sponsor outreach · "Logo received" column'],
      deck: ['The sponsorship deck with tiers and benefits.', '', '', '', ''],
      venue: ['Book the venue for Jan 16–17, after the school approves the event.', '', '', '', ''],
      catering: ['Get three catering quotes for 300 people over two days.', '', '', '', ''],
      posts: ['Announce the event on Instagram and Discord, with sponsor logos.', '', '', '', ''],
      discord: ['Set up Discord events for workshops and team matching.', '', '', '', ''],
      budget: ['Confirm the $5k school contribution and the spending rules.', '', '', '', ''],
      judges: ['Invite 6 judges from local companies and faculty.', '', '', '', '']
    };
  }
  seedComments() {
    return {
      outreach: [{ who: 'You', when: '2 days ago', text: '@Lena how is outreach going? Anything blocking you?' }, { who: 'Lena', when: '1 day ago', text: "Waiting on replies from 6 companies. I'll follow up on Thursday." }],
      mock: [{ who: 'Arjun', when: '3 days ago', text: '@Maya any ETA on the homepage frames? I can start the layout from those.' }]
    };
  }
  seedPeople() {
    return [
      ['You', 'Co-presidents', 'Co-president', 'you@club.example', 10], ['Alex', 'Co-presidents', 'Co-president', 'alex@club.example', 10],
      ['Maya', 'Design', 'Design lead', 'Discord @maya', 6], ['Noah', 'Design', 'Designer', 'Discord @noah', 4],
      ['Arjun', 'Tech', 'Tech lead', 'arjun@club.example', 6], ['Chen', 'Tech', 'Developer', 'Discord @chen', 5], ['Ola', 'Tech', 'Developer', 'Discord @ola', 5],
      ['Lena', 'Sponsorship', 'Sponsorship lead', 'lena@club.example', 5], ['Tom', 'Sponsorship', 'Sponsorship', 'Discord @tom', 3],
      ['Sam', 'Logistics', 'Logistics lead', 'Discord @sam', 4],
      ['Priya', 'Social', 'Social lead', 'Discord @priya', 5], ['Kai', 'Social', 'Social', 'Discord @kai', 3]
    ].map(([name, team, role, contact, hrs]) => ({ name, team, role, contact, hrs }));
  }
  planEdits() {
    return [
      { id: 'e1', label: 'Move Website mockups to Dec 15', reply: 'Done. Website mockups is now due Dec 15. Build website (Tech) waits on it, so Arjun gets 3 more days. Nothing else moves.', banner: 'Moved Website mockups to Dec 15.',
        apply: (st) => ({ tasks: st.tasks.map(t => t.id === 'mock' ? Object.assign({}, t, { target: 'Dec 15' }) : t), upd: Object.assign({}, st.upd, { mock: true }) }) },
      { id: 'e2', label: 'Give Sponsor logos to Lena', reply: 'Done. Lena now owns Collect sponsor logos, and Tom was notified. Launch campaign posts (Social) still waits on it.', banner: 'Reassigned Collect sponsor logos to Lena.',
        apply: (st) => ({ tasks: st.tasks.map(t => t.id === 'logos' ? Object.assign({}, t, { owner: 'Lena' }) : t), upd: Object.assign({}, st.upd, { logos: true }) }) },
      { id: 'e3', label: 'Add a task: invite judges by Jan 8', reply: 'Added “Invite judges” for Jan 8. I gave it to Alex, who runs the judging.', banner: 'Added Invite judges, owned by Alex.',
        apply: (st) => ({ upd: Object.assign({}, st.upd, { judges: true }) }) }
    ];
  }
  asks() {
    return [
      { id: 'a1', label: 'Why did Build website move?', reply: "Build website waits on Website mockups (Design). Only 6 of 10 screens are marked Ready in Figma with 4 days left, so mockups will likely be done Dec 20, and Build website moves to Jan 4. That leaves 1 day before applications open, down from 3.\n\nI nudged Maya yesterday. I didn't nudge Arjun, because Build website can't start until the mockups are done." },
      { id: 'a2', label: "What's waiting on another team?", reply: "Two tasks are waiting on another team:\n• Build website (Tech) waits on Website mockups (Design)\n• Launch campaign posts (Social) wait on Collect sponsor logos (Sponsorship)\n\nWebsite mockups is behind pace, so Build website will likely be late too." },
      { id: 'a3', label: 'Draft an update for the co-presidents', reply: "Draft update:\n• 4 of 13 tasks done; most teams on pace\n• Behind: Sponsor outreach (12 of 40 contacted), Website mockups (6 of 10 screens)\n• Moved: Build website, 2 days, waiting on mockups\n• Open question: Lena hasn't replied to her nudge from 3 days ago\n\nWant me to send it to Alex?" }
    ];
  }
  seedTasks() {
    const t = (id, title, team, owner, status, target, projected, pct, source, hours, extra) => Object.assign({ id, title, team, owner, status, target, projected, pct, source, hours, helpers: [] }, extra || {});
    return [
      t('mock', 'Website mockups', 'Design', 'Maya', 'In progress', 'Dec 18', 'Dec 20', 60, 'Figma', 6, { ev: { line: '6 of 10 screens marked "Ready" in Figma · 4 days left', pace: 'At this pace: about 2 days late', from: 'From: Website file (Figma)', when: '1 day ago', lead: false } }),
      t('brand', 'Brand guidelines', 'Design', 'Noah', 'Done', 'Nov 22', 'Done', 100, 'Figma', 0),
      t('build', 'Build website', 'Tech', 'Arjun', 'To do', 'Jan 2', 'Jan 4', 0, 'GitHub', 4, { waitsOn: 'mock', slip: '2 days' }),
      t('apps', 'Applications form', 'Tech', 'Chen', 'In progress', 'Dec 20', 'Dec 19', 75, 'GitHub', 3),
      t('host', 'Set up hosting', 'Tech', 'Ola', 'Done', 'Dec 1', 'Done', 100, 'GitHub', 0),
      t('outreach', 'Sponsor outreach (40 companies)', 'Sponsorship', 'Lena', 'In progress', 'Dec 20', 'Dec 25', 30, 'Google Sheet', 6, { draft: 'In progress', ev: { line: '12 of 40 sponsors contacted · 7 days left', pace: 'At this pace: about 5 days late', from: 'From: Sponsor outreach Sheet', when: '3 days ago', lead: true } }),
      t('logos', 'Collect sponsor logos', 'Sponsorship', 'Tom', 'In progress', 'Dec 28', 'Dec 28', 50, 'Google Sheet', 2),
      t('deck', 'Sponsor deck', 'Sponsorship', 'Tom', 'Done', 'Dec 1', 'Done', 100, 'Manual', 0),
      t('venue', 'Venue booking', 'Logistics', 'Sam', 'Done', 'Nov 15', 'Done', 100, 'Manual', 0, { ext: 'School approval' }),
      t('catering', 'Catering quotes', 'Logistics', 'Sam', 'In progress', 'Jan 5', 'Jan 5', 40, 'Manual', 4),
      t('posts', 'Launch campaign posts', 'Social', 'Priya', 'To do', 'Jan 4', 'Jan 4', 0, 'Manual', 3, { waitsOn: 'logos', slip: '' }),
      t('discord', 'Schedule Discord events', 'Social', 'Kai', 'In progress', 'Dec 22', 'Dec 22', 50, 'Manual', 1),
      t('budget', 'Confirm budget with school', 'Co-presidents', 'You', 'In progress', 'Dec 16', 'Dec 16', 80, 'Manual', 2, { draft: 'In progress' }),
      t('judges', 'Invite judges', 'Co-presidents', 'Alex', 'To do', 'Jan 8', 'Jan 8', 0, 'Manual', 3, { optional: true })
    ];
  }
  // what a decision can change, so one tap can take it back
  snap() {
    const t = this.state; return { tasks: t.tasks, appsDay: t.appsDay, tlMoved: t.tlMoved, tlDone: t.tlDone, tlNo: t.tlNo, dismissed: t.dismissed, nudged: t.nudged, comments: t.comments, pieceDone: t.pieceDone };
  }
  say(msg, undo) {
    this.setState({ toast: msg, undo: undo || null });
    clearTimeout(this._tt);
    this._tt = setTimeout(() => this.setState({ toast: '', undo: null }), undo ? 8000 : 3600);
  }
  postChat(text, files, fromStart) {
    if (this.state.thinking) return;
    clearTimeout(this._think);
    const st = this.state;
    const turn = fromStart ? 0 : st.chatTurn;
    const log = fromStart ? [] : st.chatLog.slice();
    const mine = { mine: true, text: text, files: files || [] };
    const next = { chatLog: log.concat([mine]), composer: '', files: [], thinking: true };
    if (fromStart) Object.assign(next, { step: 'setup', origin: 'ai', chatTurn: 0 });
    this.setState(next);
    this._think = setTimeout(() => {
      this._think = null;
      const replies = this.replies();
      const samples = this.samples();
      const add = [];
      if (turn < 4) {
        add.push({ mine: false, text: replies[turn], arrive: '0s' });
        if (turn + 1 === 4) {
          add.push({ tools: true, arrive: '.18s' });
          add.push({ offer: true, arrive: '.34s', text: "That's enough to build your workspace: 13 tasks, 12 people and 3 dependencies. Only you can see it until you share it." });
        }
      } else add.push({ mine: false, text: "Noted. I'll include that. Open the workspace when you're ready; you can keep adding context there.", arrive: '0s' });
      const patch = { chatLog: log.concat([mine]).concat(add), files: [], thinking: false, composer: turn < 4 && turn + 1 < samples.length ? samples[turn + 1] : '' };
      if (turn < 4) patch.chatTurn = turn + 1;
      this.setState(patch);
    }, 900);
  }
  seedPieces() {
    return {
      brand: [['Noah', 'Logo and colours', 0, 0.6], ['Maya', 'Type and templates', 0.4, 1]],
      posts: [['Priya', 'Write the posts', 0, 0.6], ['Kai', 'Schedule them', 0.6, 1]],
      deck: [['Tom', 'Draft tiers and perks', 0, 0.45], ['Lena', 'Review with co-presidents', 0.45, 0.65], ['Tom', 'Design the deck', 0.65, 1]],
      outreach: [['Lena', 'Tech companies · 20', 0, 0.7], ['Tom', 'Local businesses · 20', 0, 1], ['Lena', 'Follow-ups', 0.7, 1]],
      logos: [['Tom', 'Collect logo files', 0, 0.6], ['Maya', 'Check formats for print', 0.6, 1]],
      mock: [['Maya', 'Home and schedule', 0, 0.6], ['Noah', 'FAQ and sponsors', 0, 0.6], ['Maya', 'Files ready for Tech', 0.6, 1]],
      build: [['Arjun', 'Layout and styles', 0, 0.6], ['Chen', 'Content and FAQ', 0.25, 1], ['Ola', 'Domain and launch', 0.6, 1]],
      budget: [['You', 'Draft the budget', 0, 0.5], ['Alex', 'Meet the school', 0.5, 1]]
    };
  }
  pickName(k) {
    const id = k.slice(k.indexOf(':') + 1), x = k.startsWith('task:') && this.state.tasks.find(t => t.id === id); return x ? x.title : id;
  }
  // after a card changes column: it glides into its slot and fills, the others make room, and an outline marks it for a moment
  settle(id, from) {
    const root = this._root2 || document, cards = () => [...root.querySelectorAll('[data-task]')].filter(c => c.animate), at = {}, look = {};
    cards().forEach(c => { at[c.dataset.task] = c.getBoundingClientRect(); if (c.dataset.task === id) { const b = c.children[1], f = b && b.children[0]; if (f) { look.bg = getComputedStyle(b).backgroundColor; look.w = f.offsetWidth / b.offsetWidth * 100 + '%'; } } });
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches, slide = { duration: 450, easing: 'cubic-bezier(.4,0,.2,1)' };
    requestAnimationFrame(() => cards().forEach(c => {
      const k = c.dataset.task, me = k === id, a = me && from ? from : at[k], b = c.getBoundingClientRect(); if (!a) return;
      const dx = a.left + a.width / 2 - b.left - b.width / 2, dy = a.top + a.height / 2 - b.top - b.height / 2;
      if (!still && (Math.abs(dx) > 1 || Math.abs(dy) > 1)) c.animate([{ transform: 'translate(' + dx + 'px,' + dy + 'px)' + (me && from ? ' rotate(1.5deg)' : ''), zIndex: me ? 3 : 0 }, { transform: 'none', zIndex: me ? 3 : 0 }], slide);
      if (!me) return;
      const body = c.children[1], bar = body && body.children[0];
      if (!still && bar && look.bg) {
        const now = getComputedStyle(body).backgroundColor, done = bar.offsetWidth === 0 && now !== look.bg, grow = { duration: 600, delay: 300, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'backwards' };
        if (done) { body.animate([{ backgroundColor: look.bg }, { backgroundColor: look.bg }], { duration: 900 }); bar.animate([{ width: look.w, backgroundColor: now }, { width: '100%', backgroundColor: now }], grow); }
        else bar.animate([{ width: look.w }, { width: bar.style.width }], grow);
      }
      const ring = (dark, lime) => [[1.5, dark], [2.5, lime], [1, dark]].map(([n, col]) => [[n, 0], [-n, 0], [0, n], [0, -n]].map(([x, y]) => 'drop-shadow(' + x + 'px ' + y + 'px 0 ' + col + ')').join(' ')).join(' ');
      const off = ring('rgba(74,64,54,0)', 'rgba(232,255,99,0)'), on = ring('rgba(74,64,54,1)', 'rgba(232,255,99,1)');
      c.animate([{ filter: off, offset: 0 }, { filter: off, offset: .1 }, { filter: on, offset: .2 }, { filter: on, offset: .88 }, { filter: off, offset: 1 }], { duration: 4200 });
    }));
  }
  moveTask(id, label, from) {
    const st = this.state, x = st.tasks.find(t => t.id === id), wk = st.week9; if (!x) return;
    this.settle(id, from);
    const patch = { [wk ? 'status' : 'draft']: label };
    // a connected tool keeps its own count; only hand-tracked progress follows the status
    if (x.source === 'Manual') {
      const pd = (st.pieceDone || {})[id] || [], ticked = pd.filter(Boolean).length, was = wk ? x.pct : x.draftPct || 0;
      patch[wk ? 'pct' : 'draftPct'] = label === 'Done' ? 100 : label === 'To do' ? 0 : ticked && ticked < pd.length ? Math.round(ticked / pd.length * 100) : was === 100 ? x.back || 0 : was;
      if (label === 'Done' && was < 100) patch.back = was;
      if (label === 'To do' || ticked === pd.length) this.setState({ pieceDone: Object.assign({}, st.pieceDone || {}, { [id]: undefined }) });
    }
    this.updTask(id, patch);
    const next = label === 'Done' ? st.tasks.filter(t => t.waitsOn === id && ((wk ? t.status : t.draft) || 'To do') === 'To do').map(t => t.title) : [];
    this.say(x.title + ' moved to ' + label + '.' + (next.length ? ' ' + next.join(' and ') + ' can start.' : ''));
  }
  // drag a board card to another status; a press without movement still opens the task
  componentDidMount() {
    const find = (e, k) => (e.composedPath ? e.composedPath() : []).find(n => n.dataset && n.dataset[k]);
    // select mode: outline what's under the cursor, click to add it to the message
    const pickable = (e) => this.state.picking ? find(e, 'pick') : null;
    const unhover = () => { if (this._hi) this._hi.remove(); this._hi = this._hiEl = null; };
    const hover = (el) => {
      if (el === this._hiEl) return; unhover(); if (!el) return;
      const b = el.getBoundingClientRect(), root = el.getRootNode(), h = document.createElement('div'), t = document.createElement('span');
      Object.assign(h.style, { position: 'fixed', left: b.left - 3 + 'px', top: b.top - 3 + 'px', width: b.width + 6 + 'px', height: b.height + 6 + 'px', boxSizing: 'border-box', border: '2px solid #4A4036', borderRadius: '8px', zIndex: '15', pointerEvents: 'none' });
      Object.assign(t.style, { position: 'absolute', left: '-2px', top: b.top > 32 ? '-26px' : '4px', background: '#4A4036', color: '#FFFDF8', font: '600 12px/16px Inter,system-ui,sans-serif', padding: '4px 8px', borderRadius: '4px', whiteSpace: 'nowrap' });
      t.textContent = this.pickName(el.dataset.pick); h.setAttribute('aria-hidden', 'true'); h.appendChild(t);
      (root.body || root).appendChild(h); this._hi = h; this._hiEl = el;
    };
    const end = () => { const d = this._drag; this._drag = null; if (!d || !d.ghost) return null;
      d.ghost.remove(); d.el.style.opacity = ''; document.documentElement.style.cursor = ''; d.cols.forEach(c => { c.style.outline = ''; c.style.outlineOffset = ''; c.style.borderRadius = ''; });
      this._dragged = true; setTimeout(() => { this._dragged = false; }, 0); return d; };
    const on = {
      pointerdown: (e) => { if (pickable(e)) { e.preventDefault(); e.stopPropagation(); return; } if (e.button !== 0 || e.pointerType === 'touch') return; const el = find(e, 'task'); if (el) this._root2 = el.getRootNode(); if (el) this._drag = { el, id: el.dataset.task, x: e.clientX, y: e.clientY }; },
      pointermove: (e) => { if (this.state.picking || this._hi) hover(pickable(e)); const d = this._drag; if (!d) return;
        if (e.buttons === 0) { end(); return; }
        if (!d.ghost) {
          if (Math.hypot(e.clientX - d.x, e.clientY - d.y) < 6) return;
          const b = d.el.getBoundingClientRect(), root = d.el.getRootNode(), g = d.el.cloneNode(true);
          g.removeAttribute('data-task'); g.setAttribute('aria-hidden', 'true'); g.tabIndex = -1;
          Object.assign(g.style, { position: 'fixed', left: b.left + 'px', top: b.top + 'px', width: b.width + 'px', margin: '0', zIndex: '60', pointerEvents: 'none', filter: 'drop-shadow(0 8px 16px rgba(74,64,54,0.25))' });
          (root.body || root).appendChild(g); d.ghost = g; d.el.style.opacity = '0.35'; document.documentElement.style.cursor = 'grabbing';
          d.cols = [...root.querySelectorAll('[data-col]')]; d.from = d.cols.find(c => c.contains(d.el));
        }
        d.ghost.style.transform = 'translate(' + (e.clientX - d.x) + 'px,' + (e.clientY - d.y) + 'px) rotate(1.5deg)';
        if (e.clientY < 48) window.scrollBy(0, -14); else if (e.clientY > window.innerHeight - 48) window.scrollBy(0, 14);
        // aim by column, so the space under a short column counts too
        const hit = d.cols.filter(c => { const q = c.getBoundingClientRect(); return e.clientX >= q.left && e.clientX <= q.right; });
        d.over = hit.length > 1 ? hit.find(c => { const q = c.getBoundingClientRect(); return e.clientY >= q.top && e.clientY <= q.bottom; }) : hit[0];
        d.cols.forEach(c => { const t = c === d.over && c !== d.from; c.style.outline = t ? '2px dashed #4A4036' : ''; c.style.outlineOffset = t ? '8px' : ''; c.style.borderRadius = t ? '4px' : ''; }); },
      pointerup: () => { const g = this._drag && this._drag.ghost, at = g && g.getBoundingClientRect(), d = end(); if (d && d.over && d.over !== d.from) this.moveTask(d.id, d.over.dataset.col, at); },
      pointercancel: end, blur: (e) => { if (e.target === window) end(); },
      keydown: (e) => { if (e.key !== 'Escape') return; end(); unhover(); if (this.state.picking) this.setState({ picking: false }); },
      scroll: unhover,
      focusin: (e) => { const t = e.composedPath()[0]; if (this.state.picking && t && t.id === 'askcomposer') { unhover(); this.setState({ picking: false }); } },
      click: (e) => { const el = pickable(e);
        if (el) { e.stopPropagation(); e.preventDefault(); const k = el.dataset.pick, p = this.state.askPicks; this.setState({ askPicks: p.includes(k) ? p.filter(y => y !== k) : p.concat([k]) }); return; }
        if (this._dragged) { e.stopPropagation(); e.preventDefault(); } }
    };
    this._on = on; Object.keys(on).forEach(k => window.addEventListener(k, on[k], true));
  }
  componentWillUnmount() { Object.keys(this._on || {}).forEach(k => window.removeEventListener(k, this._on[k], true)); }
  updTask(id, patch) {
    this.setState({ tasks: this.state.tasks.map(x => x.id === id ? Object.assign({}, x, patch) : x) });
  }
  renderVals() {
    const s = this.state;
    const COL = { 'Co-presidents': '#4A4036', Design: '#C792F5', Tech: '#8BA8F0', Sponsorship: '#FF7A4D', Logistics: '#22D9A3', Social: '#E8FF63' };
    // Co-presidents' tab is ink; their fills use stone so ink stays reserved for alerts
    const FILL = Object.assign({}, COL, { 'Co-presidents': '#B9B1A2' });
    const mix = (hex, a) => { const n = parseInt(hex.slice(1), 16), base = [255, 253, 248]; return '#' + [16, 8, 0].map((sh, i) => Math.round(((n >> sh) & 255) * a + base[i] * (1 - a)).toString(16).padStart(2, '0')).join('').toUpperCase(); };
    const TINT = {}; Object.keys(FILL).forEach(k => { TINT[k] = mix(FILL[k], 0.35); });
    const FG = (team) => team === 'Co-presidents' ? '#FFFDF8' : '#4A4036';
    const HL = 'background: #E8FF63; color: #4A4036; padding: 0 4px; border-radius: 4px';
    const TEAMS = ['Co-presidents', 'Design', 'Tech', 'Sponsorship', 'Logistics', 'Social'];
    const PEOPLE = s.people.map(x => [x.name, x.team, x.role, x.hrs]);
    const go = (step, extra) => () => this.setState(Object.assign({ step, sel: null }, extra || {}));
    const T0 = s.tasks.filter(x => !x.optional || s.edits.e3);
    const T = s.week9 ? T0 : T0.map(x => Object.assign({}, x, { status: x.draft || 'To do', projected: x.target, ev: null,
      pct: x.draft === 'Done' && x.source === 'Manual' ? 100 : (x.draft === 'Done' || x.draft === 'In progress' ? (x.draftPct != null ? x.draftPct : 20) : 0) }));
    const byId = {}; T.forEach(x => { byId[x.id] = x; });
    // who does which piece of each task: [who, title, start, end] as fractions of the task
    const SUBS = s.pieces;
    // everyone on a task: the owner, people added to it, and anyone doing a piece
    const crewOf = (x) => [...new Set([x.owner].concat(x.helpers, (SUBS[x.id] || []).map(p => p[0])))];
    const dayOf = (d) => { const m = /^(Oct|Nov|Dec|Jan) (\d+)/.exec(d || ''); if (!m) return null; const n = +m[2]; return { Oct: n - 19, Nov: 12 + n, Dec: 42 + n, Jan: 73 + n }[m[1]]; };

    // numbers for whatever is selected for the chat
    const picks = s.askPicks || [], pin = (k) => ({ pk: k, pn: picks.includes(k) ? String(picks.indexOf(k) + 1) : '' });

    const lvl = s.origin === 'import' || s.manualFilled ? 4 : s.chatTurn;

    // workload
    const loadOf = (name) => {
      const own = T.filter(x => x.owner === name && x.status !== 'Done');
      const hrs = own.reduce((a, x) => a + x.hours, 0) + T.filter(x => x.helpers.includes(name) && x.status !== 'Done').reduce((a, x) => a + Math.ceil(x.hours / 2), 0);
      return hrs;
    };
    const people = PEOPLE.map(([name, team, role, cap]) => {
      const load = Math.round(loadOf(name) / cap * 100);
      const open = T.filter(x => crewOf(x).includes(name) && x.status !== 'Done');
      const done = T.filter(x => crewOf(x).includes(name) && x.status === 'Done').length;
      const label = load >= 100 ? 'Stretched' : load >= 50 ? 'Balanced' : 'Has time';
      return { name, team, role: role, roleOnly: role, cap, load, av: this.avatar(name), tint: FILL[team], initC: '#4A4036',
        open: open.length, done, current: open.map(x => x.title).join(', ') || '—',
        w: Math.min(load, 100) + '%', barC: load >= 100 ? '#4A4036' : FILL[team], labSt: load >= 100 ? HL : 'color: #4A4036',
        loadTxt: label + ' · ' + load + '%' };
    });

    // cards
    const open = (id) => () => this.setState({ sel: id, titleDraft: null, ownerOpen: null, ownerAsk: null });
    const decorate = (x) => {
      const up = x.waitsOn ? byId[x.waitsOn] : null;
      const upDone = up && up.status === 'Done';
      const blocked = !!up && !upDone && x.status !== 'Done';
      const behind = !!x.ev && x.status !== 'Done' && !s.dismissed[x.id];
      let projected = x.status === 'Done' ? 'Done' : (x.waitsOn && (upDone || s.dismissed[x.waitsOn] === 'ontrack') ? x.target : x.projected);
      if (x.ev && s.dismissed[x.id] === 'ontrack') projected = x.target;
      const late = x.status !== 'Done' && dayOf(projected) > dayOf(x.target);
      const others = crewOf(x).slice(1);
      return Object.assign({}, x, pin('task:' + x.id), { up, upDone, blocked, behind, projected, late, color: COL[x.team],
        hasTags: behind || blocked, crewAv: [x.owner].concat(others).slice(0, 4).map((n, i) => ({ name: n, src: this.avatar(n), ml: i ? 'margin-left: -4px' : 'margin-left: 2px' })), crewMore: others.length > 3 ? '+' + (others.length - 3) : '',
        auto: x.source !== 'Manual', upTeam: up ? up.team : '', helperTxt: others.length ? ' + ' + (others.length === 1 ? others[0] : others.length) : '',
        dateTxt: x.status === 'Done' ? 'Done' : (late ? x.target + ' → ' + projected : 'Due ' + x.target),
        ring: s.sel === x.id ? 'box-shadow: 0 0 0 2px #4A4036' : (s.upd[x.id] ? 'box-shadow: 0 0 0 2px #E8FF63' : ''), open: open(x.id),
        tabBg: COL[x.team], tabFg: FG(x.team), bg: x.status === 'Done' ? FILL[x.team] : TINT[x.team], fill: FILL[x.team],
        fillW: x.status === 'In progress' ? x.pct + '%' : '0%', aria: x.title + ', ' + x.team + ', ' + x.status + ', ' + [x.owner].concat(others).join(' and ') });
    };
    const D = T.map(decorate);
    people.forEach(p => {
      const mine = D.filter(x => crewOf(x).includes(p.name));
      Object.assign(p, pin('person:' + p.name)); p.todo = mine.filter(x => x.status === 'To do').length; p.doing = mine.filter(x => x.status === 'In progress').length;
      p.work = mine.filter(x => x.status !== 'Done').sort((a, b) => (dayOf(a.target) || 999) - (dayOf(b.target) || 999)).map(x => {
        const n = x.late ? dayOf(x.projected) - dayOf(x.target) : 0;
        return { pk: x.pk, pn: x.pn, title: x.title, due: x.target, c: FILL[x.team], open: x.open, timing: n ? 'Likely ' + n + (n === 1 ? ' day late' : ' days late') : 'On track',
          st: n ? 'display: inline-block; background: #4A4036; color: #E8FF63; font-weight: 600; font-size: 12px; line-height: 16px; padding: 3px 8px; border-radius: 4px; white-space: nowrap' : 'color: #6B5E54' };
      });
    });
    // group by track or team, optionally isolate one (shared with the timeline)
    const TRACK_OF = { brand: 'Brand and promotion', discord: 'Brand and promotion', posts: 'Brand and promotion', deck: 'Sponsorship', outreach: 'Sponsorship', logos: 'Sponsorship',
      mock: 'Website', build: 'Website', host: 'Applications', apps: 'Applications', venue: 'Event day', budget: 'Event day', catering: 'Event day', judges: 'Event day' };
    const TRACKS = ['Brand and promotion', 'Sponsorship', 'Website', 'Applications', 'Event day'];
    const gByTeam = s.tlGroup === 'team', gFocus = s.tlZoom === 'Team' ? (gByTeam ? (s.tlTeam || 'Design') : (s.tlTrack || 'Sponsorship')) : null;
    const keyOf = (x) => gByTeam ? x.team : (TRACK_OF[x.id] || 'Other');
    const groupNames = gByTeam ? TEAMS : TRACKS.concat(D.some(x => !TRACK_OF[x.id]) ? ['Other'] : []);
    const sqOf = (g) => gByTeam ? [{ c: FILL[g] }] : [...new Set(D.filter(x => keyOf(x) === g).map(x => x.team))].map(t => ({ c: FILL[t] }));
    const columns = ['To do', 'In progress', 'Done'].map(name => {
      const items = D.filter(x => x.status === name && (!gFocus || keyOf(x) === gFocus));
      const groups = (gFocus ? [gFocus] : groupNames).map(g => {
        const its = items.filter(x => keyOf(x) === g);
        return { name: g, items: its, count: its.length, sq: sqOf(g), showHead: !gFocus };
      }).filter(g => g.items.length);
      return { ...pin('status:' + name), name, items, groups, count: items.length, showAdd: name === 'To do' && !s.addOpen, showForm: name === 'To do' && !!s.addOpen };
    });
    const vmVals = {
      vmOpen: !!s.viewMenu, vmExpanded: s.viewMenu ? 'true' : 'false', vmToggle: () => this.setState({ viewMenu: !this.state.viewMenu }),
      vmGroupLbl: gByTeam ? 'Teams:' : 'Tracks:', vmShowLbl: gFocus || 'All',
      vmGroups: [['track', 'Track'], ['team', 'Team']].map(([k, l]) => { const on = (k === 'team') === gByTeam;
        return { label: l, on: on ? 'true' : 'false', st: on ? 'background: #4A4036; color: #F4F1EA' : 'background: transparent; color: #6B5E54',
          pick: () => this.setState({ tlGroup: k, tlZoom: 'Week', sel: null }) }; }),
      vmItems: [null].concat(gByTeam ? TEAMS : TRACKS).map(g => { const on = g === gFocus;
        return { label: g || (gByTeam ? 'All teams' : 'All tracks'), on: on ? 'true' : 'false', check: on ? '✓' : '', bg: on ? '#F4F1EA' : 'transparent', sq: g ? sqOf(g) : [],
          pick: () => this.setState(g ? Object.assign({ tlZoom: 'Team', viewMenu: false, sel: null }, gByTeam ? { tlTeam: g } : { tlTrack: g }) : { tlZoom: 'Week', viewMenu: false, sel: null }) }; })
    };

    // timeline: Oct 19, 2026 → Jan 17, 2027 (13 weeks)
    const DAYS = 91;
    const DUR = { mock: 28, brand: 21, build: 14, apps: 21, host: 14, outreach: 42, logos: 21, deck: 14, venue: 21, catering: 21, posts: 7, discord: 14, budget: 28, judges: 21 };
    const pct = (d) => (Math.max(0, Math.min(DAYS, d)) / DAYS * 100).toFixed(2) + '%';
    const todayDay = s.week9 ? 56 : 0;
    const span = (x) => { const end = dayOf(x.target); const start = Math.max(0, end - (DUR[x.id] || 14));
      const pe = s.week9 && x.late ? dayOf(x.projected) : null; return { start, end, endEff: pe && pe > end ? pe : end }; };
    const wkLabel = (d) => d < 12 ? 'Oct ' + (19 + d) : d <= 42 ? 'Nov ' + (d - 12) : d <= 73 ? 'Dec ' + (d - 42) : 'Jan ' + (d - 73);
    const tlWeeks = Array.from({ length: 13 }, (_, i) => {
      const d = i * 7; const now = todayDay >= d && todayDay < d + 7;
      return { label: i === 12 ? wkLabel(d) + ' · Event' : (now ? 'Today' : wkLabel(d)), st: now ? HL + '; font-weight: 600' : 'color: #6B5E54' };
    });
    const X = (d) => (d / DAYS * 1000).toFixed(1);
    const UNIT_TOP = 'M0 14 L0 4 ' + [0, 1, 2, 3].map(i => { const x = 3 + 23.5 * i + 5.25; return 'L' + x.toFixed(1) + ' 4 L' + x.toFixed(1) + ' 0 L' + (x + 13).toFixed(1) + ' 0 L' + (x + 13).toFixed(1) + ' 4'; }).join(' ') + ' L100 4 L100 14 Z';
    const UNIT_FLAT = 'M0 0 L100 0 L100 10 L0 10 Z';
    const tlOpen = s.tlOpen || {};
    const tlTeams = TEAMS.map(name => {
      const ts = D.filter(x => x.team === name);
      const members = PEOPLE.filter(p => p[1] === name);
      const cap = members.reduce((a, p) => a + p[3], 0) || 1;
      const sp = ts.map(x => Object.assign({ x }, span(x)));
      const weeks = Array.from({ length: 13 }, (_, w) => {
        const ws = w * 7, we = ws + 6;
        const act = sp.filter(o => o.start <= we && o.endEff >= ws);
        const hrs = act.reduce((a, o) => a + (o.x.hours || 3), 0);
        // 4 bricks = the team's weekly hours; each brick is a quarter of it
        let n = Math.min(7, Math.round(hrs / (cap / 4))); if (hrs > 0 && n === 0) n = 1;
        const past = we < todayDay;
        const units = Array.from({ length: n }, (_, k) => {
          return { h: '10', vb: '0 0 100 10', d: UNIT_FLAT,
            fill: k >= 4 ? 'url(#inkhatch)' : (past ? FILL[name] : TINT[name]) }; });
        const now = todayDay >= ws && todayDay <= we;
        return { hrs, units, bg: now ? 'background: #F4F1EA; border-radius: 4px 4px 0 0' : '',
          tip: name + ' · week of ' + wkLabel(ws) + ': ' + hrs + ' of ' + cap + ' hours' + (hrs > cap ? ' (over)' : '') + (act.length ? ' · ' + act.map(o => o.x.title).join(', ') : ' · nothing planned') };
      });
      const overWeeks = weeks.filter(w => w.hrs > cap).length;
      const open = !!tlOpen[name];
      const rows = sp.map(({ x, start, end, endEff }) => {
        const look = x.status === 'Done' ? 'background: ' + FILL[name]
          : x.status === 'In progress' ? 'background: linear-gradient(90deg, ' + FILL[name] + ' ' + x.pct + '%, ' + TINT[name] + ' ' + x.pct + '%)'
          : 'background: ' + TINT[name];
        return { title: x.title, label: x.title + ', ' + x.owner + ', ' + x.status + ', due ' + x.target + (x.late ? ', projected ' + x.projected : ''),
          bar: 'left: ' + pct(start) + '; width: ' + pct(end - start) + '; ' + look + (s.sel === x.id ? '; box-shadow: 0 0 0 2px #4A4036' : ''),
          slip: endEff > end ? 'left: ' + pct(end) + '; width: ' + pct(endEff - end) : 'display: none', open: x.open };
      });
      return { name, color: COL[name],
        note: cap + ' h/week · ' + (overWeeks ? 'over in ' + overWeeks + (overWeeks === 1 ? ' week' : ' weeks') : 'within capacity'),
        noteSt: overWeeks ? HL : 'color: #6B5E54', weeks, rows, isOpen: open, expanded: open ? 'true' : 'false', chev: open ? 'rotate(90deg)' : 'none',
        toggle: () => this.setState({ tlOpen: Object.assign({}, this.state.tlOpen || {}, { [name]: !open }) }) };
    });


    // ---- Plan view: each workstream is a stack of snap-together blocks; time runs down ----
    const tlZoom = s.tlZoom || 'Week';
    // Team = zoomed into one track: each block splits into who does what (the VP's level of detail)
    const isTeam = tlZoom === 'Team';
    const isWk = tlZoom === 'Week' || isTeam, isMo = tlZoom === 'Month';
    const KZ = isWk ? 1 : 0.6;
    const SZ = isTeam ? 12 : isWk ? 8 : isMo ? 3.4 : 1.5;
    // a block shows only the lines it has room for, most useful first, so nothing is ever cut off mid-line
    const fitBlock = ({ w, h, title, chip, parts, slot }) => {
      const iw = w - 16, max = Math.floor(iw / 7.2), LN = 16, GAP = 3, ROW = 15;
      let room = h - 12 - LN;
      const rowsOf = (ps) => ps.reduce((rows, p) => {
        const last = rows.length - 1;
        if (last >= 0 && (rows[last] + ' · ' + p.t).length <= max) { rows[last] += ' · ' + p.t; return rows; }
        return p.t.length <= max ? rows.concat([p.t]) : rows.concat(p.t.split(' ').reduce((ls, wd) => { const k = ls.length - 1; if (k >= 0 && (ls[k] + ' ' + wd).length <= max) ls[k] += ' ' + wd; else ls.push(wd); return ls; }, []));
      }, []);
      const cost = (n) => n * (ROW + GAP) + (n > 1 ? 4 : 0);
      let ps = parts.slice();
      const drop = () => { const worst = Math.max(...ps.map(p => p.p)); ps = ps.filter(p => p.p !== worst); };
      let want = Math.min(3, Math.max(1, Math.ceil(title.length * 7.25 / (iw - (chip ? 50 : 0)))));
      const first = parts.length ? cost(1) : 0;
      while (want > 1 && (want - 1) * LN + first > room) want--;
      room -= (want - 1) * LN;
      while (ps.length && cost(rowsOf(ps).length) > room) drop();
      const rows = rowsOf(ps); room -= cost(rows.length);
      const slotIn = !slot ? '' : room >= 22 + GAP ? 'pill' : room >= LN + GAP ? 'line' : 'dot';
      return { rows: rows.map(t => ({ t })), slotIn,
        titleSt: want > 1 ? `display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: ${want}; line-height: 16px` : 'line-height: 16px; white-space: nowrap; text-overflow: ellipsis',
        slotSt: slotIn === 'pill' ? 'background: #FFFDF8; border: 1.5px solid #4A4036; border-radius: 999px; padding: 0 8px 0 4px; line-height: 18px' : 'line-height: 16px' };
    };
    const CW = isTeam ? 620 : 180, CG = 14, RUL = 64, TOP = isWk ? 96 : isMo ? 34 : 30;
    const trackName = s.tlTrack || 'Sponsorship';
    const byTeam = s.tlGroup === 'team';
    const teamSel = s.tlTeam || 'Design';
    const personTeam = {}; s.people.forEach(p => { personTeam[p.name] = p.team; });
    const yd = (d) => TOP + d * SZ;
    const f1 = (n) => (Math.round(n * 10) / 10).toString();
    const bp = (w, h, k, quarter) => {
      if (quarter) return `M0 2 Q0 0 2 0 L${w - 2} 0 Q${w} 0 ${w} 2 L${w} ${f1(h - 2)} Q${w} ${f1(h)} ${w - 2} ${f1(h)} L2 ${f1(h)} Q0 ${f1(h)} 0 ${f1(h - 2)} Z`;
      const a = 14 * k, b = 20 * k, c = 36 * k, d = 42 * k, n = 7 * k;
      return `M0 4 Q0 0 4 0 L${f1(a)} 0 L${f1(b)} ${f1(n)} L${f1(c)} ${f1(n)} L${f1(d)} 0 L${w - 4} 0 Q${w} 0 ${w} 4 L${w} ${f1(h - 4)} Q${w} ${f1(h)} ${w - 4} ${f1(h)} L${f1(d)} ${f1(h)} L${f1(c)} ${f1(h + n)} L${f1(b)} ${f1(h + n)} L${f1(a)} ${f1(h)} L4 ${f1(h)} Q0 ${f1(h)} 0 ${f1(h - 4)} Z`;
    };
    const hp = (w, h, k) => {
      const a = 14 * k, b = 20 * k, c = 36 * k, d = 42 * k, n = 7 * k;
      return `M0 4 Q0 0 4 0 L${w - 4} 0 Q${w} 0 ${w} 4 L${w} ${f1(h - 4)} Q${w} ${f1(h)} ${w - 4} ${f1(h)} L${f1(d)} ${f1(h)} L${f1(c)} ${f1(h + n)} L${f1(b)} ${f1(h + n)} L${f1(a)} ${f1(h)} L4 ${f1(h)} Q0 ${f1(h)} 0 ${f1(h - 4)} Z`;
    };
    // tracks of work, not teams: a track can mix teams (co-presidents' work cuts across several)
    const PLAN = [
      { name: 'Brand and promotion', items: [{ t: 'brand' }, { t: 'discord' }, { wait: 'logos' }, { t: 'posts' }] },
      { name: 'Sponsorship', feeds: 'ready', items: [{ t: 'deck' }, { t: 'outreach' }, { t: 'logos' }] },
      { name: 'Website', hat: 'brand', feeds: 'apps', items: [{ t: 'mock' }, { t: 'build', needs: 'host' }] },
      { name: 'Applications', from: 14, feeds: 'apps', items: [{ t: 'host' }, { t: 'apps' }] },
      { name: 'Event day', feeds: 'ready', items: [{ t: 'venue' }, { t: 'budget' }, { t: 'catering' }, { t: 'judges' }] }
    ];
    const askOn = D.some(x => x.id === 'mock' && x.behind) && !s.tlDone && !s.tlNo;
    const preview = !!s.tlRipple && askOn && s.tab === 'overview';
    const GROW = 7;
    const appsDay = s.appsDay || 78;
    // dates that can't move come from Project details
    const readyDay = dayOf(s.proj.ready) || 85, eventDay = dayOf(s.proj.event) || 89;
    const FIX = { apps: appsDay, ready: readyDay };
    const endOf = (id) => byId[id] ? dayOf(byId[id].target) : 0;
    const DD = {}; D.forEach(y => { DD[y.id] = y; });
    const stItems = [], stHats = [], stHeads = [], stBufs = [], stAdds = [];
    let clashEnd = null, mockEndNew = null, buildEndNew = null;
    let trackTeams = [];
    // where every block sits in the plan, used by the team grouping
    const POS = {};
    PLAN.forEach(st => {
      let cur = st.hat ? endOf(st.hat) : (st.from || 0), shift = 0;
      st.items.forEach((it, k) => {
        if (it.wait && (byId[st.items[k + 1].t] || {}).waitsOn !== it.wait) return;
        if (it.wait) { const e = endOf(it.wait); if (e - cur >= 1) cur = Math.max(e, cur + 3); return; }
        const id = it.t; if (!byId[id]) return;
        const start = cur; let end = endOf(id) + shift, grow = 0, moved = false;
        if (preview && id === 'mock') { grow = GROW; end += GROW; shift += GROW; } else if (shift) moved = true;
        end = Math.max(end, start + 3);
        POS[id] = { start, end, grow, moved, track: st.name }; cur = end;
      });
    });
    // busy = owning a task, or a split piece, whose plan dates overlap [S, E)
    const busyIn = (name, S, E, excl) => {
      const items = [];
      D.forEach(y => {
        if (y.id === excl || y.status === 'Done' || !POS[y.id]) return;
        const p = POS[y.id], subs = SUBS[y.id];
        if (subs && subs.length) subs.forEach(([who, title, a0, a1]) => { if (who === name) items.push({ title: title + ' (' + y.title + ')', s: p.start + a0 * (p.end - p.start), e: p.start + a1 * (p.end - p.start) }); });
        if (!(subs || []).some(q => q[0] === name) && (y.helpers.includes(name) || (y.owner === name && !(subs && subs.length)))) items.push({ title: y.title, s: p.start, e: p.end });
      });
      const hit = items.filter(it => it.s < E - 0.01 && it.e > S + 0.01).sort((a, b) => a.s - b.s);
      let days = 0; for (let d = Math.floor(S); d < E; d++) if (hit.some(it => it.s <= d + 0.5 && it.e > d + 0.5)) days++;
      return { hit, days: Math.max(days, hit.length ? 1 : 0), until: hit.length ? Math.ceil(Math.max(...hit.map(it => it.e))) : 0 };
    };
    const colRanges = [];
    let teamW = 0;
    (byTeam ? [] : PLAN).forEach((st, ci) => {
      if (isTeam && st.name !== trackName) return;
      const x0 = isTeam ? RUL : RUL + ci * (CW + CG);
      colRanges.push({ x0, w: CW, key: st.name });
      const start0 = st.hat ? endOf(st.hat) : (st.from || 0);
      let cur = start0, shift = 0, hit = false;
      const blocks = [];
      st.items.forEach((it, k) => {
        if (it.wait && (byId[st.items[k + 1].t] || {}).waitsOn !== it.wait) return;
        const id = it.t || it.wait; const x = byId[id]; if (!x) return;
        const start = cur; let end, grow = 0, moved = false;
        if (it.wait) { end = endOf(id); if (end - start < 1) return; }
        else {
          end = endOf(id) + shift;
          if (preview && id === 'mock') { grow = GROW; end += GROW; shift += GROW; hit = true; mockEndNew = end; }
          else if (shift) moved = true;
          if (id === 'build') buildEndNew = end;
        }
        end = Math.max(end, start + 3);
        blocks.push({ it, id, x, start, end, grow, moved }); cur = end;
      });
      if (preview && st.hat === 'brand' && buildEndNew > appsDay) clashEnd = buildEndNew;
      // buffer: the gap between the end of a chain and the fixed date it leads to (dates only, no estimates)
      const lb = blocks.filter(b => !b.it.wait).slice(-1)[0];
      if (st.feeds && lb && lb.x.status !== 'Done') {
        const nSub = isTeam ? (SUBS[lb.id] || []).length : 0;
        const minH0 = isTeam && nSub ? 140 : isWk ? 46 : isMo ? 22 : 6;
        const bot = yd(lb.start) + Math.max((lb.end - lb.grow - lb.start) * SZ, minH0) + lb.grow * SZ;
        const fixDay = FIX[st.feeds], ya = yd(fixDay);
        const dd = DD[lb.id], pj = !preview && dd && dd.late ? dayOf(dd.projected) : null;
        const slip = pj && pj > lb.end ? pj - lb.end : 0;
        const planGap = fixDay - lb.end, gap = planGap - slip;
        const dimS = preview && !hit ? 'opacity: 0.35;' : '';
        let top = bot + 3;
        const bufLbl = (hPx) => hPx >= 30 && tlZoom !== 'Quarter';
        if (slip) { const hS = Math.min(slip * SZ, Math.max(ya - top, slip * SZ));
          stBufs.push({ st: `left: ${x0}px; top: ${f1(top)}px; width: ${CW}px; height: ${f1(hS - 2)}px; background: ${mix(FILL[lb.x.team], 0.14)}; border: 1.5px dashed #4A4036; ${dimS}`,
            showLbl: bufLbl(hS - 2), lbl: 'likely ' + dd.projected + (gap >= 0 ? ' · ' + gap + (gap === 1 ? ' day' : ' days') + ' left' : ''), lblSt: 'background: #FFFDF8; color: #4A4036; box-shadow: inset 0 0 0 1px #4A4036' });
          top += hS; }
        if (gap > 0 && ya - top >= 10) { const bh = ya - top - 2; stBufs.push({ st: `left: ${x0}px; top: ${f1(top)}px; width: ${CW}px; height: ${f1(bh)}px; background: repeating-linear-gradient(45deg, #E8FF63 0 5px, #FFFDF8 5px 10px); box-shadow: inset 0 0 0 1.5px #4A4036; ${dimS}`,
          showLbl: bufLbl(bh) && !slip, lbl: gap + (gap === 1 ? ' day' : ' days') + ' of buffer', lblSt: 'background: #4A4036; color: #F4F1EA' }); }
        else if (gap < 0 && !slip && bot - ya > 2) { const bh = bot - ya; stBufs.push({ st: `left: ${x0}px; top: ${f1(ya)}px; width: ${CW}px; height: ${f1(bh)}px; align-items: flex-end; border-radius: 0 0 6px 6px; background: repeating-linear-gradient(45deg, rgba(255,122,77,0.9) 0 5px, rgba(255,217,203,0.9) 5px 10px); box-shadow: inset 0 0 0 1.5px #4A4036`,
          showLbl: bh >= 50, lbl: -gap + (gap === -1 ? ' day' : ' days') + ' late', lblSt: 'background: #FF7A4D; color: #4A4036; box-shadow: inset 0 0 0 1.5px #4A4036' }); }
        else if (gap < 0 && slip) { const bh = -gap * SZ; stBufs.push({ st: `left: ${x0}px; top: ${f1(ya)}px; width: ${CW}px; height: ${f1(bh)}px; align-items: flex-end; border-radius: 0 0 6px 6px; background: repeating-linear-gradient(45deg, rgba(255,122,77,0.9) 0 5px, rgba(255,217,203,0.9) 5px 10px); box-shadow: inset 0 0 0 1.5px #4A4036`,
          showLbl: bh >= 50, lbl: 'likely ' + -gap + (gap === -1 ? ' day' : ' days') + ' late', lblSt: 'background: #FF7A4D; color: #4A4036; box-shadow: inset 0 0 0 1.5px #4A4036' }); }
      }
      // leads split a block into pieces from the team view
      if (isTeam) blocks.forEach(b => { if (b.it.wait || b.x.status === 'Done') return;
        stAdds.push({ st: `left: ${x0 + CW - 124}px; top: ${f1(yd(b.start) + 12)}px`, aria: 'Add a piece to ' + b.x.title,
          open: () => this.setState({ pf: { id: b.id, title: '', who: (s.leads[b.x.team] && s.leads[b.x.team] !== 'You') ? s.leads[b.x.team] : b.x.owner, d0: b.start, d1: b.end } }) }); });
      const dim = preview && !hit ? 'opacity: 0.35;' : '';
      if (tlZoom === 'Quarter') stHeads.push({ name: st.name.split(' ')[0], st: 'left: ' + x0 + 'px;' + dim });
      // hat
      const hatH = isWk ? 86 : isMo ? 24 : 5;
      const hatTop = yd(start0) - hatH;
      const hatRef = st.hat ? byId[st.hat] : null;
      stHats.push({ ...pin('group:' + st.name), st: `left: ${x0}px; top: ${f1(hatTop)}px; width: ${CW}px; height: ${hatH}px; ${dim}`, w: CW, h: hatH + 8,
        d: tlZoom === 'Quarter' ? bp(CW, hatH, 0, true) : hp(CW, hatH, KZ), showText: tlZoom !== 'Quarter',
        teams: [...new Set(blocks.filter(b => !b.it.wait).map(b => b.x.team))].map(t => ({ c: FILL[t], t })),
        canZoom: !isTeam && tlZoom !== 'Quarter', zoomLbl: 'Zoom into ' + st.name + ': see who does what',
        zoom: () => this.setState({ tlZoom: 'Team', tlTrack: st.name, sel: null }),
        textSt: (isWk ? 'top: 8px' : 'top: 4px') , name: st.name, fs: isWk ? '13px' : '12px', showSub: isWk,
        hasDot: !!hatRef && !isWk, dotC: hatRef ? FILL[hatRef.team] : '#FFFDF8',
        pre: hatRef ? 'starts after' : 'starts ' + (st.from ? wkLabel(st.from) : 'Oct 19'),
        hasSlot: !!hatRef, slotName: hatRef ? hatRef.title : '', slotC: hatRef ? FILL[hatRef.team] : '#FFFDF8' });
      if (isTeam) trackTeams = [...new Set(blocks.filter(b => !b.it.wait).map(b => b.x.team))];
      blocks.forEach(b => {
        const x = b.x, isWait = !!b.it.wait, done = x.status === 'Done';
        const subs = isTeam && !isWait ? (SUBS[b.id] || []) : [];
        const minH = isTeam && subs.length ? 140 : isWk ? 46 : isMo ? 22 : 6;
        const hb = Math.max((b.end - b.grow - b.start) * SZ, minH), hg = b.grow * SZ, h = hb + hg;
        const selOn = s.sel === b.id && !isWait;
        const prev = blocks[blocks.indexOf(b) - 1];
        const ownDep = !isWait && x.waitsOn && !(prev && prev.id === x.waitsOn) ? x.waitsOn : null;
        const needs = ownDep ? byId[ownDep] : b.it.needs && !(prev && prev.id === b.it.needs) ? byId[b.it.needs] : null;
        const ref = isWait ? x : needs;
        const movedOn = (preview && b.moved) || (!preview && s.tlMoved[b.id]);
        const growOn = !!b.grow;
        const dd = DD[b.id];
        const lanes = [...new Set(subs.map(p => p[0]))];
        const HH = 50, area = h - HH - 10, laneW = (CW - 20 - (lanes.length - 1) * 8) / Math.max(1, lanes.length);
        const pieces = subs.map(([who, title, a0, a1]) => {
          const nxt = subs.find(q => Math.abs(q[2] - a1) < 0.02 && q[0] !== who);
          const keeps = subs.some(q => q[0] === who && Math.abs(q[2] - a1) < 0.02);
          const tm = personTeam[who] || x.team;
          return { name: who, title, av: this.avatar(who), hasHand: !!nxt && !keeps, handTo: nxt ? nxt[0] : '',
            st: `left: ${f1(10 + lanes.indexOf(who) * (laneW + 8))}px; width: ${f1(laneW)}px; top: ${f1(HH + a0 * area)}px; height: ${f1(Math.max((a1 - a0) * area - 6, 34))}px; ${(a1 - a0) * area - 6 < 54 ? 'flex-direction: row; align-items: center; gap: 8px; ' : ''}background: ${done ? FILL[tm] : mix(FILL[tm], 0.6)}` };
        });
        const late = !done && !preview && dd && dd.late;
        const fit = !isWk ? { rows: [], slotIn: ref ? 'dot' : '', titleSt: 'white-space: nowrap; text-overflow: ellipsis', slotSt: '' }
          : fitBlock({ w: CW, h: subs.length ? HH : hb, title: isWait ? 'Wait until' : x.title, chip: !!movedOn, slot: !!ref,
            parts: isWait ? [] : [{ t: x.owner, p: 1 }].concat(x.status === 'In progress' ? [{ t: x.pct + '%', p: 3 }] : [], done ? [{ t: 'Done', p: 0 }] : [{ t: 'due ' + wkLabel(b.end), p: 0 }], late ? [{ t: 'likely ' + dd.projected, p: 2 }] : []) });
        const lead = s.leads[x.team] || x.owner;
        stItems.push({ ...pin('task:' + x.id),
          pieces,
          box: `left: ${x0}px; top: ${f1(yd(b.start))}px; width: ${CW}px; height: ${f1(h)}px; ${dim}`,
          w: CW, svgH: f1(h + 8), d: bp(CW, h, KZ, tlZoom === 'Quarter'),
          fill: isWait ? '#F4F1EA' : (done ? FILL[x.team] : TINT[x.team]),
          stroke: isWait ? '#6B5E54' : (selOn ? '#4A4036' : 'rgba(74,64,54,0.25)'), sw: selOn ? '2' : (isWait ? '1.5' : '1'), dash: isWait ? '4 3' : 'none',
          growSt: growOn ? `top: ${f1(hb)}px; height: ${f1(hg - 1)}px; background: ${mix(FILL[x.team], 0.14)}; border-top: 1.5px dashed ${FILL[x.team]}` : 'display: none',
          hasGrowLbl: growOn && tlZoom !== 'Quarter' && hg >= 18, growLblSt: `top: ${f1(hb + hg / 2 - 9)}px`,
          textSt: tlZoom === 'Quarter' ? 'display: none' : (isWk ? 'left: 10px; right: 10px; top: 10px; right: ' + (movedOn ? 3 : 6) + 'px' : 'left: 8px; right: 8px; top: 4px'),
          fs: isWk ? '13px' : '12px', title: isWait ? (isWk ? 'Wait until' : 'Wait') : x.title,
          titleInk: isWait ? '#6B5E54' : '#4A4036',
          hasDot: fit.slotIn === 'dot', dotC: ref ? FILL[ref.team] : '#FFFDF8',
          hasChip: !!movedOn && tlZoom !== 'Quarter',
          rows: fit.rows, titleSt: fit.titleSt, slotSt: fit.slotSt,
          hasSlot: fit.slotIn === 'pill' || fit.slotIn === 'line', slotPre: isWait ? '' : 'needs', slotName: ref ? ref.title : '', slotC: ref ? FILL[ref.team] : '#FFFDF8',
          open: dd ? dd.open : (() => {}),
          aria: isWait ? 'Waiting until ' + x.title + ' (' + x.team + ') is done. Open ' + x.title
            : x.title + ', ' + x.team + ', ' + x.owner + ', ' + (done ? 'done' : 'due ' + wkLabel(b.end)) + (needs ? ', needs ' + needs.title : '') + (movedOn ? ', moved 1 week' : '')
        });
      });
    });

    if (byTeam) {
      const chain = (id) => id === 'mock' || id === 'build' || (POS[id] && POS[id].moved);
      const dimOf = (id) => preview && !chain(id) ? 'opacity: 0.35;' : '';
      if (preview && POS.build && POS.build.end > appsDay) clashEnd = POS.build.end;
      const pack = (arr, minD) => {
        const lanes = [];
        arr.sort((a, b) => a.s - b.s || a.e - b.e).forEach(o => {
          const ve = Math.max(o.e, o.s + minD);
          let k = lanes.findIndex(le => le <= o.s + 0.01);
          if (k < 0) { k = lanes.length; lanes.push(0); }
          lanes[k] = ve; o.k = k;
        });
        return Math.max(1, lanes.length);
      };
      const plainItem = ({ id, x, left, top, w, hb, hg, title, parts, team, dimSt, moved, aria }) => {
        const done = x.status === 'Done', selOn = s.sel === id, h = hb + hg, dd = DD[id], fit = fitBlock({ w, h: hb, title, chip: !!moved, parts });
        return { pieces: [], ...pin('task:' + id),
          box: `left: ${f1(left)}px; top: ${f1(top)}px; width: ${f1(w)}px; height: ${f1(h)}px; ${dimSt}`,
          w: f1(w), svgH: f1(h + 2), d: bp(Math.round(w), h, 0, true),
          fill: done ? FILL[team] : TINT[team], stroke: selOn ? '#4A4036' : 'rgba(74,64,54,0.25)', sw: selOn ? '2' : '1', dash: 'none',
          growSt: hg ? `top: ${f1(hb)}px; height: ${f1(hg - 1)}px; background: ${mix(FILL[team], 0.14)}; border-top: 1.5px dashed ${FILL[team]}` : 'display: none',
          hasGrowLbl: !!hg, growLblSt: `top: ${f1(hb + hg / 2 - 9)}px`,
          textSt: 'left: 10px; right: 6px; top: 10px', fs: '13px', title, titleInk: '#4A4036',
          hasDot: false, dotC: '#FFFDF8', hasChip: !!moved, rows: fit.rows, titleSt: fit.titleSt, slotSt: '',
          hasSlot: false, slotPre: '', slotName: '', slotC: '#FFFDF8', open: dd ? dd.open : (() => {}), aria };
      };
      const flatHead = (left, w, name, team, pre, zoom) => ({ ...pin((name === team ? 'group:' : 'person:') + name),
        st: `left: ${f1(left)}px; top: ${f1(yd(0) - 86)}px; width: ${f1(w)}px; height: 86px;`, w: f1(w), h: 88,
        d: bp(Math.round(w), 86, 0, true), showText: true, teams: [{ c: FILL[team], t: team }],
        canZoom: !!zoom, zoomLbl: zoom ? 'Zoom into ' + name + ': see who does what' : '', zoom: zoom || (() => {}),
        textSt: 'top: 8px', name, fs: '13px', showSub: true, hasDot: false, dotC: '#FFFDF8',
        pre, hasSlot: false, slotName: '', slotC: '#FFFDF8' });
      if (!isTeam) {
        // one column per team, blocks at their own dates: gaps are waiting, side-by-side blocks are crunch
        let x0 = RUL;
        TEAMS.forEach(T => {
          const ids = Object.keys(POS).filter(id => byId[id].team === T || (SUBS[id] || []).some(p => personTeam[p[0]] === T));
          if (!ids.length) return;
          const objs = ids.map(id => ({ id, s: POS[id].start, e: POS[id].end }));
          const n = pack(objs, 46 / SZ);
          const colW = n === 1 ? CW : n * 128 + (n - 1) * 6, laneW = (colW - (n - 1) * 6) / n;
          const lead = T === 'Co-presidents' ? 'You and Alex' : 'Lead: ' + (s.leads[T] || '');
          stHats.push(flatHead(x0, colW, T, T, lead, () => this.setState({ tlZoom: 'Team', tlTeam: T, sel: null })));
          colRanges.push({ x0, w: colW, key: T });
          objs.forEach(o => {
            const P = POS[o.id], x = byId[o.id], own = x.team === T;
            const helpers = [...new Set((SUBS[o.id] || []).map(p => p[0]).filter(w => personTeam[w] === T))];
            const hg = P.grow * SZ, hb = Math.max((P.end - P.grow - P.start) * SZ, 46);
            const movedOn = (preview && P.moved) || (!preview && s.tlMoved[o.id]);
            stItems.push(plainItem({ id: o.id, x, left: x0 + o.k * (laneW + 6), top: yd(P.start), w: laneW, hb, hg,
              title: x.title, team: x.team, dimSt: dimOf(o.id), moved: movedOn,
              parts: own ? [{ t: x.status === 'Done' ? 'Done' : 'due ' + wkLabel(P.end), p: 0 }, { t: P.track, p: 1 }] : [{ t: helpers.join(', ') + ' helping', p: 0 }, { t: x.team, p: 1 }],
              aria: x.title + ', ' + (own ? T : x.team + ', with help from ' + helpers.join(' and ') + ' (' + T + ')') + ', ' + P.track + ' track, ' + (x.status === 'Done' ? 'done' : 'due ' + wkLabel(P.end)) }));
          });
          x0 += colW + CG;
        });
        teamW = x0 - CG;
      } else {
        // one team, one lane per person, each person's pieces at their own dates
        const T = teamSel;
        const ppl = s.people.filter(p => p.team === T).map(p => p.name);
        const list = [];
        Object.keys(POS).forEach(id => {
          const P = POS[id], L = P.end - P.start, x = byId[id], subs = SUBS[id] || [];
          const mine = subs.filter(q => personTeam[q[0]] === T);
          if (mine.length) mine.forEach(q => list.push({ id, who: q[0], title: q[1], s: P.start + q[2] * L, e: P.start + q[3] * L }));
          else if (x.team === T) list.push({ id, who: x.owner, title: x.title, s: P.start, e: P.end, whole: true });
        });
        list.forEach(o => { if (!ppl.includes(o.who)) ppl.push(o.who); });
        const lw = (CW - (ppl.length - 1) * 10) / Math.max(1, ppl.length);
        ppl.forEach((who, i) => {
          const left = RUL + i * (lw + 10);
          const mineL = list.filter(o => o.who === who);
          const n = pack(mineL, 44 / SZ), sw = (lw - (n - 1) * 4) / n;
          stHats.push(flatHead(left, lw, who, T, mineL.length ? mineL.length + (mineL.length > 1 ? ' pieces of work' : ' piece of work') : 'Nothing scheduled', null));
          mineL.forEach(o => {
            const x = byId[o.id], P = POS[o.id];
            const movedOn = (preview && P.moved) || (!preview && s.tlMoved[o.id]);
            stItems.push(plainItem({ id: o.id, x, left: left + o.k * (sw + 4), top: yd(o.s), w: sw, hb: Math.max((o.e - o.s) * SZ, 44), hg: 0,
              title: o.title, team: T, dimSt: dimOf(o.id), moved: movedOn,
              parts: [{ t: o.whole ? P.track : x.title, p: 1 }, { t: wkLabel(Math.round(o.e)), p: 0 }],
              aria: who + ': ' + o.title + (o.whole ? '' : ', part of ' + x.title) + ', ' + P.track + ' track, until ' + wkLabel(Math.round(o.e)) }));
          });
        });
      }
    }
    const stepD = isWk ? 7 : isMo ? 14 : 28;
    const todayOn = s.week9;
    const stRuler = [];
    for (let d = 0; d <= 91; d += stepD) {
      stRuler.push({ lbl: d === 0 ? 'Oct 19' : wkLabel(d), lblSt: `top: ${f1(yd(d) - 7)}px;` + (todayOn && Math.abs(d - todayDay) < 4 ? ' visibility: hidden' : ''), lineSt: `top: ${f1(yd(d))}px` });
    }
    const stW = isTeam ? RUL + CW + 300 : byTeam ? teamW : RUL + PLAN.length * CW + (PLAN.length - 1) * CG;
    const sideX = RUL + CW + 24;
    // a fixed date is a cap block: the stacks that lead to it plug in from above, and its underside is flat
    const capH = 26, capPad = byTeam ? 12 : 48;
    const feedsApps = PLAN.filter(p => p.feeds === 'apps').map(p => p.name);
    const leadsToApps = (key) => byTeam ? Object.keys(POS).some(id => feedsApps.includes(POS[id].track) && byId[id].team === key) : feedsApps.includes(key);
    const cols = isTeam ? [{ x0: RUL, w: CW, key: byTeam ? teamSel : trackName }] : colRanges;
    const capPath = (w, notches) => `M0 4 Q0 0 4 0 ` + notches.map(x => `L${f1(x + 14)} 0 L${f1(x + 20)} 7 L${f1(x + 36)} 7 L${f1(x + 42)} 0 `).join('') + `L${f1(w - 4)} 0 Q${f1(w)} 0 ${f1(w)} 4 L${f1(w)} ${capH - 4} Q${f1(w)} ${capH} ${f1(w - 4)} ${capH} L4 ${capH} Q0 ${capH} 0 ${capH - 4} Z`;
    const cap = (name, day, cs, plug, y, pad) => {
      const x0 = cs[0].x0, w = cs[cs.length - 1].x0 + cs[cs.length - 1].w - x0;
      return { name, date: wkLabel(day), w: f1(w), h: capH, d: capPath(w, plug ? cs.map(c => c.x0 - x0) : []),
        st: `left: ${f1(x0)}px; top: ${f1(y)}px; width: ${f1(w)}px; height: ${capH}px`, txtSt: `left: ${pad}px` };
    };
    const appCols = cols.filter(c => leadsToApps(c.key)), readyY = yd(readyDay), sameDay = appsDay === readyDay;
    // when a date or owner changes, blocks slide to their new place and the changed ones are outlined for a moment
    // a change made in another view is outlined the next time the timeline is opened
    const shown = s.tab === 'timeline', view = [s.step, s.week9, tlZoom, s.tlGroup, s.tlTrack, s.tlTeam, s.tlView].join('|'), now = Date.now(), seenAt = {};
    stItems.forEach(b => { const x = D.find(y => 'task:' + y.id === b.pk), k = b.pk + b.dash; if (x) seenAt[k] = (/ top: [^;]+/.exec(b.box) || '') + (/ height: [^;]+/.exec(b.box) || '') + x.owner; });
    const was = this._at && this._at.view === view ? this._at.map : null;
    if (!was || !shown) this._chg = null;
    else { const keys = Object.keys(seenAt).filter(k => was[k] !== seenAt[k]); if (keys.length) this._chg = { keys, until: now + 4400, n: this._chg ? 1 - this._chg.n : 0 }; }
    if (!preview && (!was || shown)) this._at = { view, map: seenAt };
    const chg = this._chg && now < this._chg.until ? this._chg : null;
    stItems.forEach(b => { b.changed = !!chg && b.dash === 'none' && chg.keys.includes(b.pk + b.dash); b.chgCls = 'chg chg' + (chg ? chg.n : 0); if (b.changed) b.box += ' z-index: 2;'; });
    const stCaps = !cols.length ? [] : [cap('Ready by', readyDay, cols, !byTeam, readyY, capPad),
      cap('Event', eventDay, cols, false, eventDay >= readyDay ? Math.max(yd(eventDay), readyY + capH + 4) : yd(eventDay), capPad)]
      .concat(appCols.length ? [cap('Applications open', appsDay, appCols, !byTeam, yd(appsDay), sameDay && appCols[0] === cols[0] ? 230 : capPad)] : []);
    // add-a-piece form, beside the block in the team view
    const pfX = s.pf ? byId[s.pf.id] : null, pfP = s.pf ? POS[s.pf.id] : null;
    let pfVals = { pfShow: false, pfSt: '', pfHead: '', pfTitle: '', pfWho: '', pfFrom: '', pfTo: '', pfWhoOpts: [], pfFromOpts: [], pfToOpts: [], onPfTitle: () => {}, onPfWho: () => {}, onPfFrom: () => {}, onPfTo: () => {}, pfBusy: false, pfBusyTxt: '', pfSave: '', pfCancel: () => {}, pfAdd: () => {} };
    if (isTeam && pfX && pfP) {
      const f = s.pf, days = []; for (let d = pfP.start; d <= pfP.end; d++) days.push(d);
      const bz = busyIn(f.who, f.d0, Math.max(f.d1, f.d0 + 1), null);
      const setPf = (k, num) => (e) => this.setState({ pf: Object.assign({}, this.state.pf, { [k]: num ? +e.target.value : e.target.value }) });
      pfVals = { pfShow: true, pfSt: `left: ${sideX}px; top: ${f1(yd(pfP.start))}px`, pfHead: 'Add a piece to ' + pfX.title,
        pfTitle: f.title, pfWho: f.who, pfFrom: String(f.d0), pfTo: String(f.d1),
        pfWhoOpts: s.people.map(p => { const b = busyIn(p.name, f.d0, Math.max(f.d1, f.d0 + 1), null); return { v: p.name, l: p.name + ' · ' + (b.hit.length ? 'busy until ' + wkLabel(b.until) : 'free') }; }),
        pfFromOpts: days.slice(0, -1).map(d => ({ v: String(d), l: wkLabel(d) })), pfToOpts: days.slice(1).map(d => ({ v: String(d), l: wkLabel(d) })),
        onPfTitle: setPf('title'), onPfWho: setPf('who'), onPfFrom: setPf('d0', true), onPfTo: setPf('d1', true),
        pfBusy: bz.hit.length > 0, pfBusyTxt: bz.hit.length ? f.who + ' is on ' + bz.hit[0].title + ' until ' + wkLabel(bz.until) + '. Overlaps ' + bz.days + (bz.days === 1 ? ' day.' : ' days.') : '',
        pfSave: bz.hit.length ? 'Add anyway' : 'Add piece',
        pfCancel: () => this.setState({ pf: null }),
        pfAdd: () => { const st = this.state, g = st.pf; const t = (g.title || '').trim(); if (!t) { this.say('Give the piece a name first.'); return; }
          const d1 = Math.max(g.d1, g.d0 + 1), sp = Math.max(1, pfP.end - pfP.start);
          this.setState({ pf: null, pieces: Object.assign({}, st.pieces, { [g.id]: (st.pieces[g.id] || []).concat([[g.who, t, Math.max(0, (g.d0 - pfP.start) / sp), Math.min(1, (d1 - pfP.start) / sp)]]) }) });
          this.say(t + ' added to ' + pfX.title + ' for ' + g.who + ', ' + wkLabel(g.d0) + ' – ' + wkLabel(d1) + '. ' + g.who + ' was notified.'); } };
    }
    const trackLeads = trackTeams.filter(t => t !== 'Co-presidents').map(t => (s.leads[t] || t) + ' (' + t + ')');
    const mk = byId.mock, bk = byId.build;
    const mockNew = wkLabel(endOf('mock') + GROW), buildNew = wkLabel(endOf('build') + GROW);
    const squeeze = endOf('build') - (endOf('mock') + GROW);
    const optLabels = ['Move Applications open to ' + wkLabel(appsDay + 7),
      'Keep ' + wkLabel(appsDay) + ': Tech builds in ' + squeeze + ' days instead of 14',
      'Cut scope: a holding page goes live ' + wkLabel(appsDay)];
    const opt = s.tlOpt || 0;
    const stVals = Object.assign(pfVals, {
      tlIsPlan: true, tlIsLoad: false,
      tlLevel: isTeam ? trackName + ': who does what' : 'Project', tlLevelShort: isTeam ? 'Team' : 'Track',
      tlHint: isTeam ? 'Pinch out or ⌘/Ctrl + scroll to go back to the whole project.' : 'Pinch in or ⌘/Ctrl + scroll over a track to see who does what.',
      tlOutSt: byTeam ? 'background: transparent; color: #6B5E54' : 'background: #4A4036; color: #F4F1EA',
      tlInSt: byTeam ? 'background: #4A4036; color: #F4F1EA' : 'background: transparent; color: #6B5E54',
      tlOutPressed: byTeam ? 'false' : 'true', tlInPressed: byTeam ? 'true' : 'false',
      tlInLbl: 'Zoom into ' + trackName + ': see who does what',
      tlZoomIn: () => this.setState({ tlGroup: 'team', tlZoom: 'Week', sel: null }),
      tlZoomOut: () => this.setState({ tlGroup: 'track', tlZoom: 'Week', sel: null }),
      tlWheel: (e) => {
        if (!e || !(e.ctrlKey || e.metaKey)) return;
        if (e.preventDefault) e.preventDefault();
        const now = Date.now(); if (this._wz && now - this._wz < 400) return; this._wz = now;
        if (e.deltaY < 0 && !isTeam) {
          let name = byTeam ? teamSel : trackName;
          const el = e.currentTarget;
          if (el && el.getBoundingClientRect) {
            const x = e.clientX - el.getBoundingClientRect().left + (el.scrollLeft || 0);
            const hit = colRanges.find(c => x >= c.x0 && x <= c.x0 + c.w);
            if (hit) name = hit.key;
          }
          this.setState(byTeam ? { tlZoom: 'Team', tlTeam: name, sel: null } : { tlZoom: 'Team', tlTrack: name, sel: null });
        } else if (e.deltaY > 0 && isTeam) this.setState({ tlZoom: 'Week' });
      },
      tlViews: [['plan', 'Plan'], ['load', 'Team load']].map(([k, l]) => ({ label: l, pressed: (s.tlView || 'plan') === k ? 'true' : 'false',
        st: (s.tlView || 'plan') === k ? 'background: #4A4036; color: #F4F1EA' : 'background: transparent; color: #6B5E54', pick: () => this.setState({ tlView: k }) })),
      tlZooms: ['Team', 'Week', 'Month', 'Quarter'].map(z => ({ label: z, pressed: tlZoom === z ? 'true' : 'false',
        st: tlZoom === z ? 'background: #4A4036; color: #F4F1EA' : 'background: transparent; color: #6B5E54', pick: () => this.setState({ tlZoom: z }) })),
      tlTeamOn: isTeam, tlBackAll: () => this.setState({ tlZoom: 'Week' }),
      tlTracks: PLAN.map(p => ({ label: p.name, pressed: p.name === trackName ? 'true' : 'false',
        st: p.name === trackName ? 'background: #4A4036; color: #F4F1EA' : 'background: #EFEAE0; color: #4A4036', pick: () => this.setState({ tlTrack: p.name }) })),
      tlSideSt: `left: ${sideX}px; top: ${TOP}px`, tlSideTitle: byTeam ? teamSel : trackName,
      tlBackLbl: byTeam ? '← All teams' : '← All tracks', tlSideHand: !byTeam,
      tlPlanAria: byTeam ? (isTeam ? teamSel + ': who does what' : 'Plan by team') : (isTeam ? trackName + ': who does what' : 'Plan by track of work'),
      tlSideIntro: byTeam
        ? (teamSel === 'Co-presidents' ? 'You and Alex split' : (s.leads[teamSel] || 'The lead') + ' (' + teamSel + ' lead) splits') + ' the team’s blocks between people. An empty stretch means nothing is scheduled for that person yet.'
        : 'Co-presidents set these blocks and their due dates. ' + (trackLeads.length ? trackLeads.join(' and ') : 'The co-presidents') + (trackLeads.length > 1 ? ' split' : ' splits') + ' each block across their team.',
      tlSideLeads: (trackLeads.length ? trackLeads.join(' and ') : 'The co-presidents') + (trackLeads.length > 1 ? ' split' : ' splits') + ' each block across their team.',
      stRuler, stHeads, stHats, stItems, stBufs, stAdds, stWpx: (stW + (byTeam && !isTeam && clashEnd ? 380 : 0)) + 'px', stHpx: f1(yd(92) + 56) + 'px', stLineW: (stW - RUL + 8) + 'px',
      stCaps, stMove: chg ? 'on' : 'off',
      todayOn, todayLineSt: `top: ${f1(yd(todayDay))}px`, todayLblSt: `top: ${f1(yd(todayDay) - 9)}px`,
      clashShow: !!clashEnd, clashSt: `left: ${isTeam ? sideX : byTeam ? stW + 12 : RUL + 3 * (CW + CG)}px; top: ${f1(yd(clashEnd || 0) - 10)}px`,
      clashTxt: '← Build website now ends ' + wkLabel(clashEnd || 0) + ', ' + ((clashEnd || 0) - appsDay) + ' days after applications open',
      tlLegendShow: isWk,
      tlPreview: () => this.setState({ tlRipple: true, tlView: 'plan', sel: null }),
      tlOpts: optLabels.map((l, i) => ({ label: l, checked: opt === i ? 'true' : 'false',
        bg: opt === i ? 'background: #F4F1EA' : 'background: transparent',
        dot: opt === i ? 'width: 16px; height: 16px; border-radius: 8px; border: 5px solid #4A4036; box-sizing: border-box; background: #FFFDF8; flex: none' : 'width: 16px; height: 16px; border-radius: 8px; border: 2px solid #857A6D; box-sizing: border-box; flex: none',
        pick: () => this.setState({ tlOpt: i }) })),
      tlApprove: () => {
        const o = this.state.tlOpt || 0;
        const mt = this.state.tasks.find(x => x.id === 'mock'), bt = this.state.tasks.find(x => x.id === 'build');
        const mNew = wkLabel(dayOf(mt.target) + GROW);
        const bNew = o === 1 ? bt.target : wkLabel(dayOf(bt.target) + GROW);
        const tasks = this.state.tasks.map(x => x.id === 'mock' ? Object.assign({}, x, { target: mNew, projected: mNew })
          : x.id === 'build' ? Object.assign({}, x, { target: bNew, projected: bNew }) : x);
        const a0 = this.state.appsDay || 78;
        const msg = 'Approved. Website mockups is now due ' + mNew + ', ' + ['and applications open ' + wkLabel(a0 + 7) + '.',
          'and Build website stays due ' + bNew + '.', 'and a holding page goes live ' + wkLabel(a0) + '.'][o];
        const was = this.snap();
        this.setState({ tasks, appsDay: o === 0 ? a0 + 7 : a0, tlMoved: o === 1 ? { mock: true } : { mock: true, build: true }, tlRipple: false, tlDone: msg, dismissed: Object.assign({}, this.state.dismissed, { mock: 'moved' }) });
        this.say(msg, was);
      },
      tlDecline: () => { const was = this.snap(); this.setState({ tlRipple: false, tlNo: true }); this.say('Declined. Website mockups stays due ' + mk.target + ', and ' + mk.owner + ' was told.', was); },
      tlCancel: () => this.setState({ tlRipple: false })
    });

    // overview: every number comes from the same tasks and dates as the other views
    const ST = { 'Done': 'background: #4A4036', 'In progress': 'background: #A69C8C', 'To do': 'background: #FFFDF8; border: 1.5px solid #857A6D' }, STN = ['Done', 'In progress', 'To do'];
    const nOf = (st) => D.filter(x => x.status === st).length, plural = (n, w) => n + ' ' + w + (n === 1 ? '' : 's');
    const likely = (x) => Math.max(dayOf(x.target) || 0, x.late ? dayOf(x.projected) : 0);
    const planned = D.filter(x => dayOf(x.target) != null && dayOf(x.target) < todayDay).length, nDone = nOf('Done');
    const split = STN.map(st => ({ label: st, n: String(nOf(st)), st: ST[st] }));
    // "On plan" would read wrong while a fixed date is tight, so the line stays empty then
    const tight = [[appsDay, D.filter(x => ['mock', 'build', 'host', 'apps'].includes(x.id))], [readyDay, D]].some(([day, xs]) => xs.some(x => x.status !== 'Done' && day - likely(x) <= 2));
    const ov = { done: String(nDone), total: String(D.length), split: split.filter(k => k.n !== '0'), keys: split,
      pace: !todayOn ? (tight ? '' : 'Nothing is due yet.') : nDone < planned ? 'Behind plan: ' + planned + ' tasks were due by now.' : tight ? '' : 'On plan: ' + planned + ' were due by now.',
      teams: TEAMS.map(name => {
        const ts = D.filter(x => x.team === name).sort((a, b) => STN.indexOf(a.status) - STN.indexOf(b.status) || (dayOf(a.target) || 0) - (dayOf(b.target) || 0)), lateTs = ts.filter(x => x.late), late = lateTs.length, one = late === 1 ? lateTs[0] : null, showTeam = () => this.setState({ tab: 'board', tlGroup: 'team', tlZoom: 'Team', tlTeam: name }), dn = ts.filter(x => x.status === 'Done').length;
        const nx = ts.filter(x => x.status !== 'Done').sort((a, b) => (dayOf(a.target) || 0) - (dayOf(b.target) || 0))[0];
        return { ...pin('group:' + name), name, done: dn + ' of ' + ts.length, timing: !ts.length ? '—' : dn === ts.length ? 'Finished' : late ? late + ' likely late' : 'On track', isLate: dn < ts.length && late > 0, notLate: !(dn < ts.length && late > 0), lpk: one ? one.pk : '', lpn: one ? one.pn : '', lateAria: one ? late + ' likely late: open ' + one.title : late + ' likely late: show ' + name + ' on the board', openLate: one ? one.open : showTeam, next: nx ? nx.target + ' · ' + nx.title : '—',
          aria: 'Show ' + name + ' on the board', open: showTeam,
          cells: ts.map(x => ({ pk: x.pk, pn: x.pn, open: x.open, aria: x.aria, tip: x.title + ' · ' + (x.status === 'In progress' ? x.pct + '%' : x.status),
            st: 'background: ' + (x.status === 'Done' ? FILL[name] : x.status === 'In progress' ? 'linear-gradient(90deg, ' + FILL[name] + ' ' + x.pct + '%, ' + TINT[name] + ' ' + x.pct + '%)' : TINT[name]) })) };
      }) };

    // only things someone is stuck on until you decide or step in; your own tasks stay on the board
    const needs = [];
    D.forEach(x => {
      const n = { pk: x.pk, pn: x.pn, due: dayOf(x.target), av: this.avatar(x.owner), open: x.open, shut: true, planning: false };
      if (x.id === 'mock' && askOn) {
        const over = dayOf(buildNew) - appsDay;
        needs.push(Object.assign(n, { title: x.owner + ' needs 1 more week on ' + x.title,
          sub: 'Build website would end ' + buildNew + (over > 0 ? ', ' + over + (over === 1 ? ' day' : ' days') + ' after applications open' : ''),
          shut: !preview, planning: preview, b1: 'Choose a plan', first: stVals.tlPreview, b2: 'Decline', second: stVals.tlDecline }));
      } else if (x.behind && x.late && x.owner !== 'You' && !s.nudged[x.id] && (x.ev.lead || s.helped[x.id])) {
        const days = dayOf(x.projected) - dayOf(x.target), dTxt = days + (days === 1 ? ' day' : ' days');
        needs.push(Object.assign(n, { title: s.helped[x.id] ? x.owner + ' asked for help with ' + x.title : x.title + ' will likely finish ' + dTxt + ' late',
          sub: x.ev.line.split(' · ')[0] + (s.helped[x.id] ? '. Likely ' + dTxt + ' late' : '. ' + x.owner + ' hasn’t replied in ' + x.ev.when.replace(' ago', '')),
          b1: 'Message ' + x.owner, first: () => { const was = this.snap(), c = this.state.comments || {};
            this.setState({ nudged: Object.assign({}, this.state.nudged, { [x.id]: true }),
              comments: Object.assign({}, c, { [x.id]: (c[x.id] || []).concat([{ who: 'You', when: 'just now', text: '@' + x.owner + ' this looks about ' + dTxt + ' late. What would help you catch up?' }]) }) });
            this.say('Message sent. This comes back if ' + x.owner + ' hasn’t replied in 2 days.', was); },
          b2: 'Move to ' + x.projected, second: () => { const was = this.snap(); this.updTask(x.id, { target: x.projected });
            this.setState({ dismissed: Object.assign({}, this.state.dismissed, { [x.id]: 'moved' }) }); this.say(x.title + ' is now due ' + x.projected + '.', was); } }));
      }
    });
    needs.sort((a, b) => a.due - b.due);
    const attention = s.needAll ? needs : needs.slice(0, 3);

    // selected task
    let sel = null;
    if (s.sel) {
      const x = D.find(y => y.id === s.sel);
      const segBase = 'flex: 1; height: 36px; border: 0; border-radius: 999px; font-size: 14px; font-weight: 500; ';
      const statusBtns = ['To do', 'In progress', 'Done'].map(label => ({ label, on: x.status === label ? 'true' : 'false',
        style: segBase + (x.status === label ? 'background: #F4F1EA; color: #4A4036; font-weight: 600' : 'background: transparent; color: #F4F1EA'),
set: () => this.moveTask(x.id, label) }));
      const blocking = D.filter(y => y.waitsOn === x.id).map(y => ({ title: y.title, team: y.team, color: y.color, fg: FG(y.team), open: y.open }));
      const helpers = people.filter(p => p.load < 50 && p.team !== 'Co-presidents' && p.name !== x.owner && p.name !== x.helper)
        .sort((a, b) => (a.team === x.team ? 0 : 1) - (b.team === x.team ? 0 : 1)).slice(0, 2)
        .map(p => ({ name: p.name, av: p.av, team: p.team, loadTxt: 'has time (' + p.load + '%)', add: () => { this.updTask(x.id, { helper: p.name }); this.say(p.name + ' added as helper on ' + x.title + '. ' + x.owner + ' and ' + p.name + ' were notified.'); } }));
      const INFO = this.taskInfo()[x.id] || ['', '', '', '', ''];
      const linked = !!INFO[1]; const connected = linked && (s.conn[INFO[1]] || s.week9);
      const pk = s.week9 ? 'status' : 'draft';
      const onPct = (e) => { const v = Math.max(0, Math.min(100, +e.target.value || 0)); const st = v === 0 ? 'To do' : (v === 100 ? 'Done' : 'In progress');
        this.updTask(x.id, Object.assign({ [pk]: st }, s.week9 ? { pct: v } : { draftPct: v })); };
      // progress is counted, never estimated: from the linked tool, or from pieces ticked off
      const COUNTS = { mock: [10, 'screens marked Ready'], brand: [4, 'pages marked Final'], build: [12, 'pull requests merged'], apps: [6, 'pull requests merged'],
        host: [3, 'deploy checks passing'], outreach: [40, 'sponsors contacted'], logos: [8, 'logos received'] };
      const cnt = connected ? COUNTS[x.id] : null;
      const pcs = SUBS[x.id] || [];
      const pdSaved = (s.pieceDone || {})[x.id];
      const pd = pcs.map((p, i) => x.status === 'Done' || (pdSaved && !cnt ? !!pdSaved[i] : i < Math.round(x.pct / 100 * pcs.length)));
      const nDone = pd.filter(Boolean).length;
      const togglePiece = (i) => () => {
        const next = pd.slice(); next[i] = !next[i];
        const c = next.filter(Boolean).length, v = Math.round(c / pcs.length * 100);
        const st = c === 0 ? 'To do' : (c === pcs.length ? 'Done' : 'In progress');
        this.setState({ pieceDone: Object.assign({}, this.state.pieceDone || {}, { [x.id]: next }) });
        this.updTask(x.id, Object.assign({ [pk]: st }, s.week9 ? { pct: v } : { draftPct: v }));
      };
      const setPieces = (next, done) => { this.setState({ pieces: Object.assign({}, this.state.pieces, { [x.id]: next }), pieceDone: Object.assign({}, this.state.pieceDone || {}, { [x.id]: done || pd }) });
        if (done && !cnt && x.status === 'In progress' && next.length) this.updTask(x.id, { [s.week9 ? 'pct' : 'draftPct']: Math.round(done.filter(Boolean).length / next.length * 100) }); };
      const editPiece = (i, k) => (e) => setPieces(pcs.map((p, j) => j === i ? p.map((v, m) => m === k ? e.target.value : v) : p));
      const crew = crewOf(x), tell = (t) => this.say(t);
      const iso = (d) => new Date(Date.UTC(2026, 9, 19 + d)).toISOString().slice(0, 10);
      const waitsChain = (id) => { for (let y = byId[id], n = 0; y && n < 30; y = byId[y.waitsOn], n++) if (y.id === x.id) return true; return false; };
      const descV = x.desc != null ? x.desc : INFO[0];
      const titleV = s.titleDraft && s.titleDraft.id === x.id ? s.titleDraft.v : x.title;
      const progW = cnt ? x.pct : pcs.length ? Math.round(nDone / pcs.length * 100) : (x.status === 'Done' ? 100 : 0);
      const lateDays = x.late ? (dayOf(x.projected) - dayOf(x.target)) : 0;
      const ALL = ((s.week9 ? (this.seedComments()[x.id] || []) : []).concat((s.comments || {})[x.id] || []));
      const ownerP = people.find(p => p.name === x.owner) || {};
      const parts = (t) => t.split(/(@\w+)/).filter(Boolean).map(t2 => ({ t: t2, st: t2[0] === '@' ? 'font-weight: 600; background: #EFEAE0; border-radius: 4px; padding: 0 2px' : '' }));
      const postComment = () => {
        const st = this.state; const text = (st.cDraft || '').trim(); if (!text) return;
        const add = [{ who: 'You', when: 'just now', text }];
        if (/@taskmaster/i.test(text)) add.push({ who: 'TaskMaster', when: 'just now', text: x.ev && x.id === 'outreach' ? 'Checked the Sponsor outreach Sheet: 14 of 40 contacted, 2 more since Monday. Still about 5 days behind pace at this rate.'
          : connected ? 'Checked ' + INFO[3] + ': ' + x.pct + '% done. ' + (x.late ? 'Still projected ' + x.projected + ', ' + lateDays + ' days after the due date.' : 'On track for ' + x.target + '.')
          : linked ? INFO[3] + " isn't connected yet, so I can't check it. Connect it above, or ask @" + x.owner + ' for an update.'
          : 'No tool is linked to this task, so I can\'t check it myself. I asked @' + x.owner + ' for an update.' });
        const others = (text.match(/@(\w+)/g) || []).map(m => m.slice(1)).filter(n => n.toLowerCase() !== 'taskmaster');
        this.setState({ comments: Object.assign({}, st.comments, { [x.id]: ((st.comments || {})[x.id] || []).concat(add) }), cDraft: '' });
        if (others.length) this.say(others.join(' and ') + (others.length > 1 ? ' were' : ' was') + ' notified.');
      };
      const up = x.up;
      const brickOf = (y, self, ml, i, rel) => { const p = y.status === 'Done' ? 100 : (y.status === 'In progress' ? y.pct : 0);
        return { title: y.title, self, ml, canCut: rel === 'Before', cutLbl: 'Remove dependency on ' + y.title, rel: self ? 'This task' : rel, tagSt: self ? 'background: #4A4036; color: #FFFDF8' : 'background: rgba(255,253,248,0.65)', cid: 'dep-' + i, clip: 'url(#dep-' + i + ')', tint: TINT[y.team], fill: FILL[y.team], fillPx: String(Math.round(p * 3.6)),
          meta: y.team + ' · ' + y.owner + ' · ' + (y.status === 'Done' ? 'Done' : y.status + (p ? ' ' + p + '%' : '') + ' · ' + (y.late ? 'projected ' + y.projected : 'due ' + y.target)),
          aria: (self ? 'This task: ' : 'Open ') + y.title, open: self ? (() => {}) : y.open, cursor: self ? 'cursor: default' : '' }; };
      // a late date always shows what it rests on: the late tasks before this one, then the tool the count came from
      const why = [];
      if (x.late) {
        let y = x, src = null;
        for (let n = 0; y && n < 20; n++) {
          if (y !== x) { const t = y; why.push({ isTask: true, color: FILL[t.team], head: t.title, line: t.late ? 'Likely ' + t.projected + ', due ' + t.target : 'Due ' + t.target, aria: 'Open ' + t.title, open: t.open }); }
          if (y.ev && s.dismissed[y.id] !== 'ontrack') { src = y; break; }
          const id = y.waitsOn; y = id ? D.find(z => z.id === id) : null;
        }
        if (src) { const from = src.ev.from.replace('From: ', '');
          why.push({ isSrc: true, logo: this.logo(this.taskInfo()[src.id][1]), head: src.ev.line.split(' · ')[0].replace(' in Figma', ''), line: src.ev.line.split(' · ').slice(1).join(' · ') + '\n' + from + ' · ' + src.ev.when, aria: 'Open the source: ' + from, open: () => this.say('Prototype: ' + from + ' would open here.') }); }
        else why.length = 0;
      }
      const blockers = D.filter(y => y.waitsOn === x.id);
      const depStack = (up ? [brickOf(decorate(up), false, '0px', 0, 'Before')] : []).concat([brickOf(x, true, '0px', 1)]).concat(blockers.map((y, i) => brickOf(y, false, '0px', i + 2, 'After')));
      // owner picker: who is free on this task's dates, from the plan alone (no capacity or hours)
      const oP = POS[x.id] || { start: Math.max(0, (dayOf(x.target) || 0) - 7), end: dayOf(x.target) || 0 };
      const oS = oP.start, oE = Math.max(oP.end, oP.start + 1);
      const busyOf = (name) => busyIn(name, oS, oE, x.id);
      const optsAll = s.people.map(p => Object.assign({ p }, busyOf(p.name)))
        .sort((a, b) => (a.p.team === x.team ? 0 : 1) - (b.p.team === x.team ? 0 : 1));
      const assign = (nm, extra) => { const np = s.people.find(p => p.name === nm);
        this.setState({ ownerOpen: null, ownerAsk: null, pieces: Object.assign({}, this.state.pieces, { [x.id]: pcs.map(p => p[0] === x.owner ? [nm].concat(p.slice(1)) : p) }),
          tasks: this.state.tasks.map(t => t.id === x.id ? Object.assign({}, t, { owner: nm, team: np ? np.team : x.team, helpers: t.helpers.filter(h => h !== nm) }, extra) : t) }); };
      const adding = s.pickMode === 'add';
      const optRow = (o) => { const cur = !adding && o.p.name === x.owner, busy = o.hit.length > 0;
        return { name: o.p.name, team: o.p.team, av: this.avatar(o.p.name), cur: cur ? 'true' : 'false', bg: cur ? 'background: #F4F1EA' : 'background: transparent',
          hasLine: cur || busy, line: (cur ? 'Owner now' + (busy ? ' · ' : '') : '') + (busy ? o.hit[0].title + ' until ' + wkLabel(o.until) + (o.hit.length > 1 ? ' and ' + (o.hit.length - 1) + ' more' : '') : ''),
          hasTag: busy, tag: 'Overlaps ' + o.days + (o.days === 1 ? ' day' : ' days'),
          pick: () => { if (adding) { this.updTask(x.id, { helpers: x.helpers.concat([o.p.name]) }); this.setState({ ownerOpen: null }); tell(o.p.name + ' added to ' + x.title + '.' + (s.shared ? ' They were notified.' : '')); return; }
            if (cur) { this.setState({ ownerOpen: null }); return; }
            if (!busy) { assign(o.p.name, {}); this.say(x.title + ' reassigned from ' + x.owner + ' to ' + o.p.name + '. Both were notified.'); return; }
            this.setState({ ownerOpen: null, ownerAsk: { id: x.id, name: o.p.name } }); } };
      };
      const pickFrom = optsAll.filter(o => !adding || !crew.includes(o.p.name));
      const freeOpts = pickFrom.filter(o => !o.hit.length).map(optRow), busyOpts = pickFrom.filter(o => o.hit.length).map(optRow);
      const askO = s.ownerAsk && s.ownerAsk.id === x.id ? optsAll.find(o => o.p.name === s.ownerAsk.name) : null;
      const ask = askO && askO.hit.length ? { name: askO.p.name, first: askO.hit[0], until: askO.until, days: askO.days } : null;
      sel = Object.assign({}, x, {
        crew: crew.map((n, i) => ({ name: n, team: (people.find(p => p.name === n) || {}).team || '', av: this.avatar(n), isOwner: i === 0, isHelper: i > 0, removeLbl: 'Remove ' + n,
          remove: () => { const had = pcs.some(p => p[0] === n);
            this.setState({ tasks: this.state.tasks.map(t => t.id === x.id ? Object.assign({}, t, { helpers: t.helpers.filter(h => h !== n) }) : t),
              pieces: Object.assign({}, this.state.pieces, { [x.id]: pcs.map(p => p[0] === n ? [x.owner].concat(p.slice(1)) : p) }) });
            tell(n + ' removed.' + (had ? ' ' + x.owner + ' now has their pieces.' : '')); } })),
        addToggle: () => this.setState({ ownerOpen: s.ownerOpen === x.id && adding ? null : x.id, pickMode: 'add', ownerAsk: null }), addExp: s.ownerOpen === x.id && adding ? 'true' : 'false', pickLbl: adding ? 'Add an assignee' : 'Choose an owner',
        titleVal: titleV, titleRows: String(Math.max(1, Math.ceil(titleV.length / 36))),
        onTitle: (e) => { const v = e.target.value.replace(/\n/g, ''); this.setState({ titleDraft: { id: x.id, v } }); if (v.trim()) this.updTask(x.id, { title: v.trim() }); },
        statusOpts: statusBtns.map(b => ({ v: b.label, l: b.label })),
        dueIso: iso(dayOf(x.target) || 0),
        onDue: (e) => { const ms = Date.parse(e.target.value + 'T00:00:00Z'); if (isNaN(ms)) return; const d = Math.round((ms - Date.UTC(2026, 9, 19)) / 864e5); if (d < 0 || d > 90) return;
          const raw = this.state.tasks.find(t => t.id === x.id), lbl = wkLabel(d), pj = dayOf(raw.projected); this.updTask(x.id, { target: lbl, projected: raw.status === 'Done' ? raw.projected : pj > d && pj > dayOf(raw.target) ? raw.projected : lbl });
          if (raw.ev && d >= pj) this.setState({ dismissed: Object.assign({}, this.state.dismissed, { [x.id]: 'moved' }) }); },
        noUp: !up, linked, why, hasWhy: why.length > 0, cutDep: () => this.updTask(x.id, { waitsOn: null, slip: '', projected: x.status === 'Done' ? 'Done' : x.ev ? x.projected : x.target }),
        depVal: x.waitsOn || '', depOpts: [{ v: '', l: '+\u2003Add a dependency' }].concat(D.filter(y => y.id !== x.id && !waitsChain(y.id)).map(y => ({ v: y.id, l: y.title }))),
        onDep: (e) => { const id = e.target.value, u = D.find(y => y.id === id), n = u && u.late ? dayOf(u.projected) - dayOf(u.target) : 0;
          this.updTask(x.id, { waitsOn: id || null, slip: n ? n + (n === 1 ? ' day' : ' days') : '', projected: x.status === 'Done' ? 'Done' : wkLabel(Math.min(90, dayOf(x.target) + n)) }); },
        desc: descV, descRows: String(Math.max(2, Math.ceil(descV.length / 38))), onDesc: (e) => this.updTask(x.id, { desc: e.target.value }),
        whoOpts: s.people.map(p => ({ v: p.name, l: p.name })),
        addPiece: () => setPieces(pcs.concat([[x.owner, 'New piece', 0, 1]]), pd.concat([false])), lateBy: lateDays + (lateDays === 1 ? ' day late' : ' days late'), onPct, pct: x.pct,
        progLbl: cnt ? Math.round(x.pct / 100 * cnt[0]) + ' of ' + cnt[0] + ' ' + cnt[1] : pcs.length ? nDone + ' of ' + pcs.length + ' pieces done' : '',
        progAria: cnt ? Math.round(x.pct / 100 * cnt[0]) + ' of ' + cnt[0] + ' ' + cnt[1] : nDone + ' of ' + pcs.length + ' pieces done',
        hasBar: !!cnt || pcs.length > 0, 
        pieces: pcs.map(([who, title], i) => ({ who, title, id: 'pz-' + i, whoId: 'pzw-' + i, canTick: !cnt, tickLbl: 'Done: ' + title, onTitle: editPiece(i, 1), onWho: editPiece(i, 0),
          removeLbl: 'Remove ' + title, remove: () => setPieces(pcs.filter((_, j) => j !== i), pd.filter((_, j) => j !== i)), on: pd[i] ? 'true' : 'false', mark: pd[i] ? '✓' : '', toggle: togglePiece(i),
          boxSt: pd[i] ? 'background: #4A4036; color: #F4F1EA' : 'border: 1.5px solid #4A4036', txtSt: pd[i] && !cnt ? 'color: #6B5E54; text-decoration: line-through' : '' })),
        trackMark: linked ? INFO[2] : '—', trackLogo: linked ? this.logo(INFO[1]) : '', trackLogoShow: linked ? 'block' : 'none', noLogo: !linked, trackName: linked ? INFO[3] + ' · ' + INFO[4].split(' · ')[0] : 'Updated by hand',
        trackNeedsAct: !connected, trackActLabel: linked ? 'Connect' : 'Link a tool',
        trackAct: linked ? () => { this.setState({ conn: Object.assign({}, this.state.conn, { [INFO[1]]: true }) }); this.say(INFO[3] + ' connected. TaskMaster will track this task from it.'); } : () => this.say('Prototype: pick a sheet, repo or file to track this task.'),
        comments: ALL.map(c => ({ who: c.who, when: c.when, av: this.avatar(c.who), parts: parts(c.text) })), noComments: ALL.length === 0,
        mentions: [{ label: '@' + x.owner, use: () => this.setState({ cDraft: '@' + x.owner + ' ' }) }, { label: '@TaskMaster check progress', use: () => this.setState({ cDraft: '@TaskMaster check the latest progress on this' }) }],
        postComment,
        ownerOpen: s.ownerOpen === x.id, ownerExp: s.ownerOpen === x.id && !adding ? 'true' : 'false',
        ownerAria: 'Task owner: ' + x.owner + '. Change owner',
        ownerToggle: () => this.setState({ ownerOpen: s.ownerOpen === x.id && !adding ? null : x.id, pickMode: 'owner', ownerAsk: null }),
        freeHead: 'Free on ' + wkLabel(oS) + ' – ' + wkLabel(oE), freeOpts, busyOpts, hasBusy: busyOpts.length > 0,
        askShow: !!ask, askHead: ask ? ask.name + ' is on ' + ask.first.title + ' until ' + wkLabel(ask.until) + '.' : '',
        askBody: ask ? 'These would overlap for ' + ask.days + (ask.days === 1 ? ' day.' : ' days.') : '',
        askLaterLbl: ask ? 'Start after ' + wkLabel(ask.until) : '',
        askLater: () => { if (!ask) return; const due = wkLabel(ask.until + (oE - oS)); assign(ask.name, { target: due, projected: due }); this.say(x.title + ' given to ' + ask.name + ', starting after ' + wkLabel(ask.until) + '. Due date moved to ' + due + '.'); },
        askKeep: () => { if (ask) { assign(ask.name, {}); this.say(x.title + ' given to ' + ask.name + '. They overlap with ' + ask.first.title + ' for ' + ask.days + ' days.'); } },
        askOther: () => this.setState({ ownerAsk: null, ownerOpen: x.id, pickMode: 'owner' }),
        askHasFoot: !!ask && blocking.length > 0, askFoot: blocking.length ? 'Also moves ' + blocking.map(b => b.title).join(' and ') : '',
        target: x.target, onStatus: (e) => { const b = statusBtns.find(y => y.label === e.target.value); if (b && b.on === 'false') b.set(); },
        statusBg: x.status === 'Done' ? FILL[x.team] : (x.status === 'In progress' ? 'linear-gradient(90deg, ' + FILL[x.team] + ' ' + Math.max(x.pct, 10) + '%, ' + TINT[x.team] + ' ' + Math.max(x.pct, 10) + '%)' : TINT[x.team]),
        projSt: x.late ? HL : '', w: progW + '%', tint: TINT[x.team], fillC: FILL[x.team],
        evNum: x.ev ? (x.ev.line.match(/^\d+ of \d+/) || [''])[0] : '', evRest: x.ev ? x.ev.line.replace(/^\d+ of \d+/, '') : '',
        sourceTxt: x.pct + '% · ' + (x.auto ? 'from ' + x.source + ', updated automatically' : 'updated by hand'),
        statusBtns, showEv: x.behind, evLine: x.ev ? x.ev.line : '', evPace: x.ev ? x.ev.pace : '', evFrom: x.ev ? x.ev.from : '', evWhen: x.ev ? x.ev.when : '',
        onTrack: () => { this.setState({ dismissed: Object.assign({}, s.dismissed, { [x.id]: 'ontrack' }) }); this.say('Noted. TaskMaster will check in less often about ' + x.title + '.'); },
        moveDate: () => { this.updTask(x.id, { target: x.projected }); this.setState({ dismissed: Object.assign({}, s.dismissed, { [x.id]: 'moved' }) }); this.say('Target moved to ' + x.projected + '. Teams waiting on this were updated.'); },
        askHelp: () => { this.setState({ helped: Object.assign({}, s.helped, { [x.id]: true }), nudged: Object.assign({}, s.nudged, { [x.id]: false }) }); this.say('The co-presidents were notified.'); },
        hasDep: !!up, depBlocked: x.blocked && x.late, depReady: !!up && x.upDone,
        movedNote: up ? 'Moved ' + lateDays + (lateDays === 1 ? ' day' : ' days') + ' later because ' + up.title + ' (' + up.team + ') is behind.' : '',
        upTitle: up ? up.title : '', upTeam: up ? up.team : '', upOwner: up ? up.owner : '', upColor: up ? COL[up.team] : '#FFFDF8', upFg: up ? FG(up.team) : '#4A4036',
        upStatus: up ? up.status : '', upProj: up ? decorate(up).projected : '', openUp: up ? open(up.id) : null,
        hasBlocking: blocking.length > 0, blocking, hasDeps: !!up || blocking.length > 0, stack: depStack, hasHelpers: false, helpers: []
      });
      if (sel.depBlocked && !x.slip) sel.depBlocked = false;
    }

    // tools
    const TOOLS = [
      ['sheets', 'GS', 'Google Sheets', 'Read Sponsor outreach'],
      ['github', 'GH', 'GitHub', 'Read hackathon-website'],
      ['figma', 'Fi', 'Figma', 'Read Website file'],
      ['chat', 'Dc', 'Discord', 'Send reminders']
    ];
    const tools = TOOLS.map(([k, mark, name, reads]) => {
      const on = s.conn[k];
      return { mark, name, reads, logo: this.logo(k), logoShow: 'block', pressed: on ? 'true' : 'false', btnLabel: on ? 'Connected' : 'Allow',
        btnStyle: on ? 'background: #E8FF63; color: #4A4036; font-weight: 600' : '',
        toggle: () => this.setState({ conn: Object.assign({}, this.state.conn, { [k]: !on }) }) };
    });
    const nConn = Object.values(s.conn).filter(Boolean).length;

    // wizard
    const WZ = [
      ['Project and deadline', 'What it is, when, how big', 'Hackathon 2027 · Jan 16–17 · 13 tasks drafted', lvl >= 1],
      ['People and contacts', 'Who is on each team, how to reach them', '12 people in 6 groups · 4 email, 8 Discord', lvl >= 2],
      ['Dates', 'Key dates for each task', '5 key dates', lvl >= 3],
      ['Dependencies', 'Who waits on whom', '3 links · 1 outside the club', lvl >= 4],
      ['Connect tools (optional)', 'Track progress automatically', nConn + ' connected', nConn > 0],
      ['Review workspace', 'Check the draft, then share it with the team', '', false]
    ];
    const curIdx = lvl < 4 ? WZ.findIndex(w => !w[3]) : 5;
    const wizard = WZ.map(([label, todo, done, ok], i) => {
      const cur = i === curIdx;
      const sub = ok ? done : (cur ? (i === 5 ? 'Ready: open it from the chat' : 'TaskMaster is asking about this') : todo);
      return { label, sub, mark: ok ? '✓' : String(i + 1),
        dot: ok ? 'background: #4A4036; color: #FFFDF8' : (cur ? 'background: #E8FF63; color: #4A4036' : 'background: #EBE6DC; color: #6B5E54'),
        line: i === 5 ? 'transparent' : (ok ? '#4A4036' : '#E0DACE'), weight: cur || ok ? 600 : 500,
        color: ok || cur ? '#4A4036' : '#6B5E54', subC: '#6B5E54' };
    });

    // chat
    const EDITS = this.planEdits();
    const FILES = { timeline: ['Hackathon 2026 timeline.xlsx', 'Spreadsheet'], sheet: ['Sponsor outreach', 'Google Sheet'] };
    const fileObjs = (ids) => ids.map(id => ({ name: FILES[id][0], kind: FILES[id][1], removeLabel: 'Remove ' + FILES[id][0],
      remove: () => this.setState({ files: this.state.files.filter(f => f !== id) }) }));
    const describing = s.chatTurn < 4;
    const openWs = () => this.setState({ step: 'board', sel: null, askOpen: true, askLog: [], tab: 'timeline', shared: false, week9: false });
    const fmt = (text) => (text || '').split(/\n\n+/).reduce((out, para) => {
      const lines = para.split('\n'); const lead = []; const items = [];
      lines.forEach(l => { if (/^\s*[•\-]\s+/.test(l)) items.push({ t: l.replace(/^\s*[•\-]\s+/, '') }); else if (items.length) items[items.length - 1].t += ' ' + l; else lead.push(l); });
      if (lead.length) out.push({ isP: true, isList: false, text: lead.join(' '), items: [] });
      if (items.length) out.push({ isP: false, isList: true, text: '', items });
      return out; }, []);
    const motion = (delay, i) => delay == null ? '' : 'animation: arrive .5s ease-out both; animation-delay: ' + (parseFloat(delay) + (i || 0) * 0.07) + 's';
    const thread = s.chatLog.map(m => ({
      blocks: fmt(m.text).map((b, i) => Object.assign({}, b, { in: m.arrive != null && !m.tools && !m.offer ? motion(m.arrive, i) : '' })),
      mine: !!m.mine, theirs: !m.mine && !m.tools && !m.offer, isTools: !!m.tools, isOffer: !!m.offer, open: openWs, text: m.text || '',
      files: fileObjs(m.files || []), hasFiles: !!(m.files && m.files.length), tools: m.tools ? tools : [],
      in: m.arrive != null && (m.tools || m.offer) ? motion(m.arrive, 0) : '' }));
    const send = () => {
      const st = this.state; const text = (st.composer || '').trim(); if (!text && !st.files.length) return;
      this.postChat(text, st.files, false);
    };
    const sendFirst = () => {
      const st = this.state; const text = (st.composer || '').trim(); if (!text && !st.files.length) return;
      this.postChat(text, st.files, true);
    };

    // relay panel (board)
    const ASKS = this.asks();
    const pIntro = s.origin === 'import' ? "I imported last year's timeline and moved the dates to this year. What's different this time?"
      : '';
    const toolNames = [['sheets', 'Google Sheets'], ['github', 'GitHub'], ['figma', 'Figma'], ['chat', 'Discord']].filter(x => s.conn[x[0]]).map(x => x[1]);
    const carried = s.origin === 'ai' ? s.chatLog.filter(m => !m.offer).map(m => m.tools
      ? { mine: false, text: toolNames.length ? 'Tool access: ' + toolNames.join(', ') + ' connected.' : 'No tools connected.' }
      : { mine: !!m.mine, text: m.text }) : [];
    // only a reply that arrives while the panel is open fades in; reopening the panel doesn't replay it
    const panelOn = s.step === 'board' && s.askOpen && !s.sel;
    if (!panelOn || !this._panelOn || this._seen > s.askLog.length) this._seen = s.askLog.length;
    this._panelOn = panelOn;
    const fresh = s.askLog.slice(this._seen);
    const askThread = carried.concat(pIntro ? [{ mine: false, text: pIntro }] : []).concat(s.askLog).map(m => ({ mine: m.mine, theirs: !m.mine, text: m.text, hasText: !!m.text, refs: m.refs || [], hasRefs: !!(m.refs && m.refs.length), blocks: fmt(m.text).map((b, i) => Object.assign({}, b, { in: !m.mine && fresh.includes(m) ? motion('.15s', i) : '' })) }));
    const trackOf = (x) => TRACK_OF[x.id] || 'Other';
    const picked = picks.map(k => { const i = k.indexOf(':'), kind = k.slice(0, i), id = k.slice(i + 1);
      return { key: k, kind, id, label: this.pickName(k), list: D.filter(x => kind === 'task' ? x.id === id : kind === 'person' ? crewOf(x).includes(id) : kind === 'status' ? x.status === id : TEAMS.includes(id) ? x.team === id : trackOf(x) === id) }; });
    const daysTxt = (n) => n + (n === 1 ? ' day' : ' days'), and = (a) => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];
    const lateN = (x) => x.late ? dayOf(x.projected) - dayOf(x.target) : 0, downs = (x) => D.filter(y => y.waitsOn === x.id && y.status !== 'Done');
    const whyLate = (x) => !x.late ? x.title + (x.status === 'Done' ? ' is done.' : ' is on track for ' + x.target + '.')
      : x.behind ? x.title + ' will likely finish ' + x.projected + ', ' + daysTxt(lateN(x)) + ' late. The count so far is ' + x.ev.line.replace(' · ', ', with ') + '.'
      : x.up && x.up.status !== 'Done' ? x.title + ' will likely finish ' + x.projected + ', ' + daysTxt(lateN(x)) + ' late, because it waits on ' + x.up.title + ' (' + x.up.team + ').'
      : x.title + ' will likely finish ' + x.projected + ', ' + daysTxt(lateN(x)) + ' late.';
    const line = (x) => '• ' + x.title + ': ' + (x.status === 'Done' ? 'done' : 'due ' + x.target + (x.late ? ', likely ' + daysTxt(lateN(x)) + ' late' : ''));
    const about = (p, lt) => {
      if (p.kind !== 'task') {
        const open = p.list.filter(x => p.id === 'Done' || x.status !== 'Done'), late = open.filter(x => x.late);
        if (/\b(late|behind|track|risk|why)\b/.test(lt)) return late.length ? p.label + ', running late:\n' + late.map(line).join('\n') : 'Nothing is running late for ' + p.label + '.';
        const has = p.kind === 'person' ? (p.id === 'You' ? 'You have ' : p.label + ' has ') : p.label + ': ';
        return open.length ? has + open.length + (p.id === 'Done' ? '' : p.kind === 'status' ? '' : ' open') + (open.length === 1 ? ' task' : ' tasks') + '.\n' + open.map(line).join('\n') : has + 'no open tasks.';
      }
      const x = p.list[0]; if (!x) return p.label + ' is no longer on the plan.';
      if (/\bwho\b/.test(lt)) { const pcs = SUBS[x.id] || []; return (x.owner === 'You' ? 'You own ' : x.owner + ' owns ') + x.title + '.' + (pcs.length ? '\n' + pcs.map(q => '• ' + q[0] + ': ' + q[1]).join('\n') : crewOf(x).length > 1 ? ' ' + and(crewOf(x).slice(1)) + ' also on it.' : ''); }
      if (/\b(wait|waits|waiting|depend|depends|block|blocks|blocked|affect|affects|happens)\b/.test(lt)) { const dn = downs(x);
        return (x.up ? x.title + ' waits on ' + x.up.title + (x.upDone ? ', which is done.' : '.') : x.title + ' doesn’t wait on anything.') + ' ' + (dn.length ? and(dn.map(y => y.title)) + (dn.length === 1 ? ' waits' : ' wait') + ' on it.' : 'Nothing waits on it.'); }
      if (/\b(why|late|behind|track|risk)\b/.test(lt)) return whyLate(x);
      return x.title + (x.status === 'Done' ? ' is done. ' : ' is ' + (x.status === 'To do' ? 'not started' : x.pct + '% done') + ', due ' + x.target + (x.late ? ' and likely ' + daysTxt(lateN(x)) + ' late' : '') + '. ') + (x.owner === 'You' ? 'You own it.' : x.owner + ' owns it.');
    };
    // a request changes the plan straight away and can be undone; a question only answers
    const respond = (text) => {
      const lt = text.toLowerCase().replace(/^(please|can you|could you|would you|can we|could we)\s+/, '').replace(/^please\s+/, '');
      const all = (f) => picked.map(p => about(p, f || lt)).join('\n\n');
      if (!lt || /^(why|who|what|what's|when|how|is|are|does|do|did|which|where|should|will)\b/.test(lt)) return { reply: all() };
      const xs = picked.filter(p => p.kind === 'task' && p.list[0]).map(p => p.list[0]), titles = and(xs.map(x => x.title));
      const said = s.people.map(p => p.name).filter(n => n !== 'You' && new RegExp('\\b' + n + '\\b', 'i').test(text)).concat(/\bto me\b|\badd me\b/.test(lt) ? ['You'] : []);
      const who = said[0] || (picked.find(p => p.kind === 'person') || {}).id;
      if (/^(ask|message|remind|nudge|tell)\b/.test(lt)) {
        const to = who ? [who] : [...new Set(xs.map(x => x.owner))].filter(n => n !== 'You');
        if (!to.length) return { reply: xs.length ? 'You own ' + titles + ', so there’s no one to message.' : 'Select a person or a task, and I’ll message them.' };
        const body = text.replace(/^.*?\b(ask|message|remind|nudge|tell)\b\s*/i, '').replace(new RegExp('^(' + to[0] + '|them|him|her|the owner)\\b[\\s,:]*', 'i'), '').trim() || 'how is this going?';
        const c = Object.assign({}, s.comments || {}); xs.forEach(x => { c[x.id] = (c[x.id] || []).concat([{ who: 'You', when: 'just now', text: to.map(n => '@' + n).join(' ') + ' ' + body }]); });
        return { patch: { comments: c }, toast: 'Message sent to ' + and(to) + '.', reply: 'Sent to ' + and(to) + (xs.length ? ', in the comments on ' + titles : '') + ': “' + body + '”' };
      }
      if (!xs.length) return { reply: all() + '\n\nTo change something, select the task itself.' };
      if (who && /\b(assign|reassign|give|hand|add|move)\b/.test(lt)) {
        const add = /\badd\b/.test(lt), ids = xs.map(x => x.id), me = who === 'You';
        return { patch: { tasks: s.tasks.map(t => !ids.includes(t.id) || t.owner === who ? t : add ? Object.assign({}, t, { helpers: [...new Set(t.helpers.concat([who]))] }) : Object.assign({}, t, { owner: who, helpers: t.helpers.filter(n => n !== who) })) },
          toast: (me ? 'You’re' : who + ' is') + (add ? ' now on ' : ' now the owner of ') + titles + '.', reply: 'Done. ' + (me ? 'You’re' : who + ' is') + (add ? ' now on ' : ' now the owner of ') + titles + '.' };
      }
      const on = /\b(oct|nov|dec|jan)[a-z]*\.?\s+(\d{1,2})\b/.exec(lt), by = /\b(\d+|a|an|one|two|three)\s+(?:more\s+)?(day|week)s?\b/.exec(lt);
      if (on || by) {
        const n = by ? ({ a: 1, an: 1, one: 1, two: 2, three: 3 }[by[1]] || +by[1]) * (by[2] === 'week' ? 7 : 1) * (/\b(earlier|sooner|forward)\b/.test(lt) ? -1 : 1) : 0;
        const to = {}, off = []; xs.forEach(x => { const now = dayOf(x.target), d = on ? dayOf(on[1][0].toUpperCase() + on[1].slice(1) + ' ' + on[2]) : now == null ? null : now + n; if (x.status === 'Done' || d == null || d < 0 || d > 90) off.push(x); else to[x.id] = d; });
        const ok = xs.filter(x => to[x.id] != null); if (!ok.length) return { reply: 'I can’t move ' + titles + ': ' + (off.every(x => x.status === 'Done') ? 'already done.' : 'that’s outside the project dates, Oct 19 to Jan 17.') };
        const dis = Object.assign({}, s.dismissed), tasks = s.tasks.map(t => { const d = to[t.id]; if (d == null) return t; const pj = dayOf(t.projected); if (t.ev && d >= pj) dis[t.id] = 'moved';
          return Object.assign({}, t, { target: wkLabel(d), projected: t.status === 'Done' ? t.projected : pj > d && pj > dayOf(t.target) ? t.projected : wkLabel(d) }); });
        const hit = ok.reduce((a, x) => a.concat(downs(x).filter(y => to[y.id] == null).map(y => y.title + ' (' + y.team + ') waits on ' + (ok.length === 1 ? 'it' : x.title) + ', so ' + (to[x.id] >= dayOf(y.target) ? 'it needs a new date too' : (y.owner === 'You' ? 'you get ' : y.owner + ' gets ') + daysTxt(Math.abs(to[x.id] - dayOf(x.target))).replace(' ', to[x.id] < dayOf(x.target) ? ' more ' : ' fewer ')) + '.')), []);
        return { patch: { tasks, dismissed: dis }, toast: ok.length === 1 ? ok[0].title + ' is now due ' + wkLabel(to[ok[0].id]) + '.' : ok.length + ' tasks have new due dates.',
          reply: 'Done.\n' + ok.map(x => '• ' + x.title + ': ' + x.target + ' → ' + wkLabel(to[x.id])).join('\n') + (hit.length ? '\n\n' + hit.join(' ') : '') + (off.length ? '\n\nNot moved: ' + and(off.map(x => x.title)) + '.' : '') };
      }
      const st = /\b(done|complete|completed|finished)\b/.test(lt) ? 'Done' : /\b(start|started|in progress)\b/.test(lt) ? 'In progress' : /\bto do\b/.test(lt) ? 'To do' : '';
      if (st && xs.length === 1) return xs[0].status === st ? { reply: xs[0].title + ' is already ' + (st === 'Done' ? 'done' : 'in ' + st) + '.' } : { move: [xs[0].id, st], reply: 'Done. ' + xs[0].title + ' is now in ' + st + '.' + (st === 'Done' && downs(xs[0]).length ? ' ' + and(downs(xs[0]).map(y => y.title)) + ' can start.' : '') };
      if (st) return { reply: 'I can change the status of one task at a time here. Select just one.' };
      return { reply: all() + '\n\nIn this prototype I can change due dates, status and people, or send a message.' };
    };
    const pool = (s.week9 ? ASKS.filter(q => !s.asked[q.id]) : []).concat(EDITS.filter(e => !s.edits[e.id] && !(e.id === 'e1' && s.tasks.some(t => t.id === 'mock' && t.target === 'Dec 15'))));
    const one = picked.length === 1 ? picked[0] : null, oneT = one && one.kind === 'task' ? one.list[0] : null, pT = picked.filter(p => p.kind === 'task'), pP = picked.find(p => p.kind === 'person');
    const pickAsks = oneT ? [oneT.late ? 'Why is this late?' : 'Who is working on this?', downs(oneT).length ? 'What waits on this?' : '', oneT.status !== 'Done' ? 'Move it a week later' : '']
      : one ? [one.kind === 'person' ? 'What ' + (one.id === 'You' ? 'am I' : 'is ' + one.id) + ' working on?' : '', 'What is late here?']
      : pP && pT.length ? ['Add ' + (pP.id === 'You' ? 'me' : pP.id) + ' to ' + (pT.length > 1 ? 'these' : 'this'), 'Which are late?'] : ['Which are late?', pT.length > 1 ? 'Move them a week later' : ''];
    const askSuggest = (picked.length ? pickAsks.filter(Boolean).map(label => ({ label })) : pool.slice(0, 3)).map(q => ({ label: q.label, use: () => this.setState({ askComposer: q.label }) }));
    const askSend = () => {
      const st = this.state; const text = (st.askComposer || '').trim(); if (!text && !picked.length && !st.askFiles.length) return;
      const refs = picked.map((p, i) => ({ n: String(i + 1), st: 'flex: none; width: 18px; height: 18px; border-radius: 999px; background: #4A4036; color: #E8FF63; text-align: center', label: p.label })).concat(st.askFiles.map(f => ({ n: 'File', st: 'flex: none; color: #6B5E54; font-weight: 500', label: f })));
      const mine = { mine: true, text, refs }, clear = { askComposer: '', askPicks: [], askFiles: [], picking: false };
      const fileTxt = st.askFiles.length ? 'This prototype can’t read ' + and(st.askFiles) + '. In the product, I’d read it and show you what it changes before touching the plan.' : '';
      if (picked.length || fileTxt) {
        const a = picked.length ? respond(text) : { reply: '' }, log = st.askLog.concat([mine, { mine: false, text: [fileTxt ? a.reply.split('\n\nIn this prototype')[0] : a.reply, fileTxt].filter(Boolean).join('\n\n') }]);
        const was = Object.assign(this.snap(), { askLog: log.concat([{ mine: false, text: 'Undone. The plan is back to how it was.' }]) });
        if (a.move) { this.moveTask(a.move[0], a.move[1]); this.say(this.pickName('task:' + a.move[0]) + ' moved to ' + a.move[1] + '.', was); }
        this.setState(Object.assign({ askLog: log }, clear, a.patch || {}));
        if (a.toast) this.say(a.toast, /^Message/.test(a.toast) ? null : was);
        return;
      }
      const lt = text.toLowerCase();
      const edit = EDITS.find(e => !st.edits[e.id] && e.label.toLowerCase() === lt);
      const q = ASKS.find(x => x.label.toLowerCase() === lt);
      const l = st.askLog.concat([{ mine: true, text }]);
      if (edit) { this.setState(Object.assign(edit.apply(st), { askLog: l.concat([{ mine: false, text: edit.reply }]), askComposer: '', edits: Object.assign({}, st.edits, { [edit.id]: true }) })); this.say(edit.banner + ' Affected owners were notified.'); }
      else this.setState({ askLog: l.concat([{ mine: false, text: q ? q.reply : "In this prototype I can handle the suggested requests. In the product, I'd update the board and show you what it affects first." }]),
        askComposer: '', asked: q ? Object.assign({}, st.asked, { [q.id]: true }) : st.asked });
    };

    const importOpts = [
      ['sheet', "Last year's timeline (Google Sheet)", 'Hackathon 2026 timeline · 18 tasks, 6 teams'],
      ['csv', 'CSV from Asana, Trello or Jira', ''],
      ['notion', 'Notion database', '']
    ].map(([id, title, sub]) => ({ title, sub, hasSub: !!sub, pick: () => this.setState({ importPick: id }),
      style: 'text-align: left; padding: 18px; display: flex; flex-direction: column; gap: 4px; ' + (s.importPick === id ? 'background: #E8FF63' : '') }));

    const tabOn = 'height: 36px; padding: 0 16px; border: 0; border-radius: 999px; font-size: 14px; font-weight: 600; background: #F4F1EA; color: #4A4036';
    const tabOff = 'height: 36px; padding: 0 16px; border: 0; border-radius: 999px; font-size: 14px; font-weight: 500; background: transparent; color: #F4F1EA';

    return {
      isStart: s.step === 'start', isImport: s.step === 'import', isSetup: s.step === 'setup', isBoard: s.step === 'board',
      composer: s.composer, onComposer: (e) => this.setState({ composer: e.target.value }),
      files: fileObjs(s.files), hasFiles: s.files.length > 0, sendFirst,
      addFiles: () => { if (s.files.length < 2) this.setState({ files: ['timeline', 'sheet'] }); else this.say('Prototype: the two sample files are already attached.'); },
      startManual: go('board', { origin: 'manual', tab: 'timeline', askOpen: true, askLog: [], week9: false, shared: false }),
      startImport: go('import', { origin: 'import' }), toStart: go('start'), importOpts,
      doImport: go('board', { origin: 'import', tab: 'timeline', askOpen: true, askLog: [], week9: true, shared: false }),
      wizard, thread, thinking: !!s.thinking, send,
      composerHint: describing ? 'Prototype: a sample answer is filled in' : 'Anything else TaskMaster should know?',
      isDraft: !s.shared, showW9: s.shared && s.week9, showW1: s.shared && !s.week9,
      weekTxt: !s.shared ? 'Only you can see this draft' : (s.week9 ? 'Week 9 of 16' : 'Week 1 of 16'),
      shareOpen: s.shareOpen, openShare: () => this.setState({ shareOpen: true, sel: null }), closeShare: () => this.setState({ shareOpen: false }),
      shareBody: '12 people will get a message with their tasks and dates.',
      doShare: () => { this.setState({ shared: true, shareOpen: false, tab: 'overview', sel: null, askLog: this.state.askLog.concat([{ mine: false, text: 'Shared with 12 people.' }]) }); this.say('Shared with 12 people. Prototype: open the ··· menu to skip ahead to week 9.'); },
      toggleWeek: () => { this.setState(Object.assign({ week9: !s.week9, sel: null }, s.week9 ? {} : { tab: 'overview' })); this.say(s.week9 ? 'Back to week 1.' : 'Skipped ahead to week 9. Progress now comes from the connected tools.'); },
      quietTxt: !s.shared ? 'Nothing to track yet. Tracking starts when you share the project.' : s.week9 ? 'Nothing needs you right now. TaskMaster will tell you if something does.' : 'Nothing needs you yet. TaskMaster will tell you when the data shows something falling behind.',
      isBoardTab: s.tab === 'board', isPeopleTab: s.tab === 'people', vmWrap: s.tab === 'people' || s.tab === 'overview' ? 'display: none' : '',
      isOverviewTab: s.tab === 'overview', toOverviewTab: () => this.setState({ tab: 'overview', sel: null }), vOvPressed: s.tab === 'overview' ? 'true' : 'false', vOvSt: s.tab === 'overview' ? 'background: #4A4036' : 'background: transparent', vOvInk: s.tab === 'overview' ? '#F4F1EA' : '#6B5E54', ov,
      vPpPressed: s.tab === 'people' ? 'true' : 'false', vPpSt: s.tab === 'people' ? 'background: #4A4036' : 'background: transparent', vPpInk: s.tab === 'people' ? '#F4F1EA' : '#6B5E54',
      toBoardTab: () => this.setState({ tab: 'board' }), toPeopleTab: () => this.setState({ tab: 'people', sel: null }),
      tabBoardStyle: s.tab === 'board' ? tabOn : tabOff, tabPeopleStyle: s.tab === 'people' ? tabOn : tabOff,
      tabTimelineStyle: s.tab === 'timeline' ? tabOn : tabOff,
      vTlPressed: s.tab === 'timeline' ? 'true' : 'false', vBdPressed: s.tab === 'board' ? 'true' : 'false',
      vTlSt: s.tab === 'timeline' ? 'background: #4A4036' : 'background: transparent', vBdSt: s.tab === 'board' ? 'background: #4A4036' : 'background: transparent',
      vTlInk: s.tab === 'timeline' ? '#F4F1EA' : '#6B5E54', vBdInk: s.tab === 'board' ? '#F4F1EA' : '#6B5E54', isTimelineTab: s.tab === 'timeline', toTimelineTab: () => this.setState({ tab: 'timeline' }),
      tlWeeks, tlTeams, todayPct: pct(todayDay), ...stVals,
      depBrick: 'M0 4 Q0 0 4 0 L14 0 L20 7 L36 7 L42 0 L356 0 Q360 0 360 4 L360 64 Q360 68 356 68 L42 68 L36 75 L20 75 L14 68 L4 68 Q0 68 0 64 Z',
      attention, hasAttention: needs.length > 0, needCount: String(needs.length), needTitle: 'Needs your attention (' + needs.length + ')', vOvLabel: 'Overview' + (needs.length ? ', ' + needs.length + (needs.length === 1 ? ' needs' : ' need') + ' your attention' : ''),
      needMore: needs.length > 3, needMoreTxt: s.needAll ? 'Show fewer' : 'Show ' + (needs.length - 3) + ' more', needToggle: () => this.setState({ needAll: !s.needAll }), columns, people,
      hasSel: !!sel, sel: sel || {}, closeSel: () => this.setState({ sel: null, cDraft: '', titleDraft: null, ownerOpen: null, ownerAsk: null }),
      showAsk: s.step === 'board' && s.askOpen && !sel, toggleAsk: () => this.setState({ askOpen: !s.askOpen, sel: null, picking: false, askPicks: [] }),
      askPressed: s.askOpen ? 'true' : 'false', askBtnStyle: s.askOpen ? 'background: #4A4036; color: #F4F1EA; border-color: #4A4036' : '', askLabel: s.askOpen ? 'Hide the TaskMaster panel' : 'Ask TaskMaster: opens a side panel', askPanelFill: s.askOpen ? '#F4F1EA' : 'none', askInk: s.askOpen ? '#F4F1EA' : '#4A4036',
      dock: s.step === 'board' && (s.askOpen || sel) ? 'on' : 'off', picking: s.picking ? 'on' : 'off',
      moreOpen: !!s.moreOpen, moreExpanded: s.moreOpen ? 'true' : 'false', toggleMore: () => this.setState({ moreOpen: !s.moreOpen }),
      moreItems: [].concat(s.shared ? [{ label: s.week9 ? 'Prototype: back to week 1' : 'Prototype: skip ahead to week 9', act: () => { const w = s.week9; this.setState(Object.assign({ week9: !w, sel: null, moreOpen: false }, w ? {} : { tab: 'overview' })); this.say(w ? 'Back to week 1.' : 'Skipped ahead to week 9. Progress now comes from the connected tools.'); } }] : [])
        .concat([{ label: 'Project details and team leads', act: () => this.setState({ moreOpen: false, detailsOpen: true, sel: null, pd: Object.assign({}, this.state.proj) }) },
          { label: 'Connected tools', act: () => { this.setState({ moreOpen: false }); this.say('Prototype: connected tools would open here.'); } },
          { label: 'Export as PDF', act: () => { this.setState({ moreOpen: false }); this.say('Prototype: export would start here.'); } }]),
      shareLabel: s.shared ? 'Share' : 'Share with team', shareStyle: 'background: transparent', shareInk: '#4A4036',
      shareAct: s.shared ? () => this.say('Prototype: invite more people or copy a link.') : () => this.setState({ shareOpen: true, sel: null, moreOpen: false }),
      openProfile: () => this.say('Prototype: your profile, notifications and settings would open here.'),
      askRefs: picked.map((p, i) => ({ n: String(i + 1), label: p.label, removeLbl: 'Remove ' + p.label, remove: () => this.setState({ askPicks: this.state.askPicks.filter(k => k !== p.key) }) })),
      askFiles: s.askFiles.map((f, i) => ({ label: f, removeLbl: 'Remove ' + f, remove: () => this.setState({ askFiles: this.state.askFiles.filter((y, j) => j !== i) }) })), hasAskRefs: picked.length + s.askFiles.length > 0,
      onAskFiles: (e) => { const names = [...(e.target.files || [])].map(f => f.name); e.target.value = ''; if (names.length) this.setState({ askFiles: [...new Set(this.state.askFiles.concat(names))] }); },
      togglePick: () => this.setState({ picking: !this.state.picking }), pickPressed: s.picking ? 'true' : 'false', pickSt: s.picking ? 'background: #4A4036; color: #E8FF63' : '', askHint: picked.length ? 'Ask about this, or say what to change' : 'Ask about the project',
      askThread, askSuggest, hasAskSuggest: askSuggest.length > 0, askSend,
      askComposer: s.askComposer, onAskComposer: (e) => this.setState({ askComposer: e.target.value }),
      projName: s.proj.name,
      ownerOpts: s.people.map(p => ({ name: p.name, label: p.name + ' · ' + p.team })),
      openAdd: () => this.setState({ addOpen: true, nt: { title: '', owner: 'You', due: '' } }), closeAdd: () => this.setState({ addOpen: false }),
      nt: s.nt, onNt: ['title', 'owner', 'due'].reduce((o, k) => Object.assign(o, { [k]: (e) => this.setState({ nt: Object.assign({}, this.state.nt, { [k]: e.target.value }) }) }), {}),
      addTask: (e) => { if (e && e.preventDefault) e.preventDefault(); const st = this.state; const t = (st.nt.title || '').trim();
        if (!t) { this.say('Give the task a name first.'); return; }
        const due = (st.nt.due || '').trim().replace(/^(\w{3})\w*\s+(\d+).*$/, (m, a, b) => a.charAt(0).toUpperCase() + a.slice(1, 3).toLowerCase() + ' ' + (+b));
        if (!/^(Oct|Nov|Dec|Jan) \d+$/.test(due)) { this.say('Add a due date between Oct 19 and Jan 17, like "Jan 10".'); return; }
        const op = st.people.find(p => p.name === st.nt.owner) || st.people[0]; const id = 'new' + (st.newN + 1);
        this.setState({ tasks: st.tasks.concat([{ id, title: t, team: op.team, owner: op.name, status: 'To do', target: due, projected: due, pct: 0, source: 'Manual', hours: 3, helpers: [] }]),
          newN: st.newN + 1, addOpen: false, upd: Object.assign({}, st.upd, { [id]: true }) });
        this.say(t + ' added for ' + op.name + ', due ' + due + '.' + (st.shared ? ' ' + op.name + ' was notified.' : '')); },
      detailsOpen: !!s.detailsOpen && !!s.pd, pd: s.pd || s.proj, closeDetails: () => this.setState({ detailsOpen: false }),
      onPd: ['name', 'event', 'ready', 'goal'].reduce((o, k) => Object.assign(o, { [k]: (e) => this.setState({ pd: Object.assign({}, this.state.pd, { [k]: e.target.value }) }) }), {}),
      saveDetails: (e) => { if (e && e.preventDefault) e.preventDefault(); const st = this.state; const name = (st.pd.name || '').trim() || st.proj.name;
        this.setState({ proj: Object.assign({}, st.pd, { name }), detailsOpen: false }); this.say('Project details saved.' + (st.shared ? ' Only people affected by a date change are told.' : '')); },
      leadRows: TEAMS.map((tm, i) => { const lead = (s.leads || {})[tm]; const mem = s.people.filter(p => p.team === tm);
        return { team: tm, bg: COL[tm], fg: FG(tm), lead, av: this.avatar(lead), id: 'lead-' + i, aria: tm + ' lead', count: mem.length + (mem.length === 1 ? ' person' : ' people'),
          opts: mem.map(p => ({ name: p.name })),
          onLead: (e) => { this.setState({ leads: Object.assign({}, this.state.leads, { [tm]: e.target.value }) }); this.say(e.target.value + ' is now the ' + tm + ' lead.'); } }; }),
      cDraft: s.cDraft || '', hasCDraft: !!(s.cDraft || '').trim(), cRows: (s.cDraft || '').trim() ? '3' : '2', clearCDraft: () => this.setState({ cDraft: '' }), meAv: this.avatar('You'), onCDraft: (e) => this.setState({ cDraft: e.target.value }),
      ...vmVals, hasToast: !!s.toast, toast: s.toast, hasUndo: !!s.undo, toastPad: s.undo ? '6px 6px 6px 20px' : '12px 20px',
      undo: () => { clearTimeout(this._tt); this.setState(Object.assign({}, this.state.undo, { toast: '', undo: null })); }
    };
  }
}
