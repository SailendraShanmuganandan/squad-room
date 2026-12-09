// Heart toggle. Feather has no filled heart, so the state is shown by colour.
import { Pressable, StyleSheet } from 'react-native';
import { Feather } from '@expo/vector-icons';

import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { useTheme } from '../../theme';
import { selectIsFavourite, toggleFavourite } from '../favouritesSlice';
import { toFavourite, type FavouriteSource } from '../toFavourite';

type Props = {
  team: FavouriteSource; // a Team or a FavouriteTeam both fit
};

export function FavouriteButton({ team }: Props) {
  const { colors, iconSize, minTouch } = useTheme();
  const dispatch = useAppDispatch();
  const isFavourite = useAppSelector((state) => selectIsFavourite(state, team.id));

  return (
    <Pressable
      onPress={() => dispatch(toggleFavourite(toFavourite(team, Date.now())))}
      accessibilityRole="button"
      accessibilityLabel={isFavourite ? 'Remove from favourites' : 'Add to favourites'}
      accessibilityState={{ selected: isFavourite }}
      style={({ pressed }) => [
        styles.button,
        { width: minTouch, height: minTouch },
        pressed && styles.pressed,
      ]}
    >
      <Feather
        name="heart"
        size={iconSize.md}
        color={isFavourite ? colors.danger : colors.textMuted}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { alignItems: 'center', justifyContent: 'center' },
  pressed: { opacity: 0.6 },
});
