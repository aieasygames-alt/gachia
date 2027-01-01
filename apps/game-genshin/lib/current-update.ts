import { getGuideById } from '@/lib/data';

/** The bulletin is exported from Payload record 24; hub text derives from that publication. */
export function currentGenshinUpdate() {
  const guide = getGuideById('banner-schedule-guide');
  if (!guide) throw new Error('The published Genshin bulletin is missing');
  return { title: guide.title, summary: guide.summary, content: guide.content, checkedAt: guide.updatedAt, href: '/zh/genshin/guides/banner-schedule-guide' };
}
