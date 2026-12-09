// Lets code outside screens (like the deep-link handler) navigate.
import { createNavigationContainerRef } from '@react-navigation/native';

// Typed with the global RootParamList (the logged-in tabs), see types.ts.
export const navigationRef = createNavigationContainerRef<ReactNavigation.RootParamList>();
