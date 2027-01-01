// Immutable intake template for the first Payload-managed global test archive.
// Website readers consume the published CMS snapshot, never this intake template.
export const rocoTestArchives = [
  {
    id: 'quack-quack-test-2026',
    region: 'global',
    category: 'test',
    startAt: '2026-10-27T04:30:00Z',
    endAt: '2026-11-16T02:30:00Z',
    checkedAt: '2026-12-02',
    title: {
      zh: 'Quack Quack Test 国际服封闭测试（已结束）',
      en: 'Quack Quack Test — concluded global CBT',
      ja: 'クワックテスト — 終了済み国際CBT',
    },
    access: {
      zh: '历史测试仅限获选的Level Infinite账号，支持PC、iOS、Android及英语、日语。服务器已关闭，现在不能加入或补做测试任务。',
      en: 'This historical test required the selected Level Infinite account and supported PC, iOS, Android, English and Japanese. Servers are closed; entry and unfinished test tasks are no longer available.',
      ja: '当選したLevel Infiniteアカウント向けの過去テストで、PC・iOS・Android、英語・日本語に対応していました。サーバーは終了し、今から参加や未完了課題の達成はできません。',
    },
    rewards: {
      zh: '结束公告将累计登录任务条件调整为5天／10天。已达标的测试限定奖励安排在正式上线后用原测试账号领取，具体方式待后续公告；现在不能补做，也不表示测试进度继承。',
      en: 'The end notice adjusted cumulative-login requirements to 5/10 days. Earned test-exclusive rewards are planned for claim after official launch with the original test account, under later instructions. Tasks cannot be completed now and rewards do not imply progress carryover.',
      ja: '終了告知は累計ログイン条件を5日／10日に変更しました。達成済み限定特典は正式配信後に同じテストアカウントで受取予定で、方法は続報待ちです。今から課題達成はできず、特典は進行引継ぎを意味しません。',
    },
    progress: {
      zh: '测试进度不继承未来版本。公告计划在结束30天后删除数据，本档案不据此断言12月2日已完成删除。未公布的新测试或正式发售日期不填入日历。',
      en: 'Test progress will not carry over to future versions. The notice schedules deletion 30 days after closure; this archive does not establish completed deletion on December 2. Unannounced tests or release dates are not calendar entries.',
      ja: 'テスト進行は将来版へ引継ぎ不可。終了30日後のデータ削除予定は、12月2日の削除完了の証拠ではありません。未発表の次回テストや正式配信日を日程に追加しません。',
    },
    sources: [
      {
        url: 'https://rocokingdom.com/news/detail/?id=snl4lsbqxsohduk3n4z8t170',
        urlJa: 'https://rocokingdom.com/ja/news/detail/?id=snl4lsbqxsohduk3n4z8t170',
        label: { zh: '官方开测公告', en: 'Official test-start notice', ja: '公式開始告知' },
      },
      {
        url: 'https://rocokingdom.com/news/detail/?id=m0e191qz5ax1h3ipb12ahve1',
        urlJa: 'https://rocokingdom.com/ja/news/detail/?id=m0e191qz5ax1h3ipb12ahve1',
        label: { zh: '官方结束与奖励调整公告', en: 'Official conclusion and reward adjustment', ja: '公式終了・特典条件変更告知' },
      },
    ],
  },
];
