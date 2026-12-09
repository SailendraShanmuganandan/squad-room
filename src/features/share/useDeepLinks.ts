// Listens for squadroom:// (and Expo Go exp://) team links and opens Team Details.
//
// Why not NavigationContainer's `linking` prop? Our root swaps whole navigator
// trees depending on auth (splash -> auth stack -> tabs). A link that arrives
// while logged out or still restoring would point at a screen that does not
// exist yet, and `linking` would drop it. Instead we store the id as "pending"
// in Redux and open it as soon as the user is authenticated and navigation is ready.
import { useCallback, useEffect, useState } from 'react';
import * as Linking from 'expo-linking';

import { navigationRef } from '../../navigation/navigationRef';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { selectAuthStatus } from '../auth/authSlice';
import { parseTeamLink } from './deepLink';
import { clearPendingTeamId, selectPendingTeamId, setPendingTeamId } from './deepLinkSlice';

export function useDeepLinks() {
  const dispatch = useAppDispatch();
  const authStatus = useAppSelector(selectAuthStatus);
  const pendingTeamId = useAppSelector(selectPendingTeamId);
  // True once NavigationContainer has mounted (set via its onReady callback).
  const [navReady, setNavReady] = useState(false);

  // 1) Collect links: the one that launched the app, plus any while it is open.
  useEffect(() => {
    const handleUrl = (url: string | null) => {
      const teamId = url ? parseTeamLink(url) : null;
      if (teamId) dispatch(setPendingTeamId(teamId)); // invalid links are ignored
    };

    // Cold start: the app was opened by tapping a link.
    void Linking.getInitialURL().then(handleUrl);

    // Warm start: app already running when a link is opened.
    const subscription = Linking.addEventListener('url', ({ url }) => handleUrl(url));
    return () => subscription.remove();
  }, [dispatch]);

  // 2) Open the pending team once everything is ready. Until then it just waits.
  useEffect(() => {
    const ready = navReady || navigationRef.isReady();
    if (!pendingTeamId || authStatus !== 'authenticated' || !ready) return;

    // Home tab -> Team Details. initial: false keeps the Home list underneath,
    // so Back goes to the list. TeamDetails has getId (see HomeStack), so a
    // different team opens as a new screen even if Details is already showing.
    navigationRef.navigate('HomeTab', {
      screen: 'TeamDetails',
      params: { teamId: pendingTeamId },
      initial: false,
    });
    dispatch(clearPendingTeamId());
  }, [pendingTeamId, authStatus, navReady, dispatch]);

  // Pass to <NavigationContainer onReady={...}>.
  const onNavigationReady = useCallback(() => setNavReady(true), []);
  return { onNavigationReady };
}
