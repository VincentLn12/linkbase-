import { describe, expect, it } from 'vitest';

import { toPublicLinks } from './public-profile';

describe('toPublicLinks', () => {
  it('keeps order and maps to plain objects', () => {
    expect(
      toPublicLinks([
        { _id: 'b', title: 'Second', url: 'https://b.example' },
        { _id: 'a', title: 'First', url: 'http://a.example' },
      ]),
    ).toEqual([
      { id: 'b', title: 'Second', url: 'https://b.example' },
      { id: 'a', title: 'First', url: 'http://a.example' },
    ]);
  });

  it('drops links whose URL is not http or https', () => {
    const links = toPublicLinks([
      { _id: '1', title: 'Bad', url: 'javascript:alert(1)' },
      { _id: '2', title: 'Data', url: 'data:text/html,hi' },
      { _id: '3', title: 'Good', url: 'https://ok.example' },
    ]);
    expect(links.map((link) => link.id)).toEqual(['3']);
  });

  it('drops links with a missing title or URL', () => {
    expect(toPublicLinks([{ _id: '1', url: 'https://ok.example' }, { _id: '2', title: 'No URL' }])).toEqual([]);
  });

  it('never copies extra fields such as userId', () => {
    const [link] = toPublicLinks([{ _id: '1', title: 'T', url: 'https://ok.example', userId: 'secret' } as never]);
    expect(Object.keys(link ?? {})).toEqual(['id', 'title', 'url']);
  });
});
