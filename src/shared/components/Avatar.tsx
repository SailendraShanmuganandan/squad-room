// Round profile picture; falls back to a Feather user icon if there is no image or it fails to load.
import { useMemo, useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { Feather } from '@expo/vector-icons';

import { useTheme, type Theme } from '../../features/theme';

type Props = {
  uri?: string | null;
  size?: number;
  label?: string; // screen-reader text
};

export function Avatar({ uri, size = 96, label = 'Profile picture' }: Props) {
  const theme = useTheme();
  const styles = useMemo(() => makeStyles(theme, size), [theme, size]);
  const [failed, setFailed] = useState(false);

  if (!uri || failed) {
    return (
      <View style={styles.circle} accessibilityLabel={label}>
        <Feather name="user" size={size / 2} color={theme.colors.textMuted} />
      </View>
    );
  }

  return (
    <Image
      source={{ uri }}
      style={styles.circle}
      onError={() => setFailed(true)}
      accessibilityLabel={label}
    />
  );
}

const makeStyles = (t: Theme, size: number) =>
  StyleSheet.create({
    circle: {
      width: size,
      height: size,
      borderRadius: t.radius.pill,
      backgroundColor: t.colors.surface,
      borderWidth: 1,
      borderColor: t.colors.border,
      alignItems: 'center',
      justifyContent: 'center',
    },
  });
