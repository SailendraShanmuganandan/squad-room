// Responsive grid of TeamCards: 2 columns on phones, 3 on wide screens.
// Shared by Home and Favourites.
import type { ReactElement } from 'react';
import { FlatList, View, useWindowDimensions } from 'react-native';

import { useTheme } from '../../theme';
import { TeamCard, type CardTeam } from './TeamCard';

const TABLET_WIDTH = 600;

type Props = {
  teams: CardTeam[];
  onOpenTeam: (teamId: string) => void;
  emptyComponent?: ReactElement;
  refreshControl?: ReactElement<{ refreshing: boolean }>;
};

export function TeamGrid({ teams, onOpenTeam, emptyComponent, refreshControl }: Props) {
  const { spacing } = useTheme();
  const { width } = useWindowDimensions();
  const numColumns = width >= TABLET_WIDTH ? 3 : 2;

  return (
    <FlatList
      // FlatList cannot change numColumns on the fly: a new key forces a fresh render.
      key={`cols-${numColumns}`}
      data={teams}
      keyExtractor={(team) => team.id}
      numColumns={numColumns}
      columnWrapperStyle={{ gap: spacing.md }}
      contentContainerStyle={{ gap: spacing.md, paddingBottom: spacing.lg, flexGrow: 1 }}
      renderItem={({ item }) => (
        // Fixed fraction of the row so a lone last card does not stretch.
        <View style={{ flex: 1 / numColumns }}>
          <TeamCard team={item} onPress={() => onOpenTeam(item.id)} />
        </View>
      )}
      ListEmptyComponent={emptyComponent}
      refreshControl={refreshControl}
    />
  );
}
