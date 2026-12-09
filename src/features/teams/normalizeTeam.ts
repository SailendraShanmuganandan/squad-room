// Pure functions that turn raw TheSportsDB records into our clean models.
import type { Player, RawPlayer, RawTeam, Team } from './types';

// "" , "   " and null/undefined all become null; real text is trimmed.
const clean = (value: string | null | undefined): string | null => {
  const trimmed = value?.trim();
  return trimmed ? trimmed : null;
};

export function normalizeTeam(raw: RawTeam): Team {
  return {
    id: raw.idTeam,
    name: raw.strTeam,
    badge: clean(raw.strBadge),
    // Many teams (e.g. Sri Lankan) have no banner: use fan art, else null.
    banner: clean(raw.strBanner) ?? clean(raw.strFanart1),
    country: clean(raw.strCountry),
    stadium: clean(raw.strStadium),
    location: clean(raw.strLocation),
    formedYear: clean(raw.intFormedYear),
    league: clean(raw.strLeague),
    description: clean(raw.strDescriptionEN),
  };
}

// No results (null) or an error string: treat as an empty list.
export function normalizeTeams(raw: RawTeam[] | string | null): Team[] {
  return Array.isArray(raw) ? raw.map(normalizeTeam) : [];
}

export function normalizePlayer(raw: RawPlayer): Player {
  return {
    id: raw.idPlayer,
    name: raw.strPlayer,
    position: clean(raw.strPosition),
    nationality: clean(raw.strNationality),
    // Cutout (transparent PNG) looks best; fall back to the thumbnail.
    photo: clean(raw.strCutout) ?? clean(raw.strThumb),
  };
}

// No squad data (null) or an error string: treat as an empty list.
export function normalizePlayers(raw: RawPlayer[] | string | null): Player[] {
  return Array.isArray(raw) ? raw.map(normalizePlayer) : [];
}
