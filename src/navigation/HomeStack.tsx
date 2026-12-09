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
      {/* Native stack shows the back button automatically. */}
      <Stack.Screen name="TeamDetails" component={TeamDetailsScreen} options={{ title: 'Team' }} />
    </Stack.Navigator>
  );
}
