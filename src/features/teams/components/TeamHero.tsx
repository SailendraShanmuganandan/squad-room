// Top of Team Details: banner (or a themed colour block) with the badge overlapping its bottom edge.
import { useMemo } from 'react';
import { Image, StyleSheet, View } from 'react-native';

import { useTheme, type Theme } from '../../theme';
import { TeamBadge } from './TeamBadge';

const HERO_HEIGHT = 180;
const BADGE_SIZE = 96;

type Props = {
  banner: string | null;
  badge: string | null;
};

export function TeamHero({ banner, badge }: Props) {
  const theme = useTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);

  return (
    <View>
      {banner ? (
        <Image source={{ uri: banner }} style={styles.hero} resizeMode="cover" accessible={false} />
      ) : (
        // No banner (common for Sri Lankan teams): plain primary-colour block.
        <View style={[styles.hero, styles.fallback]} />
      )}
      {/* Negative margin pulls the badge up so half of it sits over the hero. */}
      <View style={styles.badgeCircle}>
        <TeamBadge uri={badge} size={BADGE_SIZE - theme.spacing.md} />
      </View>
    </View>
  );
}

const makeStyles = (t: Theme) =>
  StyleSheet.create({
    hero: { width: '100%', height: HERO_HEIGHT },
    fallback: { backgroundColor: t.colors.primary },
    badgeCircle: {
      width: BADGE_SIZE,
      height: BADGE_SIZE,
      marginTop: -BADGE_SIZE / 2,
      marginLeft: t.spacing.md,
      borderRadius: t.radius.pill,
      backgroundColor: t.colors.surface,
      borderWidth: 1,
      borderColor: t.colors.border,
      alignItems: 'center',
      justifyContent: 'center',
    },
  });
