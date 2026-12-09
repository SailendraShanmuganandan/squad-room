// Route names and the params each screen expects. Navigation calls are type-checked against these.
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

export type AuthStackParamList = {
  // Optional banner text, e.g. after a successful registration.
  Login: { message?: string } | undefined;
  Register: undefined;
};

// Props helper for screens in the auth stack, e.g. AuthScreenProps<'Login'>.
export type AuthScreenProps<T extends keyof AuthStackParamList> = NativeStackScreenProps<
  AuthStackParamList,
  T
>;
