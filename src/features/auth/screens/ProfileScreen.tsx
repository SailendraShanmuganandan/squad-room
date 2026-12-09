// Profile: who is logged in, settings, and logout.
import { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';

import { Button, Card, ScreenContainer, type FeatherName } from '../../../shared/components';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { useTheme, type Theme } from '../../theme';
import { selectUser } from '../authSlice';
import { logout } from '../authThunks';
import { Avatar } from '../components/Avatar';

export function ProfileScreen() {
  const theme = useTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);
  const user = useAppSelector(selectUser);
  const dispatch = useAppDispatch();

  // One labelled row with an icon, e.g. the email line.
  const infoRow = (icon: FeatherName, text: string) => (
    <View style={styles.row}>
      <Feather name={icon} size={theme.iconSize.sm} color={theme.colors.textMuted} />
      <Text style={styles.rowText}>{text}</Text>
    </View>
  );

  return (
    <ScreenContainer scroll edges={[]}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Avatar uri={user?.image} />
          <Text style={styles.name} accessibilityRole="header">
            {user ? `${user.firstName} ${user.lastName}` : ''}
          </Text>
        </View>

        <Card>
          {infoRow('at-sign', user?.username ?? '')}
          {infoRow('mail', user?.email ?? '')}
        </Card>

        {/* TODO(dark mode): the Appearance card with the dark mode toggle goes here. */}

        <Button
          title="Log out"
          icon="log-out"
          variant="secondary"
          onPress={() => dispatch(logout())}
        />
      </View>
    </ScreenContainer>
  );
}

const makeStyles = (t: Theme) =>
  StyleSheet.create({
    content: { gap: t.spacing.lg },
    header: { alignItems: 'center', gap: t.spacing.sm, marginTop: t.spacing.md },
    name: { ...t.typography.title, color: t.colors.text },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: t.spacing.sm,
      minHeight: t.minTouch,
    },
    rowText: { ...t.typography.body, color: t.colors.text, flex: 1 },
  });
