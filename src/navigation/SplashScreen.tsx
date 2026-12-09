// Shown while restoreSession checks secure storage on app start.
import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { useTheme } from '../features/theme';

export function SplashScreen() {
  const { colors } = useTheme();

  return (
    <View
      style={[styles.center, { backgroundColor: colors.background }]}
      accessibilityLabel="Loading"
    >
      <ActivityIndicator size="large" color={colors.primary} />
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
