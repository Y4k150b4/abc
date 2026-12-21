// Render filters and deals
function renderFilters() {
  const filtersEl = document.getElementById('filters');
  filtersEl.innerHTML = categories.map(cat => 
    `<button class="filter-btn ${cat === 'All' ? 'active' : ''}" data-category="${cat}">${cat}</button>`
  ).join('');

  filtersEl.addEventListener('click', (e) => {
    if (e.target.classList.contains('filter-btn')) {
      document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
      e.target.classList.add('active');
      renderDeals(e.target.dataset.category);
    }
  });
}

function renderDeals(filter = 'All') {
  const grid = document.getElementById('deals-grid');
  const filtered = filter === 'All' ? deals : deals.filter(d => d.category === filter);

  grid.innerHTML = filtered.map(deal => {
    // Show a clean label for any URL; keep short codes as-is
    const isUrl = deal.code.startsWith('http');
    const displayCode = isUrl ? 'Referral Link' : deal.code;

    return `
    <article class="deal-card">
      <div class="deal-header">
        <span class="deal-category">${deal.category}</span>
        <h3>${deal.title}</h3>
        <div class="deal-benefit">${deal.benefit}</div>
      </div>
      <div class="deal-body">
        <p>${deal.description}</p>
        <div class="code-box">
          <code title="${deal.code}">${displayCode}</code>
          <button class="copy-btn" data-copy="${deal.code}">Copy</button>
        </div>
      </div>
      <div class="deal-footer">
        <span>Expires: ${deal.expiry}</span>
        <a href="${deal.link}" target="_blank" rel="noopener noreferrer" class="cta-btn">Get Deal</a>
      </div>
    </article>
  `;
  }).join('');

  // Attach copy handlers
  document.querySelectorAll('.copy-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const textToCopy = btn.dataset.copy;
      navigator.clipboard.writeText(textToCopy).then(() => {
        const original = btn.textContent;
        btn.textContent = 'Copied!';
        btn.classList.add('copied');
        setTimeout(() => {
          btn.textContent = original;
          btn.classList.remove('copied');
        }, 2000);
      }).catch(() => {
        alert('Failed to copy. Please copy manually: ' + textToCopy);
      });
    });
  });
}

function setLastUpdated() {
  const el = document.getElementById('last-updated');
  if (!el) return;
  const today = new Date();
  const options = { day: 'numeric', month: 'long', year: 'numeric' };
  const formatted = today.toLocaleDateString('en-SG', options);
  el.textContent = `Last updated: ${formatted}`;
}

// Init
document.addEventListener('DOMContentLoaded', () => {
  setLastUpdated();
  renderFilters();
  renderDeals();
});
