// All Team Details logic: load the team, then (only after that) its squad.
import { getErrorMessage } from '../../../shared/utils/getErrorMessage';
import { filterSquad } from '../filterSquad';
import { useGetPlayersByTeamQuery, useGetTeamByIdQuery } from '../teamsApi';

// Which squad UI to show. 'hidden' = no players, so the section disappears.
export type SquadStatus = 'loading' | 'error' | 'hidden' | 'ready';

export function useTeamDetails(teamId: string) {
  const teamQuery = useGetTeamByIdQuery(teamId);
  const team = teamQuery.data;

  // skip until the team exists: never two requests at once (rate-limit safety),
  // and no squad request at all for an unknown ID.
  const playersQuery = useGetPlayersByTeamQuery(teamId, { skip: !team });

  // Overall screen state, checked in this order.
  const status = teamQuery.isLoading
    ? 'loading'
    : teamQuery.isError
      ? 'error'
      : team
        ? 'ready'
        : 'notFound'; // API answered { teams: null }

  const squad = filterSquad(playersQuery.data ?? []);
  const squadStatus: SquadStatus = playersQuery.isLoading
    ? 'loading'
    : playersQuery.isError
      ? 'error'
      : squad.length > 0
        ? 'ready'
        : 'hidden';

  return {
    status,
    team,
    errorMessage: teamQuery.error ? getErrorMessage(teamQuery.error) : null,
    retry: () => void teamQuery.refetch(),
    squad,
    squadStatus,
    retrySquad: () => void playersQuery.refetch(),
  } as const;
}
