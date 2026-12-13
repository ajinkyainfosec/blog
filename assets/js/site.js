function setupTheme() {
  const button = document.querySelector('[data-theme-toggle]');
  const root = document.documentElement;
  const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
  const isDark = () => root.dataset.theme ? root.dataset.theme === 'dark' : systemTheme.matches;

  function updateButton() {
    const dark = isDark();
    button.setAttribute('aria-pressed', String(dark));
    button.querySelector('[data-theme-icon]').textContent = dark ? '☀' : '☾';
  }

  button.addEventListener('click', () => {
    root.dataset.theme = isDark() ? 'light' : 'dark';
    try {
      localStorage.setItem('learn-with-ajinkya-theme', root.dataset.theme);
    } catch {
      // Keep the selected theme for the current page.
    }
    updateButton();
  });
  systemTheme.addEventListener('change', updateButton);
  updateButton();
  button.hidden = false;
}

function setupArchive(archive) {
  const form = archive.querySelector('[data-filters]');
  const count = archive.querySelector('[data-result-count]');
  const fields = ['q', 'category', 'tag'];
  const entries = Array.from(archive.querySelectorAll('[data-entry]'), element => {
    const tags = JSON.parse(element.dataset.tags);
    const body = element.querySelector('[data-search-text]').content.textContent;
    const searchable = [element.textContent, element.dataset.category, ...tags, body].join(' ');
    return { element, tags, searchable: searchable.toLowerCase() };
  });

  function render() {
    const query = form.elements.q.value.trim().toLowerCase();
    const terms = query ? query.split(/\s+/) : [];
    const category = form.elements.category.value;
    const tag = form.elements.tag.value;
    let visible = 0;

    for (const entry of entries) {
      const matches = (!category || entry.element.dataset.category === category)
        && (!tag || entry.tags.includes(tag))
        && terms.every(term => entry.searchable.includes(term));
      entry.element.hidden = !matches;
      if (matches) visible += 1;
    }

    count.textContent = visible === 0
      ? 'No articles match your filters.'
      : `${visible} ${visible === 1 ? 'article' : 'articles'}`;
  }

  function syncUrl() {
    const url = new URL(window.location.href);
    for (const field of fields) {
      const value = form.elements[field].value.trim();
      if (value) url.searchParams.set(field, value);
      else url.searchParams.delete(field);
    }
    window.history.replaceState(null, '', url);
  }

  function restoreFilters() {
    const params = new URLSearchParams(window.location.search);
    for (const field of fields) {
      const input = form.elements[field];
      const value = params.get(field) || '';
      input.value = input instanceof HTMLSelectElement
        && !Array.from(input.options).some(option => option.value === value) ? '' : value;
    }
    render();
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    syncUrl();
    render();
  });
  form.addEventListener('input', () => {
    syncUrl();
    render();
  });
  form.addEventListener('reset', () => {
    requestAnimationFrame(() => {
      syncUrl();
      render();
    });
  });
  window.addEventListener('popstate', restoreFilters);
  window.addEventListener('pageshow', restoreFilters);
  restoreFilters();
  form.hidden = false;
  count.hidden = false;
}

function setupContents(body) {
  const toc = document.querySelector('[data-toc]');
  const headings = body.querySelectorAll('h2[id], h3[id], h4[id], h5[id], h6[id]');
  if (!headings.length) return;

  const list = toc.querySelector('ul');
  const levels = [{ level: 0, list }];
  for (const heading of headings) {
    const level = Number(heading.tagName.slice(1));
    while (levels.length > 1 && level <= levels.at(-1).level) levels.pop();
    const parent = levels.at(-1);
    const item = document.createElement('li');
    const link = document.createElement('a');
    link.href = '#' + encodeURIComponent(heading.id);
    link.textContent = heading.textContent;
    item.append(link);
    const sublist = document.createElement('ul');
    item.append(sublist);
    parent.list.append(item);
    levels.push({ level, list: sublist });
  }
  list.querySelectorAll('ul:empty').forEach(sublist => sublist.remove());
  toc.hidden = false;
}

function enableCopy(button, value, status) {
  const label = button.textContent.trim();
  let reset;
  button.addEventListener('click', async () => {
    clearTimeout(reset);
    try {
      await navigator.clipboard.writeText(value);
      button.textContent = 'Copied';
      status.textContent = 'Copied to clipboard.';
    } catch {
      button.textContent = 'Copy failed';
      status.textContent = 'Copy failed. Select and copy the text manually.';
    }
    reset = setTimeout(() => {
      button.textContent = label;
      status.textContent = '';
    }, 2500);
  });
  button.hidden = false;
}

function setupArticle(body) {
  setupContents(body);
  if (!navigator.clipboard?.writeText) return;

  for (const code of body.querySelectorAll('pre > code')) {
    const container = code.closest('.highlighter-rouge') || code.parentElement;
    const box = document.createElement('div');
    const toolbar = document.createElement('div');
    const button = document.createElement('button');
    const status = document.createElement('span');
    box.className = 'code-box';
    toolbar.className = 'code-toolbar';
    status.className = 'visually-hidden';
    status.setAttribute('role', 'status');
    button.type = 'button';
    button.textContent = 'Copy code';
    container.before(box);
    toolbar.append(button, status);
    box.append(toolbar, container);
    enableCopy(button, code.textContent, status);
  }

  const share = document.querySelector('[data-copy-link]');
  enableCopy(share, share.dataset.copyLink, document.querySelector('[data-copy-status]'));
}

setupTheme();
const archive = document.querySelector('[data-archive]');
if (archive) setupArchive(archive);
const article = document.querySelector('[data-article-body]');
if (article) setupArticle(article);
