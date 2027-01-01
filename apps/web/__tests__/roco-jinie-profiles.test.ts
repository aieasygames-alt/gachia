import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it, vi } from 'vitest';
vi.mock('@/lib/i18n/navigation', () => ({ Link: ({ href, children }: { href: string; children: string }) => createElement('a', { href }, children) }));
import { RocoJinieProfile, RocoJinieIndex, rocoJinieMetadata } from '@/components/wiki/roco-jinie-profiles';
import { getRocoJinieProfile } from '@gachia/data/cms/roco-profiles';

it('renders six sourced profiles while retaining all four unverified historical links in each locale', () => {
  for (const locale of ['zh', 'en', 'ja'] as const) {
    const html = renderToStaticMarkup(createElement(RocoJinieIndex, { locale }));
    expect(html).toContain('Sparka');expect(html).toContain('Cerulla');
    expect(html).toContain('Dimo');expect(html).toContain('Meevy');
    for (const id of ['meewee','blazehound','catapawn','dustler']) expect(html).toContain(`/roco/characters/${id}`);
    for (const id of ['dimo', 'meevy', 'vargyr', 'duckiji']) expect(html).toContain(`/roco/characters/${id}`);
    expect(html).not.toContain('<img');
  }
});
it('renders official names, source links and scope without restoring artwork or claiming index approval', () => {
  for (const locale of ['zh', 'en', 'ja'] as const) for (const id of ['sparka', 'cerulla', 'dimo', 'meevy', 'vargyr', 'duckiji']) {
    const profile = getRocoJinieProfile(id);if (!profile) throw new Error('Formal profile missing');
    const html = renderToStaticMarkup(createElement(RocoJinieProfile, { profile, locale }));
    expect(html).toContain(profile.nameEn);expect(html).toContain(profile.nameJa);expect(html).toContain(profile.imageSource);
    expect(html).toContain(profile.sourceEn);expect(html).toContain(profile.sourceJa);expect(html).toContain(profile.height);expect(html).toContain(profile.weight);
    expect(html).not.toContain('<img');expect(html).not.toContain('/images/roco/characters/');
    expect(rocoJinieMetadata(locale, id)).toMatchObject({ robots: { index: false, follow: true }, alternates: { canonical: `https://gachia.com/${locale}/roco/characters/${id}` } });
    expect(rocoJinieMetadata(locale, id)?.alternates).not.toHaveProperty('languages');
  }
  expect(rocoJinieMetadata('zh', 'meewee')).toBeNull();
});
