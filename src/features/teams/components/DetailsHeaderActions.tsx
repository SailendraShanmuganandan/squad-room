// Header buttons for Team Details (top-right): favourite and share.
import { StyleSheet, View } from 'react-native';

import { FavouriteButton } from '../../favourites/components/FavouriteButton';
import { ShareButton } from '../../share/components/ShareButton';
import type { Team } from '../types';

type Props = {
  team: Team;
};

export function DetailsHeaderActions({ team }: Props) {
  return (
    <View style={styles.row}>
      <FavouriteButton team={team} />
      <ShareButton teamId={team.id} teamName={team.name} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center' },
});
