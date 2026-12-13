// The Atlas reader's script. Every page is complete without it: every name is a link to a page.
// With it, a name in a margin (drawn with ▸) opens what it names here instead, as a panel in the
// main column under the Point whose margin named it, with its own margin and its own Close; the
// Outline button lays the Trees and their outlines over the page, and the Help button what the help
// page says; and a search field ranks the Points and the Facets. Every other name stays a link and
// goes to its page.
const find = (selector, within = document) => within.querySelector(selector);
const all = (selector, within = document) => [...within.querySelectorAll(selector)];
const make = html => Object.assign(document.createElement('template'), { innerHTML: html }).content.firstElementChild;
const escape = text => text.replace(/[&<>"]/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[character]);
const plain = event => !(event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey);

/** Another page of this Atlas, parsed, with its links made absolute so its parts can stand on this page. */
async function fetched(address) {
  const response = await fetch(address.split('#')[0]);
  if (!response.ok) throw new Error(`${response.status} ${address}`);
  const page = new DOMParser().parseFromString(await response.text(), 'text/html');
  for (const link of all('a[href]', page)) link.setAttribute('href', new URL(link.getAttribute('href'), response.url).href);
  return page;
}

// ── Panels ──────────────────────────────────────────────────────────────────────────────────
// A holder is the page or a panel: a row (a Point or a Facet beside its margin) and, under it, at
// most one panel, which the one open item of that margin names.

const doc = find('.doc');
const items = holder => all(':scope > .row > .margin a.opens', holder);
const opener = holder => items(holder).find(item => item.getAttribute('aria-expanded') === 'true');
const named = holder => holder === doc ? find('[data-point]', doc)?.dataset.point : holder.dataset.panel;
let opening = 0;

/** Write the chain of opened things, outermost first, as the address's fragment. */
function record() {
  const chain = [];
  for (let holder = doc, item; (item = opener(holder)); holder = find(':scope > .panel', holder)) chain.push(item.dataset.open);
  history.replaceState(null, '', chain.length ? `#${chain.join('/')}` : location.pathname + location.search);
}

/** Close what a holder's margin has open, and everything opened under it. */
function shut(holder) {
  find(':scope > .panel', holder)?.remove();
  for (const item of items(holder)) item.setAttribute('aria-expanded', 'false');
}

/** A fetched page as a panel: its Tree and kind, its title as a link to it, its prose, its foot, and its own margin. */
function panelOf(page, item, holder) {
  const take = selector => find(selector, page);
  const kind = [take('[data-account]')?.textContent, take('[data-standing]')?.textContent].filter(Boolean).join(' · ');
  const panel = make(`<section class="panel"><div class="row"><article class="point"><p class="kind"><span class="cap">${escape(kind)}</span><button class="close" type="button">Close</button></p><h2><a href="${item.href}">${take('h1').innerHTML}</a></h2><div class="body">${take('[data-prose]').innerHTML}</div></article><div class="margin"></div></div></section>`);
  const foot = take('[data-foot]'), develops = take('[data-develops]'), margin = find('.margin', panel);
  if (foot) find('.point', panel).append(foot);
  if (develops) {
    const section = make('<section class="map"><h2 class="cap">Develops into</h2></section>');
    section.append(develops);
    margin.append(section);
  }
  // A Facet opened from the Point it is said of does not say so again.
  margin.append(...all('[data-part]', page).filter(part => !part.dataset.said || part.dataset.said !== named(holder)));
  for (const label of all('h2.cap', panel)) {
    const lower = document.createElement('h3');
    lower.className = 'cap';
    lower.append(...label.childNodes);
    label.replaceWith(lower);
  }
  for (const inner of all('a.opens', panel)) inner.setAttribute('aria-expanded', 'false');
  if (!margin.children.length) margin.remove();
  panel.dataset.panel = item.dataset.open;
  return panel;
}

/** Open what a margin item names under the Point its margin belongs to; an item that is open closes. */
async function open(item, jump = true) {
  const holder = item.closest('.panel') ?? doc;
  const origin = document.activeElement, request = ++opening;
  const current = () => holder.isConnected && request === opening;
  const wasOpen = item.getAttribute('aria-expanded') === 'true';
  shut(holder);
  if (wasOpen) { record(); return null; }
  let page;
  try { page = await fetched(item.href); } catch { if (current()) location.assign(item.href); return null; }
  if (!current()) return null;
  const panel = holder.appendChild(panelOf(page, item, holder));
  item.setAttribute('aria-expanded', 'true');
  record();
  // A restored chain scrolls once, after the last panel. Leave focus alone there and if the reader has moved on.
  if (jump && document.activeElement === origin) {
    find('.point > h2 a', panel).focus({ preventScroll: true });
    panel.scrollIntoView({ block: 'start' });
  }
  return panel;
}

/** Close a panel, and give the focus back to the item that opened it. */
function close(panel) {
  const holder = panel.parentElement, item = opener(holder);
  shut(holder);
  record();
  item?.focus({ preventScroll: true });
  item?.scrollIntoView({ block: 'nearest' });
}

if (doc) {
  doc.addEventListener('click', event => {
    if (!plain(event)) return;
    const button = event.target.closest('.close'), item = event.target.closest('a.opens');
    if (button) close(button.closest('.panel'));
    else if (item) { event.preventDefault(); open(item); }
  });
  addEventListener('keydown', event => {
    const innermost = all('.panel', doc).at(-1);
    if (event.key === 'Escape' && innermost && !find('dialog[open]')) close(innermost);
  });
  for (const item of items(doc)) item.setAttribute('aria-expanded', 'false');
}

// ── Outline and Help: a part of another page, laid over this one ────────────────────────────
// Each is a link in the strip, to home or to the help page, until the script puts a button in its place. The button
// fetches that page and lays the part `take` finds in it over this page, in a native dialog that closes on Escape, on
// Close or on a click outside, and gives the focus back to the button.

function layer(link, kind, take, place = () => null) {
  if (!link) return;
  const name = link.getAttribute('aria-label') ?? link.textContent;
  const button = make(`<button class="${link.className}" type="button" aria-haspopup="dialog">${link.innerHTML}</button>`);
  if (link.hasAttribute('aria-label')) button.setAttribute('aria-label', name);
  link.replaceWith(button);
  button.addEventListener('click', async () => {
    let page;
    try { page = await fetched(link.href); } catch { location.assign(link.href); return; }
    const dialog = make(`<dialog class="layer ${kind}" aria-labelledby="layer-title"><header><span class="title">${find('.strip .title').innerHTML}</span><h2 class="cap" id="layer-title">${escape(name)}</h2><button class="close" type="button">Close</button></header><div class="home ${kind}"></div></dialog>`);
    find('.home', dialog).append(take(page));
    const near = place(dialog);
    dialog.addEventListener('click', event => { if (event.target === dialog || event.target.closest('.close')) dialog.close(); });
    // The browser gives the focus back to the button as the dialog closes; the close event comes later, so it gives the
    // focus back only if nothing has taken it since, and never takes it from where the reader has already gone.
    dialog.addEventListener('close', () => {
      const active = document.activeElement;
      dialog.remove();
      if (!active || active === document.body || dialog.contains(active)) button.focus();
    });
    document.body.append(dialog);
    dialog.showModal();
    near?.scrollIntoView({ block: 'center' });
  });
}

// Outline: the Trees and their outlines, taken from home, with the reader's place marked: this page's Point, marked;
// on a Facet's page, the Point it is said of, unmarked.
layer(find('[data-outline]'), 'whole', page => find('[data-accounts]', page), dialog => {
  // Only home owns this target. A source page may already have a heading named "outline".
  find('[data-accounts]', dialog).removeAttribute('id');
  const place = id => id && all('a[data-id]', dialog).find(point => point.dataset.id === id);
  const here = place(find('[data-point]')?.dataset.point), near = here ?? place(find('[data-said]')?.dataset.said);
  here?.setAttribute('aria-current', 'page');
  if (near) find('details', near.closest('[data-accounts] > li'))?.setAttribute('open', '');
  return near;
});
// Help: the words, the moves and the marks, taken from the help page.
layer(find('.strip .help'), 'help', page => find('[data-help]', page));

// ── Search: the Library's own ranking over the Points and Facets, loaded when the field is first used ──
// Each result shows its Tree and its kind, as its panel does: a Point's Type and standing, or Point, or the Tree a Facet
// is seen from, its title and the Library's excerpt. A match in uncertainty can be the only reason for a hit.
// Keep that text plain and identify the field. Body excerpts omit Markdown marks.

const plainly = text => text.replace(/\]\([^)]*\)?/g, '').replace(/!?\[|\]|\*+|`|(?<!\w)_+|_+(?!\w)/g, '').replace(/^#+\s*/gm, '').replace(/\||(?<!\S)[-:]{3,}(?!\S)/g, ' ').replace(/\s+/g, ' ').trim();
function excerpt(item, snippet) {
  const { matches } = item;
  const uncertain = matches.some(hit => hit.field === 'uncertainty') && !matches.some(hit => hit.field === 'body');
  const { text, start, end, totalLength } = uncertain ? snippet(item.uncertainty, matches, 'uncertainty') : item.snippet;
  return `${uncertain ? 'Uncertainty · ' : ''}${start ? '… ' : ''}${uncertain ? text : plainly(text)}${end < totalLength ? ' …' : ''}`;
}
// A Point's kind in the words its page gives it: "Decision · selected", "Observation · 3 November 2026", "Point".
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const dated = iso => { const day = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso); return day ? `${Number(day[3])} ${MONTHS[day[2] - 1]} ${day[1]}` : iso; };
const kind = found => found.type === 'decision' ? `Decision · ${found.status}` : found.type === 'observation' ? `Observation · ${dated(found.observedAt)}` : 'Point';
const label = (found, accounts) => `${accounts[found.tree]} · ${found.kind === 'facet' ? `Facet, seen from ${accounts[found.via] ?? 'a Tree not in this publication'}` : kind(found)}`;
const address = found => new URL(found.kind === 'facet' ? `facet/${found.tree}/${found.id}/` : `../${found.id}/`, import.meta.url);

const strip = find('[data-strip]');
if (strip) {
  const ask = make('<div class="ask" role="search"><input type="search" placeholder="Search" aria-label="Search the Points and Facets" autocomplete="off" spellcheck="false"><div class="results" hidden></div></div>');
  const field = find('input', ask), results = find('.results', ask);
  const tools = find('.tools', strip) ?? strip;
  tools.insertBefore(ask, find('.help', tools));
  let index, retry = 0, request = 0;

  async function library() {
    // A browser can remember a failed import. A new fragment retries the very same file.
    const module = await import(retry ? `./search.js#${retry}` : './search.js');
    if (typeof module.searchPage !== 'function' || typeof module.snippet !== 'function') throw new Error('Missing search functions');
    return module;
  }
  async function recordsOfAtlas() {
    const response = await fetch(new URL('search.json', import.meta.url));
    if (!response.ok) throw new Error(`Search index: ${response.status}`);
    const { accounts, records } = await response.json();
    if (!accounts || typeof accounts !== 'object' || Array.isArray(accounts) || !Array.isArray(records) ||
      !records.every(item => typeof item.id === 'string' && typeof item.tree === 'string' && typeof item.title === 'string' &&
        typeof item.body === 'string' && typeof accounts[item.tree] === 'string')) throw new Error('Invalid search index');
    return { accounts, records };
  }
  // Discard pending answers too, even when the reader has left the same words in the field.
  function dismiss() {
    request++;
    results.hidden = true;
    results.replaceChildren();
  }
  async function search() {
    dismiss();
    const current = request, query = field.value;
    const loading = index ??= Promise.all([library().catch(error => { retry++; throw error; }), recordsOfAtlas()]);
    try {
      const [{ searchPage, snippet }, { accounts, records }] = await loading;
      if (current !== request || !query.trim()) return;
      const { results: found, available } = searchPage(records, { query, limit: 12, presentation: 'summary' });
      results.innerHTML = found.length
        ? `<ol>${found.map(item => `<li><a href="${address(item)}"><span class="cap">${escape(label(item, accounts))}</span><span class="claim">${escape(item.title)}</span><span class="excerpt">${escape(excerpt(item, snippet))}</span></a></li>`).join('')}</ol>${
          available > found.length ? `<p class="says">${found.length} of ${available} shown</p>` : ''}`
        : '<p class="says" role="status">No matching Points or Facets. Try another term.</p>';
    } catch {
      if (index === loading) index = null;
      if (current !== request || !query.trim()) return;
      results.innerHTML = `<p class="says" role="status">Search unavailable. <a href="${find('a.title', strip).href}#outline">Browse Outline</a>.</p>`;
    }
    results.hidden = false;
  }
  field.addEventListener('focus', event => { if (!ask.contains(event.relatedTarget)) search(); });
  field.addEventListener('input', () => field.value.trim() ? search() : dismiss());
  ask.addEventListener('keydown', event => {
    const found = all('a', results), at = found.indexOf(document.activeElement);
    if (event.key === 'Escape') { field.value = ''; dismiss(); field.blur(); event.stopPropagation(); }
    else if (event.key === 'Enter' && event.target === field) {
      if (found[0]?.closest('li')) found[0].click();
      else if (found[0]) search();
    } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') { event.preventDefault(); (found[at + (event.key === 'ArrowDown' ? 1 : -1)] ?? field).focus(); }
  });
  ask.addEventListener('focusout', event => { if (event.relatedTarget && !ask.contains(event.relatedTarget)) dismiss(); });
  document.addEventListener('click', event => { if (!ask.contains(event.target) || (plain(event) && event.target.closest('.results .says a'))) dismiss(); });
  addEventListener('keydown', event => {
    if (event.key === '/' && plain(event) && !event.target.closest?.('input, textarea, [contenteditable]')) { event.preventDefault(); field.focus(); }
  });
}

// ── A page loaded with a fragment opens the chain the fragment names ────────────────────────
// A page whose margin opens nothing, such as a source's, keeps its fragment: there it names a section.

if (doc && items(doc).length) {
  let holder = doc;
  for (const token of decodeURIComponent(location.hash.slice(1)).split('/').filter(Boolean)) {
    const item = items(holder).find(candidate => candidate.dataset.open === token);
    holder = item && await open(item, false);
    if (!holder) break;
  }
  if (document.activeElement === document.body) all('.panel', doc).at(-1)?.scrollIntoView({ block: 'start' });
  record();
}
