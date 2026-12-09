// Loads the teams for one chip and exposes simple flags for the Home screen.
import { useState } from 'react';

import { getErrorMessage } from '../../../shared/utils/getErrorMessage';
import type { LeagueChipId } from '../leagues';
import { useGetTeamsByChipQuery } from '../teamsApi';

export function useHomeTeams(chipId: LeagueChipId) {
  const { currentData, isFetching, error, refetch } = useGetTeamsByChipQuery(chipId);
  // Separate flag so the pull-to-refresh spinner only shows for a user pull.
  const [refreshing, setRefreshing] = useState(false);

  // currentData is only for THIS chip (`data` would briefly show the previous chip's teams).
  const teams = currentData ?? [];
  const hasData = currentData !== undefined;

  const onRefresh = async () => {
    setRefreshing(true);
    try {
      await refetch();
    } finally {
      setRefreshing(false);
    }
  };

  return {
    teams,
    // Full-screen spinner: fetching and nothing to show yet.
    isLoading: isFetching && !hasData && !refreshing,
    // Only show the error screen when there is no data to fall back on.
    errorMessage: error && !hasData && !isFetching ? getErrorMessage(error) : null,
    isEmpty: hasData && teams.length === 0,
    refreshing,
    onRefresh,
    retry: () => {
      void refetch();
    },
  };
}
