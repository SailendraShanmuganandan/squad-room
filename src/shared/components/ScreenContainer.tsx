// Screen wrapper: respects safe areas (notch, status bar) and applies the theme background.
import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';

import { useTheme } from '../../features/theme';

type Props = {
  children: ReactNode;
  scroll?: boolean; // wrap content in a ScrollView
  edges?: Edge[]; // which sides get safe-area padding
};

export function ScreenContainer({ children, scroll = false, edges = ['top', 'bottom'] }: Props) {
  const { colors, spacing } = useTheme();
  const padding = { padding: spacing.md };

  return (
    <SafeAreaView edges={edges} style={[styles.fill, { backgroundColor: colors.background }]}>
      {scroll ? (
        <ScrollView contentContainerStyle={padding} keyboardShouldPersistTaps="handled">
          {children}
        </ScrollView>
      ) : (
        <View style={[styles.fill, padding]}>{children}</View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
});
