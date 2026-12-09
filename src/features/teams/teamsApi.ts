// RTK Query endpoints for TheSportsDB (free key "123").
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

import { getChip, type ChipQuery, type LeagueChipId } from './leagues';
import { normalizePlayers, normalizeTeams } from './normalizeTeam';
import type { Player, RawPlayersResponse, RawTeamsResponse, Team } from './types';

// Builds the search URL for a chip. encodeURIComponent turns "Sri Lanka" into "Sri%20Lanka".
const searchUrl = (query: ChipQuery): string =>
  query.kind === 'league'
    ? `search_all_teams.php?l=${encodeURIComponent(query.name)}`
    : `search_all_teams.php?s=${encodeURIComponent(query.sport)}&c=${encodeURIComponent(query.country)}`;

export const teamsApi = createApi({
  reducerPath: 'teamsApi',
  // fetchBaseQuery parses JSON. A plain-text body such as "error code: 1015"
  // fails parsing and becomes a PARSING_ERROR, which getErrorMessage explains.
  baseQuery: fetchBaseQuery({ baseUrl: 'https://www.thesportsdb.com/api/v1/json/123/' }),
  // Rate-limit protection: keep results for 10 minutes and never refetch automatically.
  keepUnusedDataFor: 600,
  refetchOnFocus: false,
  refetchOnReconnect: false,
  endpoints: (build) => ({
    getTeamsByChip: build.query<Team[], LeagueChipId>({
      query: (chipId) => searchUrl(getChip(chipId).query),
      transformResponse: (res: RawTeamsResponse) => normalizeTeams(res.teams),
    }),

    // Returns null when the ID does not exist or is malformed -> "Team not found".
    getTeamById: build.query<Team | null, string>({
      query: (id) => `lookupteam.php?id=${encodeURIComponent(id)}`,
      transformResponse: (res: RawTeamsResponse) => {
        const [first] = normalizeTeams(res.teams);
        return first ?? null;
      },
    }),

    // Raw squad list (may include staff); filterSquad cleans it for display.
    getPlayersByTeam: build.query<Player[], string>({
      query: (teamId) => `lookup_all_players.php?id=${encodeURIComponent(teamId)}`,
      transformResponse: (res: RawPlayersResponse) => normalizePlayers(res.player),
    }),
  }),
});

export const { useGetTeamsByChipQuery, useGetTeamByIdQuery, useGetPlayersByTeamQuery } = teamsApi;
