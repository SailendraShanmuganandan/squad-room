// All Team Details logic: load the team, then (only after that) its squad.
import { getErrorMessage } from '../../../shared/utils/getErrorMessage';
import { filterSquad } from '../filterSquad';
import { useGetPlayersByTeamQuery, useGetTeamByIdQuery } from '../teamsApi';

// Which squad UI to show. 'hidden' = no players, so the section disappears.
export type SquadStatus = 'loading' | 'error' | 'hidden' | 'ready';

export function useTeamDetails(teamId: string) {
  const teamQuery = useGetTeamByIdQuery(teamId);
  // currentData belongs to THIS teamId only. (`data` would keep showing the
  // previous team while a new id loads.) undefined = not loaded yet,
  // null = API said "no such team".
  const team = teamQuery.currentData;

  // skip until the team exists: never two requests at once (rate-limit safety),
  // and no squad request at all for an unknown ID.
  const playersQuery = useGetPlayersByTeamQuery(teamId, { skip: !team });

  const status =
    team === undefined
      ? teamQuery.isError
        ? 'error'
        : 'loading'
      : team
        ? 'ready'
        : 'notFound';

  const squad = filterSquad(playersQuery.currentData ?? []);
  const squadStatus: SquadStatus = playersQuery.isError
    ? 'error'
    : playersQuery.isFetching && !playersQuery.currentData
      ? 'loading'
      : squad.length > 0
        ? 'ready'
        : 'hidden';

  return {
    status,
    team: team ?? null,
    errorMessage: teamQuery.error ? getErrorMessage(teamQuery.error) : null,
    retry: () => void teamQuery.refetch(),
    squad,
    squadStatus,
    retrySquad: () => void playersQuery.refetch(),
  } as const;
}
