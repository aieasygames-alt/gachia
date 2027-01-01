import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it, vi } from 'vitest';
import { ROCO_EVENTS, getEventStatus } from '@/lib/game-data/roco-events';
vi.mock('@/lib/i18n/navigation', () => ({ Link: ({ href, children }: { href: string; children: string }) => createElement('a', { href }, children) }));
import { RocoGlobalEvents } from '@/components/wiki/roco-events';

it('renders the ended archive, source links and locale clock from the CMS publication', () => {
  for (const locale of ['zh', 'en', 'ja'] as const) {
    const html = renderToStaticMarkup(createElement(RocoGlobalEvents, { locale }));
    expect(html).toContain('data-roco-event-archive');
    expect(html).toContain('data-event-id="quack-quack-test-2026"');
    expect(html).toContain('dateTime="2026-10-27T04:30:00Z"');
    expect(html).toContain('dateTime="2026-11-16T02:30:00Z"');
    expect(html).toContain(locale === 'ja' ? 'https://rocokingdom.com/ja/news/detail/' : 'https://rocokingdom.com/news/detail/');
    expect(html).toContain(locale === 'zh' ? '10:30' : locale === 'ja' ? '11:30' : '02:30');
    expect(html).not.toContain('未核实：旧Steam');
  }
});

it('preserves the separate legacy CN day boundaries without restoring withdrawn global entries', () => {
  expect(ROCO_EVENTS.roco).toEqual([]);
  expect(ROCO_EVENTS['roco-cn']).toHaveLength(3);
  const event = ROCO_EVENTS['roco-cn'][0];
  if (!event) throw new Error('CN reference event missing');
  expect(getEventStatus(event, new Date('2026-05-20T23:59:59Z'))).toBe('upcoming');
  expect(getEventStatus(event, new Date('2026-05-21T00:00:00Z'))).toBe('live');
  expect(getEventStatus(event, new Date('2026-09-20T23:59:59Z'))).toBe('live');
  expect(getEventStatus(event, new Date('2026-09-21T00:00:00Z'))).toBe('ended');
});
