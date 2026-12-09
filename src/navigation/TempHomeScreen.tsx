// TEMPORARY: logged-in placeholder. Replaced by the bottom tabs in the next step.
import { StyleSheet, Text, View } from 'react-native';

import { selectUser } from '../features/auth/authSlice';
import { logout } from '../features/auth/authThunks';
import { useTheme } from '../features/theme';
import { Button, ScreenContainer } from '../shared/components';
import { useAppDispatch, useAppSelector } from '../store/hooks';

export function TempHomeScreen() {
  const { colors, spacing, typography } = useTheme();
  const user = useAppSelector(selectUser);
  const dispatch = useAppDispatch();

  return (
    <ScreenContainer>
      <View style={[styles.center, { gap: spacing.lg }]}>
        <Text style={{ ...typography.heading, color: colors.text }}>Hi, {user?.firstName}</Text>
        <Button title="Logout" icon="log-out" onPress={() => dispatch(logout())} />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center' },
});
