import { GAMES, GAME_IDS } from '../../../packages/core/constants/index.ts';
import { headerFeaturedGameIds } from '../../../packages/ui/header-navigation.ts';
import { escape } from './html.ts';

const base = '/zh/petit-planet';
const allGames = [...GAME_IDS.map(id => ({ id, name: GAMES[id].name.zh })), { id: 'petit-planet', name: '星布谷地' }];
const sections = [
  { href: base, label: '游戏首页' }, { href: `${base}/guides/launch-status`, label: '公测信息' },
  { href: `${base}/guides/reservation-download`, label: '预约与下载' },
  { href: `${base}/guides/launch-faq`, label: '公测 FAQ' }, { href: `${base}/guides`, label: '攻略百科' },
];
export function header(path: string, slugs: string[]) {
  const available = new Set(slugs.map(slug => `${base}/guides/${slug}`));
  return `<a class="skip-link" href="#main-content">跳至主要内容</a><header class="gachia-header"><div class="gachia-header__top"><div class="gachia-header__container">
  <a class="gachia-header__brand" href="/zh"><img src="/_games/petit-planet/logo.webp" alt="" width="36" height="36"><span>Gachia</span></a>
  <nav class="gachia-header__games" aria-label="游戏导航">${headerFeaturedGameIds.map(id => `<a href="/zh/${id}">${escape(GAMES[id].name.zh)}</a>`).join('')}<a href="${base}" aria-current="page">星布谷地</a><a href="/zh/games">更多游戏</a></nav>
  <div class="gachia-header__actions"><button class="search-trigger" type="button" data-open-search aria-label="搜索 Gachia" aria-haspopup="dialog" aria-controls="site-search"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg><span>搜索</span><kbd>⌘K</kbd></button>
  <nav class="gachia-header__locale" aria-label="语言导航"><a href="${escape(path)}" aria-current="page">中文</a><a href="/en" title="前往 Gachia 英文首页">English</a><a href="/ja" title="前往 Gachia 日文首页">日本語</a></nav></div></div></div>
  <nav class="game-nav" aria-label="星布谷地栏目"><div>${sections.filter(s => s.href === base || s.href === `${base}/guides` || available.has(s.href)).map(s => `<a href="${s.href}"${s.href === path ? ' aria-current="page"' : ''}>${s.label}</a>`).join('')}</div></nav></header>`;
}
export function footer() {
  const links = (items: [string, string][]) => `<ul>${items.map(([label, url]) => `<li><a href="${url}">${label}</a></li>`).join('')}</ul>`;
  return `<footer class="site-footer"><div class="footer-grid"><section><h3>Gachia</h3><p>Gachia 是非官方资料站。内容来源、适用版本与核验状态需逐页核对；未核实内容不代表官方确认。素材权利归各自权利人所有。</p></section><section><h4>Games</h4>${links(allGames.map(g => [escape(g.name), `/zh/${g.id}`]))}</section><section><h4>资源</h4>${links([['关于 Gachia','/zh/about'],['网站地图','/zh/sitemap'],['API','/zh/api']])}</section><section><h4>Legal</h4>${links([['隐私政策','/zh/privacy'],['服务条款','/zh/terms'],['联系我们','/zh/contact']])}</section></div><p class="copyright">© ${new Date().getUTCFullYear()} Gachia. All rights reserved.</p></footer>`;
}
export function searchDialog() {
  return `<dialog id="site-search" aria-labelledby="search-title"><div class="search-heading"><h2 id="search-title">搜索 Gachia</h2><button type="button" data-close-search aria-label="关闭搜索">关闭 <kbd>Esc</kbd></button></div><label class="sr-only" for="search-query">搜索角色、武器、材料或星布谷地攻略</label><input id="search-query" type="search" placeholder="搜索角色、武器、材料或星布谷地攻略…" autocomplete="off"><p id="search-state" role="status" aria-live="polite">输入关键词开始搜索。</p><div id="search-results"></div></dialog>`;
}
