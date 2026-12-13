// Tests building and parsing team deep links (squadroom://team/<id>).
import { buildTeamLinkFromBase, parseTeamLink } from './deepLink';

describe('parseTeamLink', () => {
  it.each([
    ['squadroom://team/135800', '135800'],
    ['squadroom:///team/135800', '135800'], // extra "/" some platforms add
    ['exp://192.168.1.5:8081/--/team/135800', '135800'], // Expo Go form
    ['squadroom://team/135800/', '135800'], // trailing slash
    ['squadroom://team/135800?ref=share', '135800'], // query string
    ['squadroom://team/135800#top', '135800'], // hash
    ['  squadroom://team/135800  ', '135800'], // surrounding spaces
    ['squadroom://team/abc_DEF-1', 'abc_DEF-1'], // all allowed characters
  ])('accepts %s', (url, expectedId) => {
    expect(parseTeamLink(url)).toBe(expectedId);
  });

  it.each([
    ['squadroom://player/135800'], // wrong path
    ['squadroom://team/'], // missing id
    ['squadroom://team/135800/players'], // extra path segment
    ['squadroom://'], // no path at all
    ['https://squadroom.app/team/135800'], // wrong scheme
    ['otherapp://team/135800'], // wrong scheme
    ['exp://192.168.1.5:8081/team/135800'], // Expo Go form without "/--/"
    ['squadroom://team/135 800'], // space in id
    ['squadroom://team/../secret'], // illegal characters
    ['squadroom://team/<script>'], // illegal characters
    [''],
  ])('rejects %s', (url) => {
    expect(parseTeamLink(url)).toBeNull();
  });
});

describe('buildTeamLinkFromBase', () => {
  it('builds the app scheme link', () => {
    expect(buildTeamLinkFromBase('squadroom://', '135800')).toBe('squadroom://team/135800');
  });

  it('adds exactly one "/" when the base has none', () => {
    expect(buildTeamLinkFromBase('exp://host:8081/--', '1')).toBe('exp://host:8081/--/team/1');
  });

  it.each([['squadroom://'], ['exp://192.168.1.5:8081/--'], ['exp://192.168.1.5:8081/--/']])(
    'round trips with parseTeamLink for base %s',
    (base) => {
      expect(parseTeamLink(buildTeamLinkFromBase(base, '135800'))).toBe('135800');
    },
  );
});
