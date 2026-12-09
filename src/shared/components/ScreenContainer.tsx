// Screen wrapper: respects safe areas (notch, status bar) and applies the theme background.
// In scroll mode it also lifts content above the keyboard, so inputs are never hidden.
import type { ReactNode } from 'react';
import { KeyboardAvoidingView, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';

import { useTheme } from '../../features/theme';

type Props = {
  children: ReactNode;
  scroll?: boolean; // wrap content in a keyboard-aware ScrollView (use for forms)
  edges?: Edge[]; // which sides get safe-area padding
};

export function ScreenContainer({ children, scroll = false, edges = ['top', 'bottom'] }: Props) {
  const { colors, spacing } = useTheme();
  const padding = { padding: spacing.md };

  return (
    <SafeAreaView edges={edges} style={[styles.fill, { backgroundColor: colors.background }]}>
      {scroll ? (
        // 'padding' on both platforms: Expo apps are edge-to-edge, so Android
        // no longer resizes the window for the keyboard by itself.
        <KeyboardAvoidingView behavior="padding" style={styles.fill}>
          <ScrollView
            contentContainerStyle={[styles.grow, padding]}
            keyboardShouldPersistTaps="handled"
          >
            {children}
          </ScrollView>
        </KeyboardAvoidingView>
      ) : (
        <View style={[styles.fill, padding]}>{children}</View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  // Lets short content be vertically centred inside the ScrollView.
  grow: { flexGrow: 1 },
});
