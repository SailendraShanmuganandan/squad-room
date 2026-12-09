// PLACEHOLDER Home screen: proves typed navigation to TeamDetails works.
import { StyleSheet, Text, View } from 'react-native';

import type { HomeScreenProps } from '../../../navigation/types';
import { Button, ScreenContainer } from '../../../shared/components';
import { useTheme } from '../../theme';

export function HomeScreen({ navigation }: HomeScreenProps<'HomeList'>) {
  const { colors, spacing, typography } = useTheme();

  return (
    <ScreenContainer edges={[]}>
      <View style={[styles.center, { gap: spacing.lg }]}>
        <Text style={{ ...typography.heading, color: colors.text }}>Home</Text>
        {/* teamId must be a string: TypeScript rejects anything else. */}
        <Button
          title="Open sample team"
          icon="arrow-right"
          onPress={() => navigation.navigate('TeamDetails', { teamId: '135800' })}
        />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center' },
});
