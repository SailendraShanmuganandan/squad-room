// Pure function: keeps only real players and caps the squad preview size.
import type { Player } from './types';

const STAFF_PATTERN = /coach|manager|director|analyst/i;
export const SQUAD_PREVIEW_LIMIT = 10;

export function filterSquad(players: Player[]): Player[] {
  return (
    players
      // Staff appear in the same list (e.g. "Assistant Coach"); drop them.
      // Players with no position are kept: we cannot tell they are staff.
      .filter((player) => !player.position || !STAFF_PATTERN.test(player.position))
      .slice(0, SQUAD_PREVIEW_LIMIT)
  );
}
