// Pure helpers for team links. No React or Expo imports, so they are easy to unit test.

// Valid team ids: letters, digits, "_" and "-" (TheSportsDB ids are digits).
const TEAM_ID = '[A-Za-z0-9_-]+';

// Matches the "team/<id>" part in the two link forms we accept:
//   squadroom://team/135800          (built app; optional extra "/" after "://")
//   exp://192.168.1.5:8081/--/team/135800   (Expo Go: path comes after "/--/")
// then allows an optional trailing "/" and an optional ?query or #hash.
const TEAM_LINK = new RegExp(`^(?:squadroom:\\/\\/\\/?|exp:\\/\\/[^/]+\\/--\\/)team\\/(${TEAM_ID})\\/?(?:[?#].*)?$`);

// Joins a base URL and "team/<id>" with exactly one "/" between them.
// e.g. ("squadroom://", "1") -> "squadroom://team/1"
//      ("exp://host:8081/--", "1") -> "exp://host:8081/--/team/1"
export function buildTeamLinkFromBase(base: string, teamId: string): string {
  const separator = base.endsWith('/') ? '' : '/';
  return `${base}${separator}team/${teamId}`;
}

// Returns the team id from a valid team link, or null for anything else.
export function parseTeamLink(url: string): string | null {
  const match = TEAM_LINK.exec(url.trim());
  return match ? match[1] : null;
}
