// TheSportsDB data shapes: the raw API record and the clean model the UI uses.

// Only the raw fields we read. The API sends missing values as null OR "".
export type RawTeam = {
  idTeam: string;
  strTeam: string;
  strBadge: string | null;
  strBanner: string | null;
  strFanart1: string | null;
  strCountry: string | null;
  strStadium: string | null;
  strLocation: string | null;
  intFormedYear: string | null;
  strLeague: string | null;
  strDescriptionEN: string | null;
};

// search_all_teams.php and lookupteam.php both wrap results like this;
// `teams` is null when nothing matches.
export type RawTeamsResponse = {
  teams: RawTeam[] | null;
};

// Clean model: missing values are always null, never "".
export type Team = {
  id: string;
  name: string;
  badge: string | null;
  banner: string | null;
  country: string | null;
  stadium: string | null;
  location: string | null;
  formedYear: string | null;
  league: string | null;
  description: string | null;
};
