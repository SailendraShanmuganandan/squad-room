// Pure function: copies the fields we keep from a team into a favourite snapshot.
import type { Team } from '../teams/types';
import type { FavouriteTeam } from './types';

// Anything with these fields works: a full Team or an existing FavouriteTeam.
export type FavouriteSource = Pick<Team, 'id' | 'name' | 'badge' | 'country' | 'league'>;

// `now` is passed in (not Date.now() inside) so tests get a predictable result.
export function toFavourite(team: FavouriteSource, now: number): FavouriteTeam {
  return {
    id: team.id,
    name: team.name,
    badge: team.badge,
    country: team.country,
    league: team.league,
    addedAt: now,
  };
}
