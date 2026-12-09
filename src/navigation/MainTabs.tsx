// Bottom tabs for logged-in users: Home, Favourites, Profile.
import { Feather } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { ProfileScreen } from '../features/auth/screens/ProfileScreen';
import { FavouritesScreen } from '../features/favourites/screens/FavouritesScreen';
import { useTheme } from '../features/theme';
import type { FeatherName } from '../shared/components';
import { HomeStack } from './HomeStack';
import type { MainTabParamList } from './types';
import { useHeaderOptions } from './useHeaderOptions';

const Tab = createBottomTabNavigator<MainTabParamList>();

// Feather icon for each tab.
const TAB_ICONS: Record<keyof MainTabParamList, FeatherName> = {
  HomeTab: 'home',
  FavouritesTab: 'heart',
  ProfileTab: 'user',
};

export function MainTabs() {
  const { colors, minTouch } = useTheme();
  const headerOptions = useHeaderOptions();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        ...headerOptions,
        tabBarIcon: ({ color, size }) => (
          <Feather name={TAB_ICONS[route.name]} size={size} color={color} />
        ),
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: { backgroundColor: colors.surface, borderTopColor: colors.border },
        tabBarItemStyle: { minHeight: minTouch }, // 48dp touch target per tab
        tabBarShowLabel: true,
        tabBarHideOnKeyboard: true,
      })}
    >
      {/* HomeStack draws its own header, so hide the tab header here. */}
      <Tab.Screen
        name="HomeTab"
        component={HomeStack}
        options={{ title: 'Home', headerShown: false }}
      />
      <Tab.Screen name="FavouritesTab" component={FavouritesScreen} options={{ title: 'Favourites' }} />
      <Tab.Screen name="ProfileTab" component={ProfileScreen} options={{ title: 'Profile' }} />
    </Tab.Navigator>
  );
}
