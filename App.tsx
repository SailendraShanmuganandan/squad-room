// TEMPORARY showcase screen to visually check shared components in Expo Go.
// Will be replaced by the navigation root in a later step.
import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider } from 'react-redux';

import { selectAuthStatus } from './src/features/auth/authSlice';
import { restoreSession } from './src/features/auth/authThunks';
import { ThemeProvider, useTheme } from './src/features/theme';
import { store } from './src/store';
import { useAppDispatch, useAppSelector } from './src/store/hooks';
import {
  Button,
  Card,
  EmptyState,
  ErrorState,
  ScreenContainer,
  TextField,
} from './src/shared/components';

function Showcase() {
  const { colors, spacing, typography } = useTheme();
  const [loading, setLoading] = useState(false);
  const [hidden, setHidden] = useState(true);
  const dispatch = useAppDispatch();
  const authStatus = useAppSelector(selectAuthStatus);

  // Check secure storage for a saved session once, when the app starts.
  useEffect(() => {
    dispatch(restoreSession());
  }, [dispatch]);

  // Simulates a 1.5s request so the loading spinner can be seen.
  const fakeLoad = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 1500);
  };

  const heading = { ...typography.title, color: colors.text };

  return (
    <ScreenContainer scroll>
      <View style={[styles.column, { gap: spacing.lg }]}>
        <Text style={{ ...typography.caption, color: colors.textMuted }}>
          Session: {authStatus}
        </Text>
        <Text style={heading}>Buttons</Text>
        <Button title="Primary" icon="check" onPress={fakeLoad} loading={loading} />
        <Button title="Secondary" variant="secondary" onPress={() => undefined} />
        <Button title="Disabled" onPress={() => undefined} disabled />

        <Text style={heading}>TextField</Text>
        <TextField label="Username" placeholder="emilys" autoCapitalize="none" />
        <TextField
          label="Password"
          placeholder="••••••"
          secureTextEntry={hidden}
          rightIcon={hidden ? 'eye' : 'eye-off'}
          rightIconLabel={hidden ? 'Show password' : 'Hide password'}
          onRightIconPress={() => setHidden((h) => !h)}
          error="Password must be at least 6 characters"
        />

        <Text style={heading}>Card</Text>
        <Card onPress={() => undefined} accessibilityLabel="Sample team card">
          <Text style={{ ...typography.label, color: colors.text }}>Colombo Kaps</Text>
          <Text style={{ ...typography.caption, color: colors.textMuted }}>
            Lanka Premier League
          </Text>
        </Card>

        <Text style={heading}>EmptyState</Text>
        <Card>
          <EmptyState icon="star" title="No favourites yet" message="Tap the star on a team." />
        </Card>

        <Text style={heading}>ErrorState</Text>
        <Card>
          <ErrorState message="Could not load teams." onRetry={fakeLoad} retrying={loading} />
        </Card>
      </View>
      <StatusBar style="auto" />
    </ScreenContainer>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <ThemeProvider>
          <Showcase />
        </ThemeProvider>
      </SafeAreaProvider>
    </Provider>
  );
}

const styles = StyleSheet.create({
  column: { flexDirection: 'column' },
});
