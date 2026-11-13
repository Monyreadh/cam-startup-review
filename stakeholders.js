(() => {
  const directory = window.CSR_STAKEHOLDER_DIRECTORY || [];
  const categories = window.CSR_STAKEHOLDER_CATEGORIES || [];
  const grid = document.getElementById('stakeholderGrid');
  if (!grid || !directory.length) return;

  const categoryTabs = document.getElementById('directoryCategoryTabs');
  const title = document.getElementById('stakeholderCategoryTitle');
  const eyebrow = document.getElementById('stakeholderCategoryEyebrow');
  const intro = document.getElementById('stakeholderCategoryIntro');
  const searchInput = document.getElementById('stakeholderSearch');
  const resultCount = document.getElementById('stakeholderResultCount');
  const emptyState = document.getElementById('stakeholderEmpty');
  const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character]);

  const query = new URLSearchParams(window.location.search);
  const requestedSlug = query.get('tab');
  const selectedCategory = directory.find(category => category.slug === requestedSlug) || directory[0];
  const selectedEntries = selectedCategory.entries || [];

  if (categoryTabs) {
    categoryTabs.innerHTML = categories.map(category => {
      const active = category.slug === selectedCategory.slug;
      return `<a class="directory-category-tab${active ? ' active' : ''}" href="stakeholders.html?tab=${encodeURIComponent(category.slug)}"${active ? ' aria-current="page"' : ''}>${escapeHtml(category.title)}</a>`;
    }).join('');
  }

  if (title) title.textContent = selectedCategory.title;
  if (eyebrow) eyebrow.textContent = `Stakeholder directory · ${selectedEntries.length} listings`;
  if (intro) intro.textContent = `Organizations listed under ${selectedCategory.title} in Cambodia’s startup ecosystem.`;

  const safeWebsite = value => {
    try {
      const url = new URL(value);
      return ['http:', 'https:'].includes(url.protocol) ? url.href : '';
    } catch {
      return '';
    }
  };

  const renderEntries = () => {
    const term = (searchInput?.value || '').trim().toLowerCase();
    const matchingEntries = selectedEntries.filter(entry => `${entry.name} ${entry.group || ''}`.toLowerCase().includes(term));
    grid.innerHTML = matchingEntries.map((entry, index) => {
      const website = safeWebsite(entry.url);
      const group = entry.group ? `<span class="stakeholder-tag">${escapeHtml(entry.group)}</span>` : '';
      const link = website ? `<a class="stakeholder-website" href="${escapeHtml(website)}" target="_blank" rel="noopener noreferrer">Visit website <span aria-hidden="true">↗</span></a>` : '<span class="stakeholder-no-website">Website not listed</span>';
      const searchText = `${entry.name} ${entry.group || ''}`.toLowerCase();
      return `<article class="stakeholder-card" data-search="${escapeHtml(searchText)}"><div class="stakeholder-card-meta"><span class="stakeholder-number">${String(index + 1).padStart(2, '0')}</span>${group}</div><h3>${escapeHtml(entry.name)}</h3>${link}</article>`;
    }).join('');
    if (resultCount) resultCount.textContent = `Showing ${matchingEntries.length} of ${selectedEntries.length} stakeholders`;
    if (emptyState) emptyState.hidden = matchingEntries.length > 0;
  };

  searchInput?.addEventListener('input', renderEntries);
  renderEntries();
})();
