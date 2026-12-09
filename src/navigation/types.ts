// Route names and the params each screen expects. Navigation calls are type-checked against these.
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { CompositeScreenProps, NavigatorScreenParams } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

// ---- Logged out ----
export type AuthStackParamList = {
  // Optional banner text, e.g. after a successful registration.
  Login: { message?: string } | undefined;
  Register: undefined;
};

// ---- Logged in ----
export type HomeStackParamList = {
  HomeList: undefined;
  // Details only receives an ID and loads its own data.
  TeamDetails: { teamId: string };
};

export type MainTabParamList = {
  // A nested navigator: params say which Home screen to open.
  HomeTab: NavigatorScreenParams<HomeStackParamList>;
  FavouritesTab: undefined;
  ProfileTab: undefined;
};

// ---- Screen prop helpers ----

// e.g. AuthScreenProps<'Login'>
export type AuthScreenProps<T extends keyof AuthStackParamList> = NativeStackScreenProps<
  AuthStackParamList,
  T
>;

// e.g. TabScreenProps<'ProfileTab'>
export type TabScreenProps<T extends keyof MainTabParamList> = BottomTabScreenProps<
  MainTabParamList,
  T
>;

// Home stack screens also live inside the tabs, so they can navigate to both.
// e.g. HomeScreenProps<'TeamDetails'>
export type HomeScreenProps<T extends keyof HomeStackParamList> = CompositeScreenProps<
  NativeStackScreenProps<HomeStackParamList, T>,
  TabScreenProps<keyof MainTabParamList>
>;

// Makes useNavigation() typed everywhere without passing generics.
// Root = the logged-in tabs (auth screens use their own AuthScreenProps).
declare global {
  namespace ReactNavigation {
    // eslint-disable-next-line @typescript-eslint/no-empty-object-type -- interface merge, no new members
    interface RootParamList extends MainTabParamList {}
  }
}
