// Login screen: layout only. All logic lives in useLoginForm.
import { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import type { AuthScreenProps } from '../../../navigation/types';
import { Banner, Button, FormTextField, ScreenContainer } from '../../../shared/components';
import { useTheme, type Theme } from '../../theme';
import { AuthHeader } from '../components/AuthHeader';
import { useLoginForm } from '../hooks/useLoginForm';

export function LoginScreen({ navigation, route }: AuthScreenProps<'Login'>) {
  const theme = useTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);
  const { control, onSubmit, isLoading, apiError, passwordHidden, togglePassword } =
    useLoginForm();
  // Set when we arrive here from a successful registration.
  const successMessage = route.params?.message;

  return (
    <ScreenContainer scroll>
      <View style={styles.form}>
        {successMessage ? <Banner variant="success" message={successMessage} /> : null}

        <AuthHeader title="Squad Room" subtitle="Log in to explore your favourite teams" />

        <FormTextField
          control={control}
          name="username"
          label="Username"
          placeholder="emilys"
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="username"
          returnKeyType="next"
        />
        <FormTextField
          control={control}
          name="password"
          label="Password"
          placeholder="Your password"
          secureTextEntry={passwordHidden}
          autoCapitalize="none"
          autoComplete="password"
          returnKeyType="go"
          onSubmitEditing={onSubmit}
          rightIcon={passwordHidden ? 'eye' : 'eye-off'}
          rightIconLabel={passwordHidden ? 'Show password' : 'Hide password'}
          onRightIconPress={togglePassword}
        />

        {apiError ? <Banner variant="error" message={apiError} /> : null}

        <Button title="Log in" icon="log-in" onPress={onSubmit} loading={isLoading} />

        <Text style={styles.hint}>Demo account: emilys / emilyspass</Text>

        <Button
          title="Create account"
          variant="link"
          onPress={() => navigation.navigate('Register')}
        />
      </View>
    </ScreenContainer>
  );
}

const makeStyles = (t: Theme) =>
  StyleSheet.create({
    // Centred vertically when there is room; scrolls when the keyboard is open.
    form: { flex: 1, justifyContent: 'center', gap: t.spacing.md },
    hint: { ...t.typography.caption, color: t.colors.textMuted, textAlign: 'center' },
  });
