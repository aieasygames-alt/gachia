import { patchChecks, patchSource } from '@/lib/data';

export function PatchNotice() {
  return <section aria-labelledby="patch-notice-title">
    <h2 id="patch-notice-title">1.2版本更新摘要</h2>
    <p>官方公告已更新至2026年12月31日（1.2「余烬之上的明日」），本站2027年1月2日核验公告；以下不是本站客户端实测结论。</p>
    <div className="grid">{patchChecks.map((item) => <article className="card" key={item.title}><h3>{item.title}</h3><p>{item.detail}</p></article>)}</div>
    <p><a href={patchSource} rel="noreferrer">查看官方1.2版本内容说明</a></p>
  </section>;
}
