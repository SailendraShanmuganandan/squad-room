// Stores the auth token in the device's encrypted storage (Keychain / Keystore).
// Only the token goes here — never in AsyncStorage, which is unencrypted.
import * as SecureStore from 'expo-secure-store';

const TOKEN_KEY = 'squadroom.accessToken';

// Returns true if the token was saved.
export async function saveToken(token: string): Promise<boolean> {
  try {
    await SecureStore.setItemAsync(TOKEN_KEY, token);
    return true;
  } catch {
    return false;
  }
}

// Returns the saved token, or null if none exists or reading fails.
export async function getToken(): Promise<string | null> {
  try {
    return await SecureStore.getItemAsync(TOKEN_KEY);
  } catch {
    return null;
  }
}

// Removes the token; ignores errors (nothing more we can do on logout).
export async function clearToken(): Promise<void> {
  try {
    await SecureStore.deleteItemAsync(TOKEN_KEY);
  } catch {
    // ignore
  }
}
