// Home tab: team list -> team details.
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { selectUser } from '../features/auth/authSlice';
import { HomeScreen } from '../features/teams/screens/HomeScreen';
import { TeamDetailsScreen } from '../features/teams/screens/TeamDetailsScreen';
import { useAppSelector } from '../store/hooks';
import type { HomeStackParamList } from './types';
import { useHeaderOptions } from './useHeaderOptions';

const Stack = createNativeStackNavigator<HomeStackParamList>();

export function HomeStack() {
  const headerOptions = useHeaderOptions();
  const user = useAppSelector(selectUser);

  return (
    <Stack.Navigator screenOptions={headerOptions}>
      <Stack.Screen
        name="HomeList"
        component={HomeScreen}
        options={{ title: user ? `Hi, ${user.firstName}` : 'Home' }}
      />
      {/* getId: each team id is its own screen. Navigating to a DIFFERENT team
          pushes a new Details screen instead of just swapping params on the
          current one; the same id goes back to the existing screen. */}
      <Stack.Screen
        name="TeamDetails"
        component={TeamDetailsScreen}
        options={{ title: 'Team' }}
        getId={({ params }) => params.teamId}
      />
    </Stack.Navigator>
  );
}
