// Supplemental source scope: the legacy CMS weapon schema has no level table or
// citation fields. The weapon's scalar stats/effect/source remain CMS-owned.
export const exemplarReference = {
  checkedAt: '2026-11-28',
  source: 'https://wiki.skland.com/endfield/detail?mainTypeId=1&subTypeId=2&gameEntryId=85&header=0',
  attack: [[1, 51], [20, 146], [40, 247], [60, 348], [80, 449], [90, 500]],
  breakthroughs: [
    { level: '20 → 40', materials: '折金票 × 2,200；强固模具 × 5；轻黯石 × 3' },
    { level: '40 → 60', materials: '折金票 × 8,500；强固模具 × 18；中黯石 × 5' },
    { level: '60 → 80', materials: '折金票 × 25,000；重型强固模具 × 20；重黯石 × 5' },
    { level: '80 → 90', materials: '折金票 × 90,000；重型强固模具 × 30；燎石 × 8；三相纳米片 × 16' },
  ],
} as const;

export function isReviewedEndfieldWeapon(id: string) {
  return id === 'exemplar';
}

export function compatibleEndfieldAlternative(id: string, weaponType?: string) {
  return id !== 'exemplar' || weaponType === 'Great Sword';
}
