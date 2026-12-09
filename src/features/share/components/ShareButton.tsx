// Header button that opens the system share sheet with a deep link to the team.
import { Pressable, Share, StyleSheet } from 'react-native';
import { Feather } from '@expo/vector-icons';

import { useTheme } from '../../theme';
import { buildTeamLink } from '../shareLink';

type Props = {
  teamId: string;
  teamName: string;
};

export function ShareButton({ teamId, teamName }: Props) {
  const { colors, iconSize, minTouch } = useTheme();

  const onShare = async () => {
    const link = buildTeamLink(teamId);
    // Dev only: print the link so it can be copied from the terminal for testing.
    if (__DEV__) console.log('[share] team link:', link);
    try {
      await Share.share({ message: `Check out ${teamName} on Squad Room: ${link}` });
    } catch {
      // Share sheet failed to open: nothing useful to show the user.
    }
  };

  return (
    <Pressable
      onPress={onShare}
      accessibilityRole="button"
      accessibilityLabel="Share team"
      style={({ pressed }) => [
        styles.button,
        { width: minTouch, height: minTouch },
        pressed && styles.pressed,
      ]}
    >
      <Feather name="share-2" size={iconSize.md} color={colors.primary} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { alignItems: 'center', justifyContent: 'center' },
  pressed: { opacity: 0.6 },
});
