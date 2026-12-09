// Long text collapsed to a few lines, with a "Read more / Read less" toggle.
import { useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Button } from '../../../shared/components';
import { useTheme, type Theme } from '../../theme';

const COLLAPSED_LINES = 5;
// Roughly 5 lines on a phone; shorter text needs no toggle.
const TOGGLE_MIN_LENGTH = 300;

type Props = {
  text: string;
};

export function ExpandableText({ text }: Props) {
  const theme = useTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);
  const [expanded, setExpanded] = useState(false);
  const canToggle = text.length > TOGGLE_MIN_LENGTH;

  return (
    <View>
      {/* numberOfLines undefined = show everything. */}
      <Text style={styles.body} numberOfLines={expanded || !canToggle ? undefined : COLLAPSED_LINES}>
        {text}
      </Text>
      {canToggle ? (
        <View style={styles.toggle}>
          <Button
            title={expanded ? 'Read less' : 'Read more'}
            icon={expanded ? 'chevron-up' : 'chevron-down'}
            variant="link"
            onPress={() => setExpanded((value) => !value)}
          />
        </View>
      ) : null}
    </View>
  );
}

const makeStyles = (t: Theme) =>
  StyleSheet.create({
    body: { ...t.typography.body, color: t.colors.text, lineHeight: t.typography.body.fontSize * 1.5 },
    // Left-aligned link, still a 48dp touch target from Button.
    toggle: { alignSelf: 'flex-start' },
  });
