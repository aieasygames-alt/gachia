import type { Metadata } from 'next';
import Link from 'next/link';
import { GameNav } from '@/components/game-nav';
import { PatchNotice } from '@/components/patch-notice';
import { game, launchDayVerification, launchPriority, officialSources } from '@/lib/data';

export const metadata: Metadata = { title: '绿梦：时空之声1.2版本与公测资料 | Gachia', description: '绿梦：时空之声1.2「余烬之上的明日」更新摘要、官方入口、横版动作与探索资料。', alternates: { canonical: 'https://gachia.com/zh/lvmeng' }, openGraph: { url: 'https://gachia.com/zh/lvmeng', title: '绿梦：时空之声1.2版本与公测资料', description: '官方入口、平台和已核验的1.2版本资料。', images: [{ url: 'https://gachia.com/images/og/lvmeng.webp', width: 596, height: 335, alt: '绿梦：时空之声' }] }, twitter: { card: 'summary_large_image', images: ['https://gachia.com/images/og/lvmeng.webp'] } };

export default function LvmengHome() {
  return <><GameNav isHome/><main id="main-content" tabIndex={-1} className="content">
    <div className="eyebrow">简体中文1.2版本资料站 · 2027-01-02核验</div>
    <h1>绿梦：时空之声</h1>
    <p className="lead">3D 二次元横版动作冒险游戏。玩家作为侵蚀管理局特别行动队队长，深入时空裂隙，在战斗、探索与解谜中追查大侵蚀灾厄的源头。</p>
    <div className="notice">2026年12月31日，1.2版本「余烬之上的明日」已开启（公测自2026年10月15日持续运营）。新增S级御能者薇诺娜、新调制器与同行任务；PC Windows、Android、iOS同账号游戏数据互通、同一UID。</div>
    <section className="facts" aria-label="基础信息"><div className="fact"><span>公测日期</span><strong>{game.launchDate}</strong></div><div className="fact"><span>首发平台</span><strong>{game.platforms.join(' / ')}</strong></div><div className="fact"><span>版号</span><strong>{game.license}</strong></div></section>
    <PatchNotice />
    <h2>当前优先事项</h2><div className="grid">{launchPriority.map((item) => <article className="card" key={item.phase}><span className="tag">{item.phase}</span><h3>{item.phase}核验</h3><ul className="compact-list">{item.tasks.map((task) => <li key={task}>{task}</li>)}</ul></article>)}</div>
    <h2>开服核验台</h2><p className="lead">将首日最容易影响账号、资源与培养决策的信息分开核对；未确认内容不作为开服结论。</p><div className="grid">{launchDayVerification.map((item) => <Link className="card" href={item.href} key={item.id}><span className="tag">{item.status}</span><h3>{item.title}</h3><p>{item.summary}</p></Link>)}</div><div className="link-list"><Link href="/zh/lvmeng/launch-check">进入完整开服核验台</Link></div>
    <h2>开服信息</h2><div className="grid"><Link className="card" href="/zh/lvmeng/download"><h3>预约 / 下载</h3><p>官方入口、开服状态和安装前核对。</p></Link><Link className="card" href="/zh/lvmeng/news"><h3>公告活动</h3><p>官方公告、奖励和活动状态汇总。</p></Link><Link className="card" href="/zh/lvmeng/faq"><h3>常见问题</h3><p>平台、账号、奖励和测试资料边界。</p></Link><Link className="card" href="/zh/lvmeng/redeem-codes"><h3>兑换码</h3><p>仅收录官方可核验兑换信息。</p></Link></div>
    <h2>游戏资料</h2><div className="grid"><Link className="card" href="/zh/lvmeng/characters"><h3>公开角色</h3><p>角色资料页与公测后补全计划。</p></Link><Link className="card" href="/zh/lvmeng/guides"><h3>动作、配队与探索</h3><p>横版战斗、探索和队伍机制的核验边界。</p></Link><Link className="card" href="/zh/lvmeng/starter-guide"><h3>开荒指南</h3><p>首日推进、资源和探索核验框架。</p></Link><Link className="card" href="/zh/lvmeng/map"><h3>地图探索</h3><p>区域、收集和敌人资料目录。</p></Link><Link className="card" href="/zh/lvmeng/progression"><h3>养成资料</h3><p>角色、装备、材料和货币资料库。</p></Link><Link className="card" href="/zh/lvmeng/world"><h3>世界观与术语</h3><p>公开术语和资料来源边界。</p></Link></div>
    <h2>更新追踪</h2><div className="grid"><Link className="card" href="/zh/lvmeng/version"><h3>版本动态</h3><p>版本历史与待官方确认事项。</p></Link><Link className="card" href="/zh/lvmeng/roadmap"><h3>资料更新计划</h3><p>各阶段优先核验项与资料发布标准。</p></Link></div>
    <h2>官方来源</h2><ul className="source-list">{officialSources.map((source) => <li key={source.url}><a href={source.url} rel="noreferrer">{source.label}</a></li>)}</ul>
  </main></>;
}
