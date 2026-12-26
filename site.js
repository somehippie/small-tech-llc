/* Small Tech LLC: page behaviour. Nothing here animates; the three taps' slide-in is the only motion, and it lives in CSS. */

(function(){
  // Theme switch: override the system setting, remembered in this browser.
  var root = document.documentElement;
  var btn = document.querySelector('.theme-toggle');
  function current(){
    var t = root.getAttribute('data-theme');
    if (t) return t;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  function label(){
    if (!btn) return;
    var next = current() === 'dark' ? 'light' : 'dark';
    btn.textContent = next === 'dark' ? 'Dark theme' : 'Light theme';
    btn.setAttribute('aria-label', 'Switch to the ' + next + ' theme');
  }
  if (btn) {
    btn.addEventListener('click', function(){
      var next = current() === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) {}
      label();
    });
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', label);
    label();
  }
  // Paper is light: print in the light theme, then put the visitor's choice back.
  var printing = false, saved = null;
  window.addEventListener('beforeprint', function(){ printing = true; saved = root.getAttribute('data-theme'); root.setAttribute('data-theme', 'light'); });
  window.addEventListener('afterprint', function(){
    if (!printing) return;
    printing = false;
    if (saved) root.setAttribute('data-theme', saved); else root.removeAttribute('data-theme');
  });
})();

(function(){
  // Screenshots: open the full image in a dialog. Without script, or without <dialog>, the link opens the image.
  var dialog = document.querySelector('.lightbox');
  if (!dialog || typeof dialog.showModal !== 'function') return;
  var img = dialog.querySelector('.lightbox-frame img');
  var caption = dialog.querySelector('#lightbox-caption');
  var close = dialog.querySelector('.lightbox-close');
  var opener = null;
  document.querySelectorAll('a.shot').forEach(function(link){
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', function(e){
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; // keep "open in new tab"
      e.preventDefault();
      opener = link;
      var size = (link.getAttribute('data-size') || '').split('x');
      if (size.length === 2) { img.width = +size[0]; img.height = +size[1]; }
      img.alt = link.getAttribute('data-alt') || '';
      img.src = link.getAttribute('href');
      caption.textContent = link.getAttribute('data-caption') || '';
      dialog.showModal();
      dialog.querySelector('.lightbox-frame').scrollTop = 0;
      close.focus();
    });
  });
  close.addEventListener('click', function(){ dialog.close(); });
  // A click on the empty space around the image closes it, as Escape does.
  dialog.addEventListener('click', function(e){
    if (e.target === dialog || e.target.classList.contains('lightbox-frame')) dialog.close();
  });
  dialog.addEventListener('close', function(){ if (opener) opener.focus(); });
})();

(function(){
  // Services page: the menu, sorted by situation. Each service is folded to its title and one line until opened.
  // Links can narrow it to one practice (?solo=ai); the address keeps the filter, so a narrowed menu can be shared.
  var panel = document.querySelector('.menu-console');
  if (!panel) return;
  var services = Array.prototype.slice.call(document.querySelectorAll('.service[data-practice]'));
  var sections = Array.prototype.slice.call(document.querySelectorAll('[data-menu-section]'));
  var count = panel.querySelector('.menu-count');
  var reset = panel.querySelector('.menu-reset');
  var print = panel.querySelector('.menu-print');
  var readout = panel.querySelector('.menu-readout');
  var tiles = Array.prototype.slice.call(panel.querySelectorAll('.menu-index a'));
  var network = document.getElementById('network');
  var NAMES = { cd: 'Creative Direction', ai: 'AI Training', fin: 'Personal Finance', pgm: 'Program management', life: 'For life', home: 'For the home' };
  var params = new URLSearchParams(location.search);
  var solo = params.get('solo') || 'all';
  if (solo === 'teams') solo = 'pgm'; // the group was called For teams until Dec 2026; old links still work
  if (!NAMES[solo]) solo = 'all';

  function apply(){
    var shown = 0;
    services.forEach(function(s){
      var match = solo === 'all' || s.getAttribute('data-practice') === solo;
      s.hidden = !match;
      if (match) shown++;
    });
    sections.forEach(function(sec){ sec.hidden = !sec.querySelector('.service[data-practice]:not([hidden])'); });
    if (network) network.hidden = solo !== 'all';
    // the index shows an icon only for what is on the page
    tiles.forEach(function(t){ var el = target(t); t.parentElement.hidden = !el || el.hidden; });
    count.textContent = solo === 'all' ? services.length + ' services' :
      'Showing ' + shown + ' of ' + services.length + ' services, ' + NAMES[solo] + ' only';
    if (reset) reset.hidden = solo === 'all';
    // old links may carry ?q= from the search box the menu had until Dec 2026; the address keeps only the filter
    var qs = solo === 'all' ? '' : '?solo=' + solo;
    try { history.replaceState(null, '', location.pathname + qs + location.hash); } catch (e) {} // sandboxed previews may refuse
  }

  // the button hides once clicked, so focus moves to the count it just changed
  if (reset) reset.addEventListener('click', function(){ solo = 'all'; apply(); count.setAttribute('tabindex', '-1'); count.focus(); });
  if (print) print.addEventListener('click', function(){ window.print(); });

  // The index: with a mouse or the keyboard, the line above it shows the summary of the icon in hand, then goes
  // back to the hint. Screen readers get the same summary as the link's description.
  function target(t){ return document.getElementById(t.getAttribute('href').slice(1)); }
  function summary(el){
    var sum = el.querySelector('.service-sum'), lede = el.querySelector('.lede');
    return sum ? sum.textContent : lede ? lede.textContent.split('. ')[0] + '.' : '';
  }
  // the hint holds the toolbox's link, so it comes back once the mouse or the focus has left the icons
  var hint = readout ? Array.prototype.slice.call(readout.childNodes) : [];
  var index = panel.querySelector('.menu-index');
  function rest(){
    if (!readout || hint[0].parentNode === readout) return;
    readout.textContent = '';
    hint.forEach(function(n){ readout.appendChild(n); });
  }
  if (index) {
    index.addEventListener('mouseleave', rest);
    index.addEventListener('focusout', function(e){ if (!index.contains(e.relatedTarget)) rest(); });
  }
  var wide = window.matchMedia('(hover: hover) and (min-width: 721px)'); // phones keep the hint: a tap goes straight there
  function read(e){
    var t = e.target.closest('a'), el = t && target(t);
    if (!el || !readout || !wide.matches) return;
    var name = document.createElement('b');
    name.textContent = el.querySelector('h2, h3').textContent;
    readout.textContent = ' ' + summary(el);
    readout.insertBefore(name, readout.firstChild);
  }
  tiles.forEach(function(t){
    var sum = target(t) && target(t).querySelector('.service-sum');
    if (sum) { sum.id = 'about-' + target(t).id; t.setAttribute('aria-describedby', sum.id); }
    t.addEventListener('mouseenter', read);
    t.addEventListener('focus', read);
  });

  apply();
})();

(function(){
  // Folded write-ups, the menu's services and the toolbox's tools: a link to one opens it, and a link to a situation
  // with a single service opens that one.
  var folds = Array.prototype.slice.call(document.querySelectorAll('details.service'));
  if (!folds.length) return;
  function open(id){
    var el = id && document.getElementById(id);
    if (!el) return;
    if (el.matches('details.service')) el.open = true;
    else if (el.hasAttribute('data-menu-section')) {
      var list = el.querySelectorAll('details.service');
      if (list.length === 1) list[0].open = true;
    }
  }
  function arrive(){ open(decodeURIComponent(location.hash.slice(1))); }
  // the same link twice in a row leaves the address as it was, so opening can't wait for hashchange
  document.addEventListener('click', function(e){
    var a = e.target.closest('a[href^="#"]');
    if (a) open(a.getAttribute('href').slice(1));
  });
  window.addEventListener('hashchange', arrive);
  arrive();

  // On paper the toolbox shows every tool, so folded ones open for printing and fold again after. The menu prints as one
  // sheet of titles and lines instead (styles.css), so its rows stay as they are.
  var foldedForPrint = [];
  window.addEventListener('beforeprint', function(){
    foldedForPrint = folds.filter(function(f){ return !f.open && !f.hasAttribute('data-practice'); });
    foldedForPrint.forEach(function(f){ f.open = true; });
  });
  window.addEventListener('afterprint', function(){
    foldedForPrint.forEach(function(f){ f.open = false; });
    foldedForPrint = [];
  });
})();

(function(){
  // The toolbox is an easter egg: an unnamed icon by the home page's menu link, and a link in the line over the menu's icons.
  // Finding it is remembered in this browser, and its link joins the top bar (each page's head script, styles.css).
  // Going back to a page the browser kept in memory skips the head script, so check again here.
  window.addEventListener('pageshow', function(){
    try { if (localStorage.getItem('toolbox')) document.documentElement.classList.add('toolbox-found'); } catch (e) {}
  });
})();

// The services, by id: what the three taps, the agent tools and the menu's "Ask about this" links share.
var SMALL_TECH_SERVICES = [
  ['car-buying', 'Car buying', 'fin'], ['home-buying', 'Home-buying math', 'fin'], ['housing', 'Housing, jobs and commuting', 'fin'],
  ['credit-cards', 'Credit card strategy', 'fin'], ['bills', 'Bills and the cost of living', 'fin'],
  ['big-projects', 'Big-project planning', 'pgm'], ['laptop-setup', 'New-laptop setup for Claude Code', 'ai'],
  ['web-presence', 'Web presence', 'cd'], ['artist-development', 'Artist and creator development', 'cd'],
  ['file-organization', 'File organization and backups', 'ai'], ['hobbies', 'Hobbies and life coaching', 'life'],
  ['home-garden', 'Home and garden', 'home'], ['ai-consulting', 'AI consulting for professionals', 'ai'],
  ['operations', 'Operations, QA and NPI', 'pgm'], ['job-hunting', 'Resumes and staffing-agency job hunting', 'fin'],
  ['photography', 'Photography lessons', 'cd'], ['ai-hobby', 'AI as a hobby', 'ai']
];

(function(){
  // Home page: the first message in three taps (what's going on, which one, when). It becomes an email or a message
  // the visitor reads and sends from their own app. Nothing is sent or stored by the page.
  var root = document.getElementById('taps');
  if (!root) return;
  var EMAIL = 'pbonaccorsi@gmail.com', IG = 'https://ig.me/m/somehippie';
  var ASK = [
    { id: 'buy', label: 'Making a purchase', next: [
      { id: 'car', label: 'A car', says: "I'm buying a car", subject: 'Car buying' },
      { id: 'home', label: 'A home', says: "I'm buying a home", subject: 'Home-buying math' },
      { id: 'card', label: 'A credit card', says: "I'm choosing a credit card", subject: 'Credit card strategy' },
      { id: 'other', label: 'Something else', says: "I'm making a purchase", subject: 'Making a purchase' } ] },
    { id: 'project', label: 'Starting a project', next: [
      { id: 'build', label: 'A renovation or build', says: "I'm starting a renovation or build", subject: 'Big-project planning' },
      { id: 'move', label: 'A move', says: "I'm planning a move", subject: 'Big-project planning' },
      { id: 'business', label: 'A new business', says: "I'm starting a new business", subject: 'Big-project planning' },
      { id: 'other', label: 'Something else', says: "I'm starting a big project", subject: 'Big-project planning' } ] },
    { id: 'overwhelmed', label: 'Feeling overwhelmed', next: [
      { id: 'files', label: 'Files and backups', says: "I'm overwhelmed by my files and backups", subject: 'File organization and backups' },
      { id: 'money', label: 'Bills and money', says: "I'm overwhelmed by bills and money", subject: 'Bills and the cost of living' },
      { id: 'house', label: 'Home and garden', says: "I'm behind on home and garden upkeep", subject: 'Home and garden' },
      { id: 'start', label: 'Where to start', says: "I'm feeling overwhelmed and not sure where to start", subject: 'Feeling overwhelmed' } ] },
    { id: 'work', label: 'Work and AI', next: [
      { id: 'business', label: 'AI for my business', says: 'I want to put AI to work in my business', subject: 'AI consulting for professionals' },
      { id: 'laptop', label: 'A new laptop', says: "I'm setting up a new laptop for Claude Code", subject: 'New-laptop setup for Claude Code' },
      { id: 'resume', label: 'My resume', says: "I'm working on my resume and job hunt", subject: 'Resumes and staffing-agency job hunting' },
      { id: 'ops', label: 'Operations or QA', says: 'I need help with operations or QA', subject: 'Operations, QA and NPI' } ] },
    { id: 'learn', label: 'Learning a new skill', next: [
      { id: 'photo', label: 'Photography', says: "I'd like photography lessons", subject: 'Photography lessons' },
      { id: 'ai', label: 'AI as a hobby', says: 'I want to get into AI as a hobby', subject: 'AI as a hobby' },
      { id: 'hobby', label: 'A new hobby', says: "I'm getting into a new hobby", subject: 'Hobbies and life coaching' },
      { id: 'other', label: 'Something else', says: "I'd like to learn something new", subject: 'Learning a new skill' } ] }
  ];
  var WHEN = [
    { id: 'week', label: 'This week', says: "I'm hoping to start this week." },
    { id: 'month', label: 'This month', says: "I'm hoping to start this month." },
    { id: 'exploring', label: 'Just exploring', says: "I'm just exploring for now." }
  ];
  // A service picked elsewhere (the menu's "Ask about this", an agent) starts at "when", already filled in.
  var FOR_SERVICE = {
    'car-buying': ['buy', 'car'], 'home-buying': ['buy', 'home'], 'credit-cards': ['buy', 'card'], 'big-projects': ['project', 'other'],
    'file-organization': ['overwhelmed', 'files'], 'bills': ['overwhelmed', 'money'], 'home-garden': ['overwhelmed', 'house'],
    'hobbies': ['overwhelmed', 'start'], 'ai-consulting': ['work', 'business'], 'laptop-setup': ['work', 'laptop'],
    'job-hunting': ['work', 'resume'], 'operations': ['work', 'ops'], 'ai-hobby': ['learn', 'ai'], 'photography': ['learn', 'photo']
  };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var state = { what: null, which: null, custom: null, when: null, extra: '', step: 1 };
  function esc(s){ return String(s).replace(/[&<>"']/g, function(c){ return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function opts(list, picked){
    return list.map(function(o){ return '<button type="button" class="taps-opt" data-v="' + o.id + '" aria-pressed="' + (o.id === picked) + '">' + esc(o.label) + '</button>'; }).join('');
  }
  function step(n, q, inner, back){
    return '<div class="taps-step" data-n="' + n + '"' + (n > 1 ? ' hidden' : '') + '>' +
      '<h3 class="taps-q st-h3" tabindex="-1">' + q + '</h3>' +
      '<div class="taps-options" role="group" aria-label="' + q + '">' + inner + '</div>' +
      (back ? '<div class="taps-foot"><button type="button" class="taps-link taps-back">Back</button></div>' : '') + '</div>';
  }
  root.innerHTML =
    '<div class="taps-progress" aria-hidden="true"><span></span><span></span><span></span></div>' +
    '<p class="taps-count st-label" aria-live="polite"></p>' +
    step(1, "What's going on?", opts(ASK), false) +
    step(2, 'Which one?', '', true) +
    step(3, 'When are you hoping to start?', opts(WHEN), true) +
    '<div class="taps-result" hidden>' +
      '<h3 class="taps-q st-h3" tabindex="-1">Your first message</h3>' +
      '<p class="taps-subject st-small"></p><p class="taps-draft st-body"></p>' +
      '<div class="taps-send">' +
        '<a class="btn btn-primary taps-email" href="mailto:' + EMAIL + '">Send it by email</a>' +
        '<button type="button" class="btn btn-secondary taps-copy">Copy it</button>' +
        '<a class="btn btn-secondary taps-ig" href="' + IG + '">Send on Instagram</a>' +
      '</div>' +
      '<p class="taps-status st-small" role="status"></p>' +
      '<p class="taps-note st-small">It goes to ' + EMAIL + '. Nothing is sent until you send it.</p>' +
      '<div class="taps-foot"><button type="button" class="taps-link taps-restart">Start over</button></div>' +
    '</div>';
  var steps = Array.prototype.slice.call(root.querySelectorAll('.taps-step'));
  var result = root.querySelector('.taps-result');
  var bars = Array.prototype.slice.call(root.querySelectorAll('.taps-progress span'));
  var count = root.querySelector('.taps-count');
  var status = root.querySelector('.taps-status');

  function group(){ for (var i = 0; i < ASK.length; i++) if (ASK[i].id === state.what) return ASK[i]; return null; }
  function pick(){ var g = group(); if (!g) return null; for (var i = 0; i < g.next.length; i++) if (g.next[i].id === state.which) return g.next[i]; return null; }
  function when(){ for (var i = 0; i < WHEN.length; i++) if (WHEN[i].id === state.when) return WHEN[i]; return null; }
  function draft(){
    var p = state.custom || pick(), w = when();
    var subject = 'Small Tech: ' + (p ? p.subject : 'Starting a conversation');
    var lines = ['Hi Paolo,', '', [p ? p.says + '.' : '', w ? w.says : ''].join(' ').trim()];
    if (state.extra) lines.push('', state.extra);
    lines.push('', 'Could we set up a free call?');
    var body = lines.join('\n');
    return { subject: subject, body: body,
      mailto: 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body + '\n').replace(/%0A/g, '%0D%0A') };
  }
  function mark(el, v){ Array.prototype.forEach.call(el.querySelectorAll('.taps-opt'), function(b){ b.setAttribute('aria-pressed', String(b.getAttribute('data-v') === v)); }); }
  function fillSecond(){ var g = group(); steps[1].querySelector('.taps-options').innerHTML = g ? opts(g.next, state.which) : ''; }
  function show(n, focus){
    state.step = n;
    steps.forEach(function(s){ s.hidden = Number(s.getAttribute('data-n')) !== n; s.classList.remove('is-in'); });
    result.hidden = n !== 4;
    result.classList.remove('is-in');
    var el = n === 4 ? result : steps[n - 1];
    if (!reduce.matches) { void el.offsetWidth; el.classList.add('is-in'); }
    bars.forEach(function(b, i){ b.classList.toggle('done', n === 4 || i < n); });
    count.textContent = n === 4 ? 'Ready to send' : 'Step ' + n + ' of 3';
    if (n === 4) {
      var d = draft();
      root.querySelector('.taps-subject').textContent = 'Subject: ' + d.subject;
      root.querySelector('.taps-draft').textContent = d.body;
      root.querySelector('.taps-email').href = d.mailto;
      status.textContent = '';
    }
    if (focus) el.querySelector('.taps-q').focus({ preventScroll: true });
  }
  function serviceTitle(id){ for (var i = 0; i < SMALL_TECH_SERVICES.length; i++) if (SMALL_TECH_SERVICES[i][0] === id) return SMALL_TECH_SERVICES[i][1]; return ''; }
  function preset(id){
    var path = FOR_SERVICE[id], title = serviceTitle(id);
    if (path) { state.what = path[0]; state.which = path[1]; state.custom = null; mark(steps[0], state.what); fillSecond(); return true; }
    if (title) { state.what = state.which = null; state.custom = { says: "I'd like help with " + title.charAt(0).toLowerCase() + title.slice(1), subject: title }; return true; }
    return false;
  }

  root.addEventListener('click', function(e){
    var opt = e.target.closest('.taps-opt');
    if (opt) {
      var n = Number(opt.closest('.taps-step').getAttribute('data-n')), v = opt.getAttribute('data-v');
      if (n === 1) { state.what = v; state.which = null; state.custom = null; mark(steps[0], v); fillSecond(); show(2, true); }
      else if (n === 2) { state.which = v; mark(steps[1], v); show(3, true); }
      else { state.when = v; mark(steps[2], v); show(4, true); }
      return;
    }
    if (e.target.closest('.taps-back')) { show(state.step === 3 && state.custom ? 1 : state.step - 1, true); return; }
    if (e.target.closest('.taps-restart')) { state.what = state.which = state.custom = state.when = null; state.extra = ''; steps.forEach(function(s){ mark(s, null); }); show(1, true); return; }
    var copy = e.target.closest('.taps-copy'), ig = e.target.closest('.taps-ig');
    if (copy || ig) {
      var d = draft();
      var text = ig ? d.body : 'To: ' + EMAIL + '\nSubject: ' + d.subject + '\n\n' + d.body;
      var failed = function(){ status.textContent = ig ? '' : "Copy didn't work here. Select the message and copy it."; };
      try {
        navigator.clipboard.writeText(text).then(function(){ status.textContent = ig ? 'Copied. Paste it into the chat.' : 'Copied.'; }, failed);
      } catch (err) { failed(); }
    }
  });

  // Links can start it part-way: index.html?about=car-buying#contact (the menu's "Ask about this"), &when=month,
  // or ?q=words (from the menu's old search box).
  var params = new URLSearchParams(location.search);
  var about = params.get('about'), q = (params.get('q') || '').trim().slice(0, 80), w = params.get('when');
  var started = false;
  if (about && preset(about)) started = true;
  else if (q) { state.custom = { says: "I'm looking for help with " + q, subject: q }; started = true; }
  if (started && w && WHEN.some(function(x){ return x.id === w; })) { state.when = w; mark(steps[2], w); show(4, false); }
  else show(started ? 3 : 1, false);

  // For an AI agent working in the visitor's browser (see the WebMCP block below). It fills the page and never sends.
  root.draftFor = function(input){
    input = input || {};
    state.extra = [input.working_on ? "What I'm working on: " + String(input.working_on).slice(0, 500) : '',
                   input.not_working ? "What isn't working: " + String(input.not_working).slice(0, 500) : ''].filter(Boolean).join('\n');
    if (!(input.service && preset(input.service))) { state.what = state.which = null; state.custom = { says: "I'd like to talk something through", subject: 'Starting a conversation' }; }
    state.when = WHEN.some(function(x){ return x.id === input.start; }) ? input.start : 'exploring';
    mark(steps[2], state.when);
    show(4, false);
    var d = draft();
    return { subject: d.subject, body: d.body, mailto: d.mailto, note: 'Nothing was sent. The page now shows this draft; the person reads it and sends it from their own email app.' };
  };
})();

(function(){
  // WebMCP: tools an AI agent in the visitor's own browser can call, instead of guessing at the page.
  // Feature-detected; where the browser has no WebMCP, nothing happens. Read-only except the draft, which never sends.
  var mc = document.modelContext || navigator.modelContext;
  if (!mc || typeof mc.registerTool !== 'function') return;
  var modern = !!document.modelContext; // the current draft takes a plain result; the early preview wanted MCP content blocks
  function out(v){ var text = typeof v === 'string' ? v : JSON.stringify(v, null, 2); return modern ? text : { content: [{ type: 'text', text: text }] }; }
  function register(tool){ try { var r = mc.registerTool(tool); if (r && typeof r.catch === 'function') r.catch(function(){}); } catch (e) {} }
  var base = new URL('.', location.href).href;

  register({
    name: 'small_tech_contact',
    title: 'How to reach Small Tech LLC',
    description: "How to reach Paolo Bonaccorsi at Small Tech LLC, a one-person practice in Fremont, California, and what to put in a first message. Read-only.",
    inputSchema: { type: 'object', properties: {} },
    annotations: { readOnlyHint: true },
    execute: function(){
      var info = {
        email: 'pbonaccorsi@gmail.com',
        instagram: 'https://ig.me/m/somehippie',
        first_call: 'Free',
        fees: 'Paid only by the person he helps; no commissions from sellers.',
        first_message: "Say what you're working on and what's not working about it.",
        first_message_tool: base + 'index.html#contact',
        location: 'Fremont, California',
        note: 'The site has no forms that submit anywhere. Inquiries go by email or message, sent by the person.'
      };
      // the booking page and phone number, once they're on the page
      var bookLink = document.querySelector('.contact-book:not([hidden])');
      var callLink = document.querySelector('.contact-call:not([hidden])');
      if (bookLink) info.book_a_call = bookLink.href;
      if (callLink) info.phone = callLink.getAttribute('href').replace(/^(tel|sms):/, '');
      return Promise.resolve(out(info));
    }
  });

  function menu(){
    var items = document.querySelectorAll('.service[data-practice]');
    if (items.length) return Array.prototype.map.call(items, function(s){
      var desc = Array.prototype.map.call(s.querySelectorAll('.service-sum, .service-desc, .service-list li, .service-part h4'), function(n){ return n.textContent.trim(); }).join(' ');
      var section = s.closest('[data-menu-section]');
      var situation = section && section.querySelector('h2') ? section.querySelector('h2').textContent.trim() : '';
      return { id: s.id.replace(/^svc-/, ''), title: s.querySelector('h3').textContent.trim(), situation: situation, practice: s.getAttribute('data-practice'), description: desc, url: base + 'services.html#' + s.id };
    });
    return SMALL_TECH_SERVICES.map(function(s){ return { id: s[0], title: s[1], practice: s[2], url: base + 'services.html#svc-' + s[0] }; });
  }
  register({
    name: 'small_tech_services',
    title: 'Search the Small Tech menu',
    description: 'Lists the services Small Tech LLC offers, optionally filtered by practice (cd = Creative Direction, ai = AI Training, fin = Personal Finance, pgm = Program management, or the groups life and home) or by words to match. Read-only.',
    inputSchema: { type: 'object', properties: {
      practice: { type: 'string', enum: ['cd', 'ai', 'fin', 'pgm', 'life', 'home'], description: 'Only services in this practice or group' },
      query: { type: 'string', description: 'Words to look for in a service title or description' }
    } },
    annotations: { readOnlyHint: true },
    execute: function(input){
      input = input || {};
      var terms = String(input.query || '').toLowerCase().split(/\s+/).filter(Boolean);
      var list = menu().filter(function(s){
        if (input.practice && s.practice !== input.practice) return false;
        var hay = (s.title + ' ' + (s.description || '')).toLowerCase();
        return terms.every(function(t){ return new RegExp('(^|[^a-z0-9])' + t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).test(hay); });
      });
      return Promise.resolve(out({ count: list.length, services: list, menu: base + 'services.html' }));
    }
  });

  var taps = document.getElementById('taps');
  if (taps && typeof taps.draftFor === 'function') register({
    name: 'small_tech_draft_inquiry',
    title: 'Draft a first message to Small Tech',
    description: 'Fills in the three-tap first message on this page and returns the draft email: subject, body and a mailto link. It does not send anything; the person reads it and sends it from their own email app.',
    inputSchema: { type: 'object', properties: {
      service: { type: 'string', description: 'A service id from small_tech_services, if one fits' },
      start: { type: 'string', enum: ['week', 'month', 'exploring'], description: 'When they would like to start' },
      working_on: { type: 'string', maxLength: 500, description: 'What the person is working on, in their words' },
      not_working: { type: 'string', maxLength: 500, description: "What isn't working about it" }
    } },
    annotations: { readOnlyHint: false },
    execute: function(input){ return Promise.resolve(out(taps.draftFor(input))); }
  });
})();

/* "this site" on Web presence: you're already here, so it says so for two seconds instead of going anywhere. No motion. */
(function(){
  document.querySelectorAll('.here-link').forEach(function(b){
    var label = b.textContent, live = b.nextElementSibling, t;
    b.addEventListener('click', function(){
      b.textContent = "you're here";
      if (live) live.textContent = "You're here.";
      clearTimeout(t);
      t = setTimeout(function(){ b.textContent = label; if (live) live.textContent = ''; }, 2000);
    });
  });
})();
