// A saved team: a small snapshot, enough to draw a card without calling the API.
export type FavouriteTeam = {
  id: string;
  name: string;
  badge: string | null;
  country: string | null;
  league: string | null;
  addedAt: number; // ms timestamp, used to sort newest first
};
