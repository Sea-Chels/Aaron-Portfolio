import { describe, expect, it } from 'vitest';
import { must, MissingValueError } from './must';
import { copyrightYears, isExternal } from './site';
import { works, worksMenuLayers, IDLE_COVER } from './works';
import { coverStyle } from './covers';
import { isActivationKey } from './keys';
import { pageTitle } from './announce';

describe('must', () => {
  it('returns present values, including falsy ones', () => {
    expect(must(0, 'zero')).toBe(0);
    expect(must('', 'empty')).toBe('');
  });
  it('throws a named error for missing values', () => {
    expect(() => must(undefined, 'thing')).toThrow(MissingValueError);
    expect(() => must(null, 'thing')).toThrow('Missing thing');
  });
});

describe('copyrightYears', () => {
  it('shows a single year in the first year', () => expect(copyrightYears(2023, 2023)).toBe('2023'));
  it('shows a range afterwards', () => expect(copyrightYears(2023, 2026)).toBe('2023–2026'));
});

describe('isExternal', () => {
  it.each([
    ['https://www.behance.net/x', true],
    ['http://example.com', true],
    ['mailto:a@b.c', false],
    ['/story', false],
  ])('%s → %s', (href, expected) => expect(isExternal(href)).toBe(expected));
});

describe('works config', () => {
  it('has unique slugs', () => {
    const slugs = works.map((w) => w.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });
  it('resolves every image', () => {
    works.flatMap((w) => w.art).forEach((piece) => expect(piece.src).toBeTruthy());
  });
  it('gives the Works menu one uniquely keyed layer per gallery plus the idle cover', () => {
    const keys = worksMenuLayers.map((layer) => layer.key);
    expect(new Set(keys).size).toBe(works.length + 1);
    expect(keys).toContain(IDLE_COVER);
  });
});

describe('coverStyle', () => {
  it('layers the named overlay token over the image', () => {
    expect(coverStyle({ image: 'a.jpg', overlay: 'shade' })).toEqual({
      '--cover-image': 'url("a.jpg")',
      '--cover-overlay': 'var(--overlay-shade)',
    });
  });
  it('scales only covers marked to fit, around their focus point', () => {
    expect(coverStyle({ image: 'a.jpg', overlay: null, fit: 'cover' })).toMatchObject({
      '--cover-size': 'cover',
      '--cover-position': 'center',
    });
    expect(coverStyle({ image: 'a.jpg', overlay: null, fit: 'cover', focus: '15% center' })['--cover-position']).toBe(
      '15% center'
    );
    expect(coverStyle({ image: 'a.jpg', overlay: null })).not.toHaveProperty('--cover-size');
  });
  it('uses no overlay when none is named', () => {
    expect(coverStyle({ image: 'a.jpg', overlay: null })['--cover-overlay']).toBe('none');
  });
});

describe('isActivationKey', () => {
  it.each([
    ['Enter', true],
    [' ', true],
    ['Tab', false],
    ['Escape', false],
  ])('%j → %s', (key, expected) => expect(isActivationKey(key)).toBe(expected));
});

describe('pageTitle', () => {
  it('appends the site name', () => expect(pageTitle('Story')).toBe('Story · SPUD MD'));
  it('falls back to the site name', () => expect(pageTitle('')).toBe('SPUD MD'));
});
