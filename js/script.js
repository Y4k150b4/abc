// Map of deal IDs that have dedicated pages
const detailPages = {
  'maribank': '/banks/maribank-referral-code/',
  'trust-bank': '/banks/trust-bank-referral-code/',
  'moomoo': '/investment/moomoo-referral-code/',
  'tiger': '/investment/tiger-brokers-referral-code/',
  'shopback': '/shopping/shopback-referral-code/',
  'stashaway': '/investing/stashaway-referral-code/'
};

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
    const displayCode = deal.code;
    const detailLink = detailPages[deal.id]
      ? `<a href="${detailPages[deal.id]}" class="view-details" style="font-size:0.85rem;margin-top:8px;display:inline-block;">View details</a>`
      : '';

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
        ${detailLink}
      </div>
      <div class="deal-footer">
        <span>Expires: ${deal.expiry}</span>
        <a href="${deal.link}" target="_blank" rel="sponsored noopener noreferrer" class="cta-btn">Get Deal</a>
      </div>
    </article>
  `;
  }).join('');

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

// Init — last verified date is now static in HTML
document.addEventListener('DOMContentLoaded', () => {
  renderFilters();
  renderDeals();
});
