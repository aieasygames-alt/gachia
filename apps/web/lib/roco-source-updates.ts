// Explicit publication receipts; Payload-protected historical metadata stays intact.
const SOURCE_DATES: Record<string, string> = {
  'cbt-registration-guide': '2026-12-01',
  'platforms-and-download-guide': '2026-12-01',
  'roco-kingdom-release-date-guide': '2026-12-01',
  'what-is-roco-kingdom': '2026-12-02',
  'pre-registration-rewards-faq': '2026-12-02',
  'roco-kingdom-crossplay-guide': '2026-12-02',
  'is-roco-kingdom-free-to-play': '2026-12-02',
  'co-op-and-social-guide': '2026-12-02',
  'jinies-guide': '2026-12-02',
  'global-cn-content-roadmap': '2026-12-02',
  'starter-guide': '2026-12-02',
  'battle-system-guide': '2026-12-02',
  'roco-kingdom-vs-pokemon': '2026-12-02',
};
export const ROCO_SOURCE_UPDATED_GUIDES = Object.keys(SOURCE_DATES);

export function getRocoSourceCheckedAt(gameId: string, id: string) {
  return gameId === 'roco' && Object.hasOwn(SOURCE_DATES, id) ? SOURCE_DATES[id] : undefined;
}

export function isRocoSourceUpdatedGuide(gameId: string, id: string) {
  return Boolean(getRocoSourceCheckedAt(gameId, id));
}
