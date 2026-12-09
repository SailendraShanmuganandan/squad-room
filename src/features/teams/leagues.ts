// The filter chips on Home, in display order. Each chip knows which API search to run.

// Either search by exact league name, or by sport + country.
export type ChipQuery =
  | { kind: 'league'; name: string }
  | { kind: 'country'; sport: string; country: string };

export type LeagueChip = {
  id: string;
  label: string;
  query: ChipQuery;
};

export const LEAGUE_CHIPS = [
  { id: 'sri-lanka', label: 'Sri Lanka', query: { kind: 'country', sport: 'Cricket', country: 'Sri Lanka' } },
  { id: 'ipl', label: 'IPL', query: { kind: 'league', name: 'Indian Premier League' } },
  { id: 'lpl', label: 'LPL', query: { kind: 'league', name: 'Lanka Premier League' } },
  { id: 'psl', label: 'PSL', query: { kind: 'league', name: 'Pakistan Super League' } },
  { id: 'bbl', label: 'Big Bash', query: { kind: 'league', name: 'Australian Big Bash League' } },
  { id: 'epl', label: 'Premier League', query: { kind: 'league', name: 'English Premier League' } },
] as const satisfies readonly LeagueChip[];

// Union of valid ids ('sri-lanka' | 'ipl' | ...), so a typo is a compile error.
export type LeagueChipId = (typeof LEAGUE_CHIPS)[number]['id'];

export const DEFAULT_CHIP_ID: LeagueChipId = 'sri-lanka';

// Looks up a chip by id (always found, because the id type only allows real ids).
export const getChip = (id: LeagueChipId): LeagueChip =>
  LEAGUE_CHIPS.find((chip) => chip.id === id) ?? LEAGUE_CHIPS[0];
