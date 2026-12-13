// Team badge on a round light backdrop, with a Feather "shield" fallback.
// Many badges are dark logos on a transparent background; the backdrop keeps
// them visible on dark surfaces (in light mode it matches the card).
import { useMemo, useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { Feather } from '@expo/vector-icons';

import { useTheme, type Theme } from '../../theme';

// The logo fills this share of the circle, leaving a small ring of backdrop.
const LOGO_SCALE = 0.78;

type Props = {
  uri: string | null;
  size: number; // outer diameter
};

export function TeamBadge({ uri, size }: Props) {
  const theme = useTheme();
  const styles = useMemo(() => makeStyles(theme, size), [theme, size]);
  const [failed, setFailed] = useState(false);

  if (!uri || failed) {
    // No logo: plain surface circle (a light disc would make the icon hard to see in dark mode).
    return (
      <View style={[styles.circle, styles.fallback]}>
        <Feather name="shield" size={size * 0.5} color={theme.colors.textMuted} />
      </View>
    );
  }

  return (
    <View style={[styles.circle, styles.backdrop]}>
      {/* "contain" keeps the whole badge visible without cropping. */}
      <Image
        source={{ uri }}
        style={styles.logo}
        resizeMode="contain"
        onError={() => setFailed(true)}
        accessible={false}
      />
    </View>
  );
}

const makeStyles = (t: Theme, size: number) =>
  StyleSheet.create({
    circle: {
      width: size,
      height: size,
      borderRadius: t.radius.pill,
      alignItems: 'center',
      justifyContent: 'center',
    },
    backdrop: { backgroundColor: t.colors.badgeBackdrop },
    fallback: { backgroundColor: t.colors.surface },
    logo: { width: size * LOGO_SCALE, height: size * LOGO_SCALE },
  });
