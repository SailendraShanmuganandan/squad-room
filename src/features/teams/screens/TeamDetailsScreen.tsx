// PLACEHOLDER Team details: shows the teamId it received. Data loading comes later.
import { StyleSheet, Text, View } from 'react-native';

import type { HomeScreenProps } from '../../../navigation/types';
import { ScreenContainer } from '../../../shared/components';
import { useTheme } from '../../theme';

export function TeamDetailsScreen({ route }: HomeScreenProps<'TeamDetails'>) {
  const { colors, typography } = useTheme();
  // The only input this screen gets; it will fetch the team itself.
  const { teamId } = route.params;

  return (
    <ScreenContainer edges={[]}>
      <View style={styles.center}>
        <Text style={{ ...typography.title, color: colors.text }}>Team ID: {teamId}</Text>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
