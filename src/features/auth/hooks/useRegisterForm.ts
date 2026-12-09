// All Register screen logic: form state, validation and the (simulated) sign-up call.
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import type { AuthStackParamList } from '../../../navigation/types';
import { getErrorMessage } from '../../../shared/utils/getErrorMessage';
import { useRegisterMutation } from '../authApi';
import { registerSchema, type RegisterFormValues } from '../validation';

const SUCCESS_MESSAGE =
  'Account created (simulated by DummyJSON). Please log in with the demo account emilys / emilyspass.';

export function useRegisterForm() {
  const navigation = useNavigation<NativeStackNavigationProp<AuthStackParamList>>();
  const { control, handleSubmit } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      username: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  });

  const [register, { isLoading, error }] = useRegisterMutation();
  const [passwordHidden, setPasswordHidden] = useState(true);

  // Called only after the Zod schema passes.
  const submitValid = async (values: RegisterFormValues) => {
    // confirmPassword is only for the form; the API does not need it.
    const { confirmPassword: _unused, ...payload } = values;
    try {
      await register(payload).unwrap();
      // popTo goes back to the existing Login screen and passes the banner text.
      navigation.popTo('Login', { message: SUCCESS_MESSAGE });
    } catch {
      // The error is exposed below via `error` from the mutation.
    }
  };

  // No arguments, so it can be passed straight to a button's onPress.
  const onSubmit = () => {
    void handleSubmit(submitValid)();
  };

  return {
    control,
    onSubmit,
    isLoading,
    apiError: error ? getErrorMessage(error) : null,
    passwordHidden,
    togglePassword: () => setPasswordHidden((hidden) => !hidden),
    goToLogin: () => navigation.popTo('Login'),
  };
}
