import type { Article, Publication } from './content.ts';
import { escape } from './html.ts';
import { header, footer, searchDialog } from './navigation.ts';
export { escape } from './html.ts';

const base = '/zh/petit-planet';
const html = (s: string, status = 200) => new Response(s, { status, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } });
function shell(title: string, description: string, path: string, content: string, origin: string, docs: Article[] = []) {
  return `<!doctype html><html lang="zh-CN" data-game="petit-planet"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#111827"><title>${escape(title)} | 星布谷地 | Gachia</title><meta name="description" content="${escape(description)}"><link rel="canonical" href="${escape(origin + path)}"><meta property="og:title" content="${escape(title)} | 星布谷地"><meta property="og:image" content="${escape(origin)}/_games/petit-planet/cover.png"><link rel="stylesheet" href="/_games/petit-planet/site.css"><script src="/_games/petit-planet/site.js" defer></script></head><body>${header(path, docs.map(d => d.slug))}
  <main id="main-content" tabindex="-1"><nav class="breadcrumbs" aria-label="面包屑"><a href="/zh">中文</a><span>›</span><a href="${base}">星布谷地</a>${path !== base ? '<span>›</span><a href="'+base+'/guides">攻略百科</a>' : ''}</nav>${content}</main>
  ${footer()}${searchDialog()}</body></html>`;
}
function card(d: Article) {
  return `<a class="article-card" href="${base}/guides/${d.slug}"><div class="article-card__meta"><span>攻略百科</span><time datetime="${escape(d.checkedAt)}">${escape(d.checkedAt)}</time></div><h2>${escape(d.title)}</h2><p>${escape(d.summary)}</p><span class="read-more">查看详情 →</span></a>`;
}
function article(d: Article, docs: Article[]) {
  const body = d.body.split(/\n\s*\n/).map(p => p.startsWith('## ') ? `<h2>${escape(p.slice(3))}</h2>` : `<p>${escape(p).replaceAll('\n', '<br>')}</p>`).join('');
  return `<div class="reading-layout"><article class="reading panel"><div class="eyebrow">星布谷地 · 攻略百科</div><h1>${escape(d.title)}</h1><p class="lead">${escape(d.summary)}</p><div class="article-meta"><time datetime="${escape(d.checkedAt)}">核验 ${escape(d.checkedAt)}</time><span>${escape(d.region)}</span></div><div class="prose">${body}</div><aside class="boundary"><h2>适用范围与待补信息</h2><p>${escape(d.boundary)}</p></aside><section class="sources"><h2>资料来源</h2>${d.sources.map(s => `<a href="${escape(s.url)}" target="_blank" rel="noopener noreferrer">${escape(s.title)} ↗</a>`).join('')}</section></article><aside class="reading-sidebar"><section class="panel"><h2>星布谷地资料导航</h2><a href="${base}">游戏首页 →</a><a href="${base}/guides">全部攻略 →</a>${docs.filter(x => x.slug !== d.slug).map(x => `<a href="${base}/guides/${x.slug}">${escape(x.title)} →</a>`).join('')}</section><section class="panel"><h2>官方入口</h2><a href="https://planet.mihoyo.com/" target="_blank" rel="noopener noreferrer">国服官网 ↗</a><a href="https://planet.hoyoverse.com/zh-cn/" target="_blank" rel="noopener noreferrer">HoYoverse 中文官网 ↗</a></section></aside></div>`;
}
export function renderPage(path: string, p: Publication | null, origin: string): Response {
  if (path.endsWith('/') && path !== '/') return new Response(null, { status: 308, headers: { location: path.slice(0, -1), 'cache-control': 'no-store' } });
  if (path === '/sitemaps/petit-planet/index.xml' || path === '/sitemap.xml') {
    const paths = p?.docs.length ? [base, `${base}/guides`, ...p.docs.map(d => `${base}/guides/${d.slug}`)] : [];
    return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${paths.map(s => `<url><loc>${escape(origin + s)}</loc></url>`).join('')}</urlset>`, { headers: { 'content-type': 'application/xml; charset=utf-8', 'cache-control': 'no-store' } });
  }
  if (![base, `${base}/guides`].includes(path) && !/^\/zh\/petit-planet\/guides\/[a-z0-9]+(?:-[a-z0-9]+)*$/.test(path)) return html(shell('页面未找到', '该页面尚未开放。', base, '<section class="panel empty"><h1>页面未找到</h1><a href="'+base+'">返回星布谷地首页 →</a></section>', origin), 404);
  if (!p) return html(shell('资料整理中', '星布谷地资料整理中。', base, '<section class="panel empty"><h1>正在整理资料</h1><p>请稍后再来查看。</p></section>', origin), 503);
  if (path.startsWith(`${base}/guides/`)) {
    const d = p.docs.find(d => path === `${base}/guides/${d.slug}`);
    return d ? html(shell(d.title, d.summary, path, article(d, p.docs), origin, p.docs)) : html(shell('页面未找到', '该资料尚未发布或已撤回。', base, '<section class="panel empty"><h1>这份资料尚未公开</h1><a href="'+base+'/guides">返回攻略百科 →</a></section>', origin), 404);
  }
  const launch = p.docs.find(d => d.slug === 'launch-status');
  const published = new Set(p.docs.map(d => d.slug));
  const links = [
    {slug:'launch-status', label:'公测信息'}, {slug:'reservation-download', label:'下载与安装'},
    {slug:'system-requirements', label:'配置要求'}, {slug:'account-server-guide', label:'账号与选服'},
    {slug:'beginner-first-day', label:'新手第一天'}, {slug:'launch-rewards', label:'福利领取'},
    {slug:'launch-faq', label:'公测 FAQ'},
  ].filter(x => published.has(x.slug));
  const quickLinks = links.map(x => `<a href="${base}/guides/${x.slug}">${x.label} →</a>`).join('') + `<a href="${base}/guides">攻略百科 →</a>`;
  const intro = path === base ? `<section class="game-heading"><div class="game-title"><img src="/_games/petit-planet/cover.png" alt="" width="56" height="56"><h1>星布谷地</h1></div><p>${escape(launch?.summary || '星布谷地公测资讯、官方下载入口与中文攻略。')}</p></section><section class="game-hero panel"><div><span class="eyebrow">公测资讯与新手指南</span><h2>公测指南与新手攻略</h2><p>核对开服安排、下载与配置，选好账号和服务器，再了解福利与游戏玩法。</p><div class="hero-actions">${links.slice(0, 2).map((x, i) => `<a class="button${i ? ' secondary' : ''}" href="${base}/guides/${x.slug}">${x.label} →</a>`).join('')}</div></div><figure><img src="/_games/petit-planet/cover.png" alt="星布谷地星海场景，角色乘小船经过发光星星" width="1600" height="900" fetchpriority="high"></figure></section><div class="quick-links">${quickLinks}</div>` : `<section class="directory-heading"><h1>星布谷地攻略百科</h1><p>开服安排、下载安装、账号选服与生活玩法指南。</p></section>`;
  const listing = `<section class="notes"><div class="section-heading"><h2>${path === base ? '精选攻略' : '全部攻略'}</h2><span>${p.docs.length} 篇资料</span></div><div class="article-grid">${p.docs.length ? p.docs.map(card).join('') : '<p class="empty">目前暂无公开资料。</p>'}</div></section>`;
  return html(shell(path === base ? '游戏攻略 Wiki' : '攻略百科', '星布谷地公测资讯、官方下载入口、配置要求与中文攻略。', path, intro + listing, origin, p.docs));
}
