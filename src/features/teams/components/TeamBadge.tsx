// Team badge image, with a Feather "shield" fallback if there is no badge or it fails to load.
import { useState } from 'react';
import { Image, View } from 'react-native';
import { Feather } from '@expo/vector-icons';

import { useTheme } from '../../theme';

type Props = {
  uri: string | null;
  size: number;
};

export function TeamBadge({ uri, size }: Props) {
  const { colors } = useTheme();
  const [failed, setFailed] = useState(false);
  const box = { width: size, height: size };

  if (!uri || failed) {
    return (
      <View style={[box, { alignItems: 'center', justifyContent: 'center' }]}>
        <Feather name="shield" size={size * 0.6} color={colors.textMuted} />
      </View>
    );
  }

  // "contain" keeps the whole badge visible without cropping.
  return (
    <Image
      source={{ uri }}
      style={box}
      resizeMode="contain"
      onError={() => setFailed(true)}
      accessible={false}
    />
  );
}
