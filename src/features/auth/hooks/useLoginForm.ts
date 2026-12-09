// All Login screen logic: form state, validation, password visibility and the API call.
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { getErrorMessage } from '../../../shared/utils/getErrorMessage';
import { useLoginMutation } from '../authApi';
import { loginSchema, type LoginFormValues } from '../validation';

export function useLoginForm() {
  const { control, handleSubmit } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema), // Zod schema validates on submit
    defaultValues: { username: '', password: '' },
  });

  const [login, { isLoading, error }] = useLoginMutation();
  const [passwordHidden, setPasswordHidden] = useState(true);

  // Validates, then logs in. On success, authSlice updates and RootNavigator
  // switches away from the auth stack automatically. Takes no arguments so it
  // works for both the button and the keyboard's "go" key.
  const onSubmit = () => {
    void handleSubmit((values) => login(values))();
  };

  return {
    control,
    onSubmit,
    isLoading,
    apiError: error ? getErrorMessage(error) : null,
    passwordHidden,
    togglePassword: () => setPasswordHidden((hidden) => !hidden),
  };
}
