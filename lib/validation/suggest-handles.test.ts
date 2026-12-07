import { describe, expect, it } from 'vitest';

import { handleSchema } from './handle';
import { suggestHandles } from './suggest-handles';

describe('suggestHandles', () => {
  it('builds three ideas from the seed', () => {
    expect(suggestHandles('maya')).toEqual(['maya-creates', 'maya_studio', 'itsmaya']);
  });

  it('strips characters handles cannot use', () => {
    expect(suggestHandles('Maya Roams!')).toEqual(['mayaroams-creates', 'mayaroams_studio', 'itsmayaroams']);
  });

  it('removes accents', () => {
    expect(suggestHandles('Zoë')[0]).toBe('zoe-creates');
  });

  it('returns nothing for a seed with too few usable characters', () => {
    expect(suggestHandles('')).toEqual([]);
    expect(suggestHandles('a')).toEqual([]);
    expect(suggestHandles('มายา')).toEqual([]);
  });

  it('only returns valid handles, even for a long seed', () => {
    for (const idea of suggestHandles('x'.repeat(80))) {
      expect(handleSchema.safeParse(idea).success).toBe(true);
    }
  });
});
