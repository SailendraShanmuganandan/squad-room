// App logo icon + title + subtitle shown at the top of Login and Register.
import { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';

import { useTheme, type Theme } from '../../theme';

type Props = {
  title: string;
  subtitle: string;
};

export function AuthHeader({ title, subtitle }: Props) {
  const theme = useTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);

  return (
    <View style={styles.container}>
      <Feather name="users" size={theme.iconSize.lg} color={theme.colors.primary} />
      <Text style={styles.title} accessibilityRole="header">
        {title}
      </Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
    </View>
  );
}

const makeStyles = (t: Theme) =>
  StyleSheet.create({
    container: { alignItems: 'center', gap: t.spacing.xs, marginBottom: t.spacing.md },
    title: { ...t.typography.heading, color: t.colors.text },
    subtitle: { ...t.typography.body, color: t.colors.textMuted, textAlign: 'center' },
  });
