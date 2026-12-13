// Tests turning raw TheSportsDB records into clean models.
import { normalizePlayers, normalizeTeam, normalizeTeams } from './normalizeTeam';
import type { RawTeam } from './types';

// A complete raw team; tests override only the fields they care about.
const rawTeam = (overrides: Partial<RawTeam> = {}): RawTeam => ({
  idTeam: '135800',
  strTeam: 'Colombo Strikers',
  strBadge: 'https://img.example/badge.png',
  strBanner: 'https://img.example/banner.jpg',
  strFanart1: 'https://img.example/fanart.jpg',
  strCountry: 'Sri Lanka',
  strStadium: 'R. Premadasa Stadium',
  strLocation: 'Colombo',
  intFormedYear: '2023',
  strLeague: 'Lanka Premier League',
  strDescriptionEN: 'A franchise team.',
  ...overrides,
});

describe('normalizeTeam', () => {
  it('maps raw fields to the clean model', () => {
    expect(normalizeTeam(rawTeam())).toEqual({
      id: '135800',
      name: 'Colombo Strikers',
      badge: 'https://img.example/badge.png',
      banner: 'https://img.example/banner.jpg',
      country: 'Sri Lanka',
      stadium: 'R. Premadasa Stadium',
      location: 'Colombo',
      formedYear: '2023',
      league: 'Lanka Premier League',
      description: 'A franchise team.',
    });
  });

  it('turns empty and whitespace-only strings into null', () => {
    const team = normalizeTeam(rawTeam({ strStadium: '', strLocation: '   ', strDescriptionEN: null }));
    expect(team.stadium).toBeNull();
    expect(team.location).toBeNull();
    expect(team.description).toBeNull();
  });

  it('trims real text', () => {
    expect(normalizeTeam(rawTeam({ strCountry: '  Sri Lanka ' })).country).toBe('Sri Lanka');
  });

  it('falls back to fan art when the banner is missing', () => {
    expect(normalizeTeam(rawTeam({ strBanner: '' })).banner).toBe('https://img.example/fanart.jpg');
  });

  it('uses null when both banner and fan art are missing', () => {
    expect(normalizeTeam(rawTeam({ strBanner: null, strFanart1: '' })).banner).toBeNull();
  });
});

describe('normalizeTeams', () => {
  it('normalizes every team in an array', () => {
    const teams = normalizeTeams([rawTeam({ idTeam: '1' }), rawTeam({ idTeam: '2' })]);
    expect(teams.map((t) => t.id)).toEqual(['1', '2']);
  });

  it('returns [] when the API sends null (no results)', () => {
    expect(normalizeTeams(null)).toEqual([]);
  });

  it("returns [] for the API's error string", () => {
    expect(normalizeTeams('Invalid Team ID passed')).toEqual([]);
  });
});

describe('normalizePlayers', () => {
  it('returns [] for null and for an error string', () => {
    expect(normalizePlayers(null)).toEqual([]);
    expect(normalizePlayers('No data')).toEqual([]);
  });
});
