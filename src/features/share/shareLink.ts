// Builds a shareable link for a team using the right scheme for where the app runs.
import * as Linking from 'expo-linking';

// createURL picks the prefix automatically:
//   Expo Go:   exp://<your-ip>:8081/--/team/<id>
//   Built app: squadroom://team/<id>   (scheme from app.json)
export function buildTeamLink(teamId: string): string {
  return Linking.createURL(`team/${teamId}`);
}
