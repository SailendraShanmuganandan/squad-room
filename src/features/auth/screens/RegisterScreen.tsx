// Register screen: layout only. All logic lives in useRegisterForm.
import { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';

import { Banner, Button, FormTextField, ScreenContainer } from '../../../shared/components';
import { useTheme, type Theme } from '../../theme';
import { AuthHeader } from '../components/AuthHeader';
import { useRegisterForm } from '../hooks/useRegisterForm';

export function RegisterScreen() {
  const theme = useTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);
  const { control, onSubmit, isLoading, apiError, passwordHidden, togglePassword, goToLogin } =
    useRegisterForm();

  // Same eye toggle for both password fields.
  const passwordIcon = passwordHidden ? 'eye' : 'eye-off';
  const passwordIconLabel = passwordHidden ? 'Show password' : 'Hide password';

  return (
    <ScreenContainer scroll>
      <View style={styles.form}>
        <AuthHeader title="Create account" subtitle="Join Squad Room" />

        <FormTextField
          control={control}
          name="firstName"
          label="First name"
          autoComplete="given-name"
        />
        <FormTextField
          control={control}
          name="lastName"
          label="Last name"
          autoComplete="family-name"
        />
        <FormTextField
          control={control}
          name="username"
          label="Username"
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="username-new"
        />
        <FormTextField
          control={control}
          name="email"
          label="Email"
          keyboardType="email-address"
          autoCapitalize="none"
          autoComplete="email"
        />
        <FormTextField
          control={control}
          name="password"
          label="Password"
          secureTextEntry={passwordHidden}
          autoCapitalize="none"
          autoComplete="new-password"
          rightIcon={passwordIcon}
          rightIconLabel={passwordIconLabel}
          onRightIconPress={togglePassword}
        />
        <FormTextField
          control={control}
          name="confirmPassword"
          label="Confirm password"
          secureTextEntry={passwordHidden}
          autoCapitalize="none"
          autoComplete="new-password"
          rightIcon={passwordIcon}
          rightIconLabel={passwordIconLabel}
          onRightIconPress={togglePassword}
        />

        {apiError ? <Banner variant="error" message={apiError} /> : null}

        <Button title="Create account" icon="user-plus" onPress={onSubmit} loading={isLoading} />
        <Button title="I already have an account" variant="link" onPress={goToLogin} />
      </View>
    </ScreenContainer>
  );
}

const makeStyles = (t: Theme) =>
  StyleSheet.create({
    form: { flex: 1, justifyContent: 'center', gap: t.spacing.md },
  });
