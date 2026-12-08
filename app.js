// Static demo data only. This page does not store or transmit credentials.
const items = [
  { name: 'GitHub · Northstar', detail: 'Login · jordan@northstar.studio', icon: 'GH', bg: '#f0f0ef', color: '#333a35', collection: 'Engineering', dot: '#7ca184', date: 'Just now', shared: ['JD', 'MK'] },
  { name: 'Figma workspace', detail: 'Login · design@northstar.studio', icon: 'F', bg: '#f9efed', color: '#d27668', collection: 'Design team', dot: '#a69ab8', date: 'Yesterday', shared: ['JD', 'AL', 'MK'] },
  { name: 'Cloud dashboard', detail: 'API token · ••••••••demo', icon: '☁', bg: '#edf3f7', color: '#6590ad', collection: 'Engineering', dot: '#7ca184', date: 'Nov 24, 2025', shared: [] },
  { name: 'Studio Wi-Fi', detail: 'Secure note · Office network', icon: '⌁', bg: '#f8f2e7', color: '#bd9a5d', collection: 'Personal', dot: '#d3ad69', date: 'Nov 21, 2025', shared: [] },
  { name: 'Linear · Northstar', detail: 'Login · jordan@northstar.studio', icon: '◈', bg: '#f0eef8', color: '#8072aa', collection: 'Engineering', dot: '#7ca184', date: 'Nov 18, 2025', shared: ['JD', 'MK'] },
  { name: 'Brand guidelines', detail: 'Secure note · Updated color palette', icon: '✳', bg: '#f8f0ed', color: '#c27d64', collection: 'Design team', dot: '#a69ab8', date: 'Nov 15, 2025', shared: ['JD', 'AL'] },
  { name: 'Demo database', detail: 'Login · staging.example.test', icon: 'DB', bg: '#edf3ee', color: '#68836c', collection: 'Engineering', dot: '#7ca184', date: 'Nov 12, 2025', shared: [] },
  { name: 'Travel notes', detail: 'Secure note · Sample itinerary', icon: '✈', bg: '#f3eff7', color: '#8c7c9f', collection: 'Personal', dot: '#d3ad69', date: 'Nov 09, 2025', shared: [] },
  { name: 'Product roadmap', detail: 'Secure note · Q1 planning', icon: '↗', bg: '#eef3f6', color: '#7393a6', collection: 'Design team', dot: '#a69ab8', date: 'Nov 06, 2025', shared: ['JD', 'AL'] },
  { name: 'Test API key', detail: 'API token · ••••••••sample', icon: '⌘', bg: '#f1f0eb', color: '#86836e', collection: 'Engineering', dot: '#7ca184', date: 'Nov 02, 2025', shared: [] },
  { name: 'Personal journal', detail: 'Secure note · Private thoughts', icon: '▤', bg: '#f7eff1', color: '#ac7d8b', collection: 'Personal', dot: '#d3ad69', date: 'Oct 29, 2025', shared: [] },
  { name: 'App store account', detail: 'Login · jordan@northstar.studio', icon: '▣', bg: '#eff1f4', color: '#788397', collection: 'Personal', dot: '#d3ad69', date: 'Oct 26, 2025', shared: [] }
];
let showAll = false;
const rows = document.getElementById('itemRows');
const search = document.getElementById('searchInput');
function render() {
  const query = search.value.trim().toLowerCase();
  const filtered = items.filter(item => `${item.name} ${item.detail} ${item.collection}`.toLowerCase().includes(query));
  const visible = showAll || query ? filtered : filtered.slice(0, 6);
  rows.innerHTML = visible.map(item => `<div class="item-row" tabindex="0" role="button" aria-label="Open ${escapeHtml(item.name)} (demo)"><div class="item-name-cell"><span class="item-logo" style="background:${item.bg};color:${item.color}">${escapeHtml(item.icon)}</span><span class="item-copy"><strong>${escapeHtml(item.name)}</strong><small>${escapeHtml(item.detail)}</small></span></div><span class="item-collection"><i style="background:${item.dot}"></i>${escapeHtml(item.collection)}</span><span class="item-date">${escapeHtml(item.date)}</span><span class="shared-avatars">${item.shared.map((person, i) => `<span class="mini-avatar" title="Demo collaborator ${i + 1}">${escapeHtml(person)}</span>`).join('')}</span><span class="row-more">···</span></div>`).join('');
}
function escapeHtml(value) { return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char])); }
let toastTimer;
function toast(message) { const el = document.getElementById('toast'); el.textContent = message; el.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('show'), 2600); }
search.addEventListener('input', render);
document.getElementById('loadMore').addEventListener('click', () => { showAll = true; render(); document.querySelector('.item-total').textContent = items.length; toast('Showing all fictional demo items'); });
document.getElementById('addItem').addEventListener('click', () => toast('Demo only — adding and saving items is disabled.'));
document.querySelector('.tiny-plus').addEventListener('click', () => toast('Demo only — collections are illustrative.'));
document.querySelector('.filter-button').addEventListener('click', () => toast('Demo only — filters are not connected.'));
document.querySelector('.notice-close').addEventListener('click', () => document.querySelector('.notice').remove());
document.querySelectorAll('.item-row').forEach(row => row.addEventListener('click', () => toast('Sample record — no real credentials are stored.')));
document.addEventListener('keydown', event => { if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); search.focus(); } });
render();
