// INTERIM Team details: loads the team from its ID and shows the name.
// Full layout comes in the next step.
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

import type { HomeScreenProps } from '../../../navigation/types';
import { ErrorState, ScreenContainer } from '../../../shared/components';
import { getErrorMessage } from '../../../shared/utils/getErrorMessage';
import { useTheme } from '../../theme';
import { useGetTeamByIdQuery } from '../teamsApi';

export function TeamDetailsScreen({ route }: HomeScreenProps<'TeamDetails'>) {
  const { colors, typography } = useTheme();
  // The only input this screen gets: it fetches the team itself.
  const { teamId } = route.params;
  const { data: team, isLoading, error, refetch } = useGetTeamByIdQuery(teamId);

  return (
    <ScreenContainer edges={[]}>
      <View style={styles.center}>
        {isLoading ? (
          <ActivityIndicator size="large" color={colors.primary} />
        ) : error ? (
          <ErrorState message={getErrorMessage(error)} onRetry={() => void refetch()} />
        ) : (
          <Text style={{ ...typography.title, color: colors.text }}>
            {team ? team.name : 'Team not found'}
          </Text>
        )}
        <Text style={{ ...typography.caption, color: colors.textMuted }}>ID: {teamId}</Text>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
