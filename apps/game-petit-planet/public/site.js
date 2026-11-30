const dialog = document.querySelector('#site-search');
const query = document.querySelector('#search-query');
const results = document.querySelector('#search-results');
const state = document.querySelector('#search-state');
let entries = [], loading, opener;
function render() {
  const q = query.value.trim().toLocaleLowerCase(); results.replaceChildren();
  if (!q) { state.textContent = '输入关键词开始搜索。'; return; }
  const matches = entries.filter(e => `${e.name} ${e.nameAlt || ''}`.toLocaleLowerCase().includes(q)).slice(0, 40);
  state.textContent = matches.length ? `找到 ${matches.length} 条结果` : '暂无结果，试试其他关键词。';
  for (const item of matches) {
    const link = document.createElement('a'); link.href = item.href;
    const name = document.createElement('span'); name.textContent = item.name;
    const tag = document.createElement('small'); tag.textContent = item.type;
    link.append(name, tag); results.append(link);
  }
}
async function load() {
  if (entries.length) return;
  const responses = await Promise.allSettled([
    fetch('/api/cms/petit-planet', { cache: 'no-store' }).then(r => { if (!r.ok) throw Error(); return r.json(); }),
    fetch('/data-manifest/search-zh.json').then(r => { if (!r.ok) throw Error(); return r.json(); }),
  ]);
  const out = [];
  if (responses[0].status === 'fulfilled') for (const d of responses[0].value.docs || []) {
    if (/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(d.slug)) out.push({name: d.title, nameAlt: `星布谷地 ${d.summary}`, href: `/zh/petit-planet/guides/${d.slug}`, type:'星布谷地 · 攻略'});
  }
  if (responses[1].status === 'fulfilled') for (const [game, dataset] of Object.entries(responses[1].value)) {
    if (!/^[a-z0-9-]+$/.test(game)) continue;
    for (const [kind, label] of Object.entries({ characters:'角色', weapons:'武器', items:'材料', artifacts:'套装' })) {
      for (const d of dataset[kind] || []) if (/^[a-z0-9-]+$/.test(d.id)) out.push({ name:d.name, nameAlt:d.nameAlt, href:`/zh/${game}/${kind}/${d.id}`, type:label });
    }
  }
  if (!out.length) throw Error(); entries = out;
}
async function open(trigger) {
  opener = trigger; dialog.showModal(); query.focus(); state.textContent = '正在加载搜索内容…';
  try { await (loading ||= load()); render(); }
  catch { loading = null; state.textContent = '搜索暂时不可用，请关闭后重试。'; }
}
document.querySelectorAll('[data-open-search]').forEach(b => b.addEventListener('click', () => open(b)));
document.querySelector('[data-close-search]').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', e => { if (e.target === dialog) { const r = dialog.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close(); } });
dialog.addEventListener('close', () => opener?.focus());
query.addEventListener('input', render);
document.addEventListener('keydown', e => { if (!e.isComposing && (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); if (!dialog.open) open(document.querySelector('[data-open-search]')); } });
