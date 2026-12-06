import {
  FEATURED_ORDER,
  GROUPS,
  PROJECTS,
  SOCIALS,
  WEBSITES,
  WII_ROOMS,
  type GroupId,
  type ImgMode,
  type ProjectEntry,
} from './projects';
import { bindThemeToggle } from './theme';

// Drawn on the fa-tv proportions (5:4, frame stroke 1/8 of the height) so it matches the Wii Menu icon
const HBC_ICON_SVG =
  '<svg class="room-svg" viewBox="0 0 20 16" fill="none" aria-hidden="true">' +
  '<clipPath id="hbcScreen"><rect x="1" y="1" width="18" height="14" rx="3"/></clipPath>' +
  '<path d="M0 10.4C3.6 8.4 6.6 12.6 10.6 10.6C13.4 9.2 16 9.6 20 10.4V16H0Z" ' +
  'fill="currentColor" clip-path="url(#hbcScreen)"/>' +
  '<rect x="1" y="1" width="18" height="14" rx="3" stroke="currentColor" stroke-width="2"/>' +
  '<circle cx="6" cy="6" r="1.3" fill="currentColor"/>' +
  '<circle cx="9.8" cy="4.6" r="1" fill="currentColor"/>' +
  '<circle cx="13.8" cy="5.8" r="1.6" fill="currentColor"/>' +
  '</svg>';

function escHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function isWideMode(mode: ImgMode): boolean {
  return (
    mode === 'banner' ||
    mode === 'cutout' ||
    mode === 'channel' ||
    mode === 'screen' ||
    mode === 'wide' ||
    mode === 'wide-dark'
  );
}

function isExternalUrl(url: string): boolean {
  return url.startsWith('http://') || url.startsWith('https://');
}

function renderThumb(item: ProjectEntry, prefix: 'idx' | 'insp', lazy: boolean): string {
  const mode = item.imgMode;

  if (item.emoji) {
    return `<span class="${prefix}-thumb mode-emoji" aria-hidden="true">${item.emoji}</span>`;
  }

  if (item.faIcon) {
    return (
      `<span class="${prefix}-thumb mode-fa" aria-hidden="true">` +
      `<i class="${escHtml(item.faIcon)}"></i>` +
      '</span>'
    );
  }

  const loadingAttr = lazy ? ' loading="lazy"' : '';
  const imgSrc = escHtml(item.img ?? '');

  if (item.imgDark) {
    const darkSrc = escHtml(item.imgDark);
    return (
      `<span class="${prefix}-thumb mode-${mode}">` +
      `<img class="light-only" src="${imgSrc}" alt=""${loadingAttr}>` +
      `<img class="dark-only" src="${darkSrc}" alt=""${loadingAttr}>` +
      '</span>'
    );
  }

  return (
    `<span class="${prefix}-thumb mode-${mode}">` +
    `<img src="${imgSrc}" alt=""${loadingAttr}>` +
    '</span>'
  );
}

function renderInspector(item: ProjectEntry): string {
  const statusClass = item.status === 'Collab' ? 'status-collab' : 'status-wip';
  const statusPill = item.status
    ? `<span class="status-pill ${statusClass}">${escHtml(item.status)}</span>`
    : '';

  const metaRows: [string, string][] = [['Platforms', item.platforms.join(', ')]];
  if (item.lang) metaRows.push(['Language', item.lang]);
  if (item.version) metaRows.push(['Latest', item.version]);
  if (item.updated) metaRows.push(['Updated', item.updated.slice(0, 10)]);
  if (item.author && item.author !== 'cmyksoda') metaRows.push(['Authors', item.author]);
  if (item.repo) metaRows.push(['Repository', item.repo]);

  const dl = metaRows
    .map(
      ([label, val]) =>
        `<div class="insp-dl-row"><dt>${escHtml(label)}</dt><dd>${escHtml(val)}</dd></div>`,
    )
    .join('');

  const actions: string[] = [];

  if (item.releaseUrl) {
    actions.push(
      `<a class="btn-accent" href="${escHtml(item.releaseUrl)}" ` +
        'target="_blank" rel="noopener noreferrer">' +
        '<i class="fa-solid fa-download" aria-hidden="true"></i>Latest release</a>',
    );
    actions.push(
      `<a class="btn-outline" href="${escHtml(item.url)}" ` +
        'target="_blank" rel="noopener noreferrer">' +
        '<i class="fa-brands fa-github" aria-hidden="true"></i>View source on GitHub</a>',
    );
  } else if (!item.repo) {
    const extAttrs = isExternalUrl(item.url) ? ' target="_blank" rel="noopener noreferrer"' : '';
    actions.push(
      `<a class="btn-accent" href="${escHtml(item.url)}"${extAttrs}>` +
        '<i class="fa-solid fa-arrow-right" aria-hidden="true"></i>Open the page</a>',
    );
  } else {
    actions.push(
      `<a class="btn-accent" href="${escHtml(item.url)}" ` +
        'target="_blank" rel="noopener noreferrer">' +
        '<i class="fa-brands fa-github" aria-hidden="true"></i>View on GitHub</a>',
    );
  }

  for (const [label, href] of item.extraLinks ?? []) {
    const extAttrs = isExternalUrl(href) ? ' target="_blank" rel="noopener noreferrer"' : '';
    actions.push(
      `<a class="btn-outline" href="${escHtml(href)}"${extAttrs}>` +
        `<i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>` +
        `${escHtml(label)}</a>`,
    );
  }

  const headClass = isWideMode(item.imgMode) ? 'insp-head is-wide' : 'insp-head';
  const detailMarkup = item.detail
    ? `<p class="insp-detail">${escHtml(item.detail)}</p>`
    : '';

  return (
    '<div class="insp-intro">' +
    `<div class="${headClass}">` +
    renderThumb(item, 'insp', false) +
    '<div class="insp-title-row">' +
    `<h2 class="insp-title">${escHtml(item.title)}</h2>` +
    `<span class="insp-badges"><span class="insp-cat">${escHtml(item.groupLabel)}</span>${statusPill}</span>` +
    '</div>' +
    '</div>' +
    `<p class="insp-copy">${escHtml(item.summary)}</p>` +
    detailMarkup +
    '</div>' +
    `<dl class="insp-dl">${dl}</dl>` +
    `<div class="insp-actions">${actions.join('')}</div>`
  );
}

function buildRow(item: ProjectEntry, selected: boolean): HTMLLIElement {
  const li = document.createElement('li');
  li.className = 'idx-row';
  li.dataset.id = item.id;
  li.dataset.group = item.group;
  li.dataset.featured = String(item.featured);
  li.dataset.updated = item.updated;
  li.dataset.plats = item.platforms.map((pl) => pl.toLowerCase()).join('|');
  li.dataset.title = item.title.toLowerCase();
  li.dataset.search = [
    item.title,
    item.summary,
    item.detail,
    item.groupLabel,
    ...item.platforms,
    item.lang,
    item.repo,
    item.author,
    item.status,
  ]
    .join(' ')
    .toLowerCase();

  if (selected) li.dataset.selected = 'true';
  if (!item.featured) li.hidden = true;

  const statusClass = item.status === 'Collab' ? 'status-collab' : 'status-wip';
  const statusPill = item.status
    ? `<span class="status-pill ${statusClass}">${escHtml(item.status)}</span>`
    : '';

  const metaParts = [item.platforms.join(', ')];
  if (item.version) metaParts.push(item.version);
  else if (item.lang) metaParts.push(item.lang);

  const quickHref = item.releaseUrl || item.url;
  const quickLabel = item.releaseUrl ? 'Release' : item.repo ? 'GitHub' : 'Page';
  const quickIcon = item.repo ? 'fa-brands fa-github' : 'fa-solid fa-arrow-right';
  const quickAttrs = isExternalUrl(quickHref) ? ' target="_blank" rel="noopener noreferrer"' : '';

  li.innerHTML =
    `<button type="button" class="row-select" data-select="${escHtml(item.id)}">` +
    renderThumb(item, 'idx', true) +
    '<span class="row-main">' +
    '<span class="row-topline">' +
    `<span class="row-name">${escHtml(item.title)}</span>` +
    `<span class="row-group-tag">${escHtml(item.groupLabel)}</span>` +
    statusPill +
    '</span>' +
    `<span class="row-desc">${escHtml(item.summary)}</span>` +
    '</span>' +
    `<span class="row-meta">${escHtml(metaParts.join(' / '))}</span>` +
    '</button>' +
    '<span class="row-action">' +
    `<a class="row-ext" href="${escHtml(quickHref)}"${quickAttrs}>` +
    `<i class="${quickIcon}" aria-hidden="true"></i>${quickLabel}</a>` +
    '</span>';

  return li;
}

function init(): void {
  const sitesNav = document.getElementById('sitesNav')!;
  const railList = document.getElementById('railList')!;
  const railRooms = document.getElementById('railRooms')!;
  const socialsGrid = document.getElementById('socialsGrid')!;
  const themeBtn = document.getElementById('themeToggle') as HTMLButtonElement;
  const themeLabel = document.getElementById('themeLabel')!;
  const themeIcon = document.getElementById('themeIcon')!;

  const searchEl = document.getElementById('searchInput') as HTMLInputElement;
  const clearEl = document.getElementById('clearSearch') as HTMLButtonElement;
  const platEl = document.getElementById('platSelect') as HTMLSelectElement;
  const matchCount = document.getElementById('matchCount')!;
  const listEl = document.getElementById('index-list')!;
  const emptyBox = document.getElementById('emptyBox')!;
  const resetAll = document.getElementById('resetAll') as HTMLButtonElement;
  const sortBtns = [...document.querySelectorAll<HTMLButtonElement>('[data-sort]')];
  const inspPane = document.getElementById('inspector')!;
  const dlg = document.getElementById('inspDialog') as HTMLDialogElement;
  const dlgBody = document.getElementById('dialogBody')!;
  const dlgClose = document.getElementById('dialogClose') as HTMLButtonElement;
  const wideQuery = window.matchMedia('(width >= 76rem)');

  const itemsSorted = [...PROJECTS].sort((a, b) =>
    a.title.toLowerCase().localeCompare(b.title.toLowerCase()),
  );
  const featuredRank = new Map(FEATURED_ORDER.map((id, i) => [id, i]));
  const byId = new Map(itemsSorted.map((item) => [item.id, item]));
  const featuredItems = itemsSorted
    .filter((item) => item.featured)
    .sort((a, b) => {
      const ra = featuredRank.get(a.id) ?? Number.MAX_SAFE_INTEGER;
      const rb = featuredRank.get(b.id) ?? Number.MAX_SAFE_INTEGER;
      return ra !== rb ? ra - rb : a.title.toLowerCase().localeCompare(b.title.toLowerCase());
    });
  const initialId = featuredItems[0]?.id ?? itemsSorted[0].id;

  const groupCounts: Record<string, number> = {
    featured: featuredItems.length,
    all: itemsSorted.length,
  };
  for (const item of itemsSorted) {
    groupCounts[item.group] = (groupCounts[item.group] ?? 0) + 1;
  }

  sitesNav.innerHTML = WEBSITES.map(
    (site) =>
      `<a class="site-btn plate-${site.plate}" href="${escHtml(site.url)}" ` +
      `target="_blank" rel="noopener noreferrer" title="${escHtml(site.desc)}">` +
      `<i class="${site.icon}" aria-hidden="true"></i><span>${escHtml(site.name)}</span></a>`,
  ).join('');

  const railParts: string[] = [];
  for (const group of GROUPS) {
    const pressed = group.id === 'featured' ? 'true' : 'false';
    const count = groupCounts[group.id] ?? 0;
    railParts.push(
      `<button type="button" class="rail-btn" data-group="${group.id}" aria-pressed="${pressed}">` +
        `<span>${escHtml(group.label)}</span>` +
        `<span class="rail-count">${count}</span>` +
        '</button>',
    );
    if (group.id === 'all') {
      railParts.push('<hr class="rail-sep" aria-hidden="true">');
    }
  }
  railList.innerHTML = railParts.join('');

  railRooms.innerHTML = WII_ROOMS.map((room) => {
    const iconHtml =
      room.iconKind === 'hbc'
        ? HBC_ICON_SVG
        : `<i class="${room.faIcon}" aria-hidden="true"></i>`;
    return `<a href="${escHtml(room.url)}">${iconHtml}<span>${escHtml(room.label)}</span></a>`;
  }).join('');

  socialsGrid.style.setProperty('--social-rows', String(Math.ceil(SOCIALS.length / 2)));
  socialsGrid.innerHTML = SOCIALS.map(
    (social) =>
      `<li><a class="social-card plate-${social.plate}" href="${escHtml(social.url)}" ` +
      'target="_blank" rel="noopener noreferrer">' +
      `<span class="l-role"><i class="${social.icon}" aria-hidden="true"></i>${escHtml(social.role)}</span>` +
      (social.handle
        ? `<span class="l-val l-full">${escHtml(social.value)}</span>` +
          `<span class="l-val l-handle">${escHtml(social.handle)}</span>`
        : `<span class="l-val">${escHtml(social.value)}</span>`) +
      '</a></li>',
  ).join('');

  const platforms = [...new Set(itemsSorted.flatMap((item) => item.platforms))].sort((a, b) =>
    a.toLowerCase().localeCompare(b.toLowerCase()),
  );
  for (const platform of platforms) {
    const opt = document.createElement('option');
    opt.value = platform.toLowerCase();
    opt.textContent = platform;
    platEl.appendChild(opt);
  }

  const rows = itemsSorted.map((item) => buildRow(item, item.id === initialId));
  const byAzOrder = [...rows];
  const byFeaturedOrder = [...rows].sort((a, b) => {
    const ra = featuredRank.get(a.dataset.id ?? '') ?? Number.MAX_SAFE_INTEGER;
    const rb = featuredRank.get(b.dataset.id ?? '') ?? Number.MAX_SAFE_INTEGER;
    return ra !== rb ? ra - rb : (a.dataset.title ?? '').localeCompare(b.dataset.title ?? '');
  });
  listEl.append(...byFeaturedOrder);

  const railBtns = [...railList.querySelectorAll<HTMLButtonElement>('.rail-btn')];

  bindThemeToggle(themeBtn, (theme) => {
    const isLight = theme === 'light';
    themeLabel.textContent = isLight ? 'Dark' : 'Light';
    themeIcon.className = isLight ? 'fa-solid fa-moon' : 'fa-solid fa-sun';
    themeBtn.setAttribute('aria-pressed', String(!isLight));
    themeBtn.setAttribute('aria-label', `Switch to ${isLight ? 'dark' : 'light'} theme`);
  });

  let activeGroup: GroupId = 'featured';
  let activeSort: 'az' | 'updated' = 'az';
  let selectedId = initialId;
  let lastTrigger: HTMLElement | null = null;

  function selectItem(id: string, openDialogIfNarrow: boolean): void {
    const item = byId.get(id);
    if (!item) return;

    selectedId = id;
    for (const row of rows) {
      row.dataset.selected = String(row.dataset.id === id);
    }

    const markup = renderInspector(item);
    inspPane.innerHTML = markup;

    if (openDialogIfNarrow && !wideQuery.matches) {
      dlgBody.innerHTML = markup;
      if (!dlg.open) dlg.showModal();
    }
  }

  function applyFilters(): void {
    const query = searchEl.value.trim().toLowerCase();
    const platform = platEl.value;

    clearEl.hidden = query.length === 0;
    listEl.dataset.scoped = String(activeGroup !== 'all' && activeGroup !== 'featured');

    const ordered =
      activeSort === 'updated'
        ? [...byAzOrder].sort((a, b) =>
            (b.dataset.updated ?? '').localeCompare(a.dataset.updated ?? ''),
          )
        : activeGroup === 'featured'
          ? byFeaturedOrder
          : byAzOrder;

    for (const row of ordered) {
      listEl.appendChild(row);
    }

    let shown = 0;
    let firstVisibleId: string | null = null;
    let selectedStillVisible = false;

    for (const row of ordered) {
      const matchGroup =
        activeGroup === 'all' ||
        (activeGroup === 'featured'
          ? row.dataset.featured === 'true'
          : row.dataset.group === activeGroup);
      const rowPlats = (row.dataset.plats ?? '').split('|');
      const matchPlatform = platform === 'all' || rowPlats.includes(platform);
      const matchQuery = !query || (row.dataset.search ?? '').includes(query);
      const visible = matchGroup && matchPlatform && matchQuery;

      row.hidden = !visible;
      if (visible) {
        shown++;
        if (!firstVisibleId) firstVisibleId = row.dataset.id ?? null;
        if (row.dataset.id === selectedId) selectedStillVisible = true;
      }
    }

    matchCount.textContent = `${shown} of ${rows.length}`;
    emptyBox.hidden = shown > 0;

    if (shown > 0 && !selectedStillVisible && firstVisibleId) {
      selectItem(firstVisibleId, false);
    }
  }

  for (const btn of railBtns) {
    btn.addEventListener('click', () => {
      activeGroup = (btn.dataset.group as GroupId) ?? 'all';
      for (const other of railBtns) {
        other.setAttribute('aria-pressed', String(other === btn));
      }
      applyFilters();
    });
  }

  for (const btn of sortBtns) {
    btn.addEventListener('click', () => {
      activeSort = btn.dataset.sort === 'updated' ? 'updated' : 'az';
      for (const other of sortBtns) {
        other.setAttribute('aria-pressed', String(other === btn));
      }
      applyFilters();
    });
  }

  searchEl.addEventListener('input', applyFilters);
  platEl.addEventListener('change', applyFilters);

  clearEl.addEventListener('click', () => {
    searchEl.value = '';
    applyFilters();
    searchEl.focus();
  });

  resetAll.addEventListener('click', () => {
    searchEl.value = '';
    platEl.value = 'all';
    activeGroup = 'all';
    for (const btn of railBtns) {
      btn.setAttribute('aria-pressed', String(btn.dataset.group === 'all'));
    }
    applyFilters();
  });

  listEl.addEventListener('click', (event) => {
    const target = event.target as HTMLElement | null;
    const btn = target?.closest<HTMLButtonElement>('[data-select]');
    if (!btn || !btn.dataset.select) return;

    lastTrigger = btn;
    selectItem(btn.dataset.select, true);
  });

  dlgClose.addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', (event) => {
    if (event.target === dlg) dlg.close();
  });
  dlg.addEventListener('close', () => {
    if (lastTrigger) lastTrigger.focus();
  });

  document.addEventListener('keydown', (event) => {
    if (
      event.key === '/' &&
      document.activeElement !== searchEl &&
      !event.metaKey &&
      !event.ctrlKey &&
      !event.altKey
    ) {
      const tag = document.activeElement?.tagName;
      if (tag !== 'INPUT' && tag !== 'TEXTAREA' && tag !== 'SELECT') {
        event.preventDefault();
        searchEl.focus();
      }
    } else if (event.key === 'Escape' && document.activeElement === searchEl && searchEl.value) {
      searchEl.value = '';
      applyFilters();
    }
  });

  matchCount.textContent = `${featuredItems.length} of ${rows.length}`;
  selectItem(selectedId, false);
}

init();
