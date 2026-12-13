// Tests that the squad preview drops staff and is capped in size.
import { filterSquad, SQUAD_PREVIEW_LIMIT } from './filterSquad';
import type { Player } from './types';

const player = (id: string, position: string | null): Player => ({
  id,
  name: `Player ${id}`,
  position,
  nationality: null,
  photo: null,
});

describe('filterSquad', () => {
  it('removes coaches and managers (any case, any wording)', () => {
    const squad = [
      player('1', 'Batsman'),
      player('2', 'Head Coach'),
      player('3', 'assistant coach'),
      player('4', 'Manager'),
      player('5', 'Bowler'),
    ];
    expect(filterSquad(squad).map((p) => p.id)).toEqual(['1', '5']);
  });

  it('keeps players without a position', () => {
    const squad = [player('1', null), player('2', 'Coach')];
    expect(filterSquad(squad).map((p) => p.id)).toEqual(['1']);
  });

  it('caps the list at 10 players, keeping the first ones', () => {
    const squad = Array.from({ length: 15 }, (_, i) => player(String(i), 'All-rounder'));
    const result = filterSquad(squad);
    expect(SQUAD_PREVIEW_LIMIT).toBe(10);
    expect(result).toHaveLength(10);
    expect(result[0].id).toBe('0');
    expect(result[9].id).toBe('9');
  });

  it('applies the cap after removing staff', () => {
    const staff = [player('c1', 'Coach'), player('c2', 'Manager')];
    const players = Array.from({ length: 10 }, (_, i) => player(String(i), 'Bowler'));
    expect(filterSquad([...staff, ...players])).toHaveLength(10);
  });

  it('returns [] for an empty squad', () => {
    expect(filterSquad([])).toEqual([]);
  });
});
