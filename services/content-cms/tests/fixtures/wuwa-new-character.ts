export const wuwaCharacterInput = () => ({
  foundation: { id: 'wuwa-contract-fixture', name: '隔离角色样本', rarity: 5, element: 'Spectro', weaponType: 'Pistols',
    releaseVersion: '3.8', description: '仅用于隔离数据库验证的角色样本。', acquisition: '隔离测试唤取' },
  evidence: [{ url: 'https://mc.kurogames.com/main/news/detail/5779', title: '隔离合同测试引用，不是事实核验', checkedOn: '2026-11-27',
    snapshotSHA256: '0'.repeat(64), excerpt: '隔离测试：证据格式校验不等于事实核验，发布前必须人工核对公告。',
    fields: ['name', 'rarity', 'element', 'weaponType', 'releaseVersion', 'description', 'acquisition'] }],
})
