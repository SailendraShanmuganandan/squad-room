// Header buttons for Team Details (top-right).
import { StyleSheet, View } from 'react-native';

import { FavouriteButton } from '../../favourites/components/FavouriteButton';
import type { Team } from '../types';

type Props = {
  team: Team;
};

export function DetailsHeaderActions({ team }: Props) {
  return (
    <View style={styles.row}>
      <FavouriteButton team={team} />
      {/* SHARE BUTTON goes here in the deep-link step. */}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center' },
});
