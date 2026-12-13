# Squad Room

A React Native (Expo) sports team explorer, cricket-first with a Sri Lankan and South Asian focus, that lets you browse teams, save favourites and share a team as a deep link.

Built for IN3210 (University of Moratuwa). Index **234184D**: domain **Sports**, twist **Share & deep link**.

## Features

- **Login and registration** against DummyJSON, with Zod validation through react-hook-form. The access token is stored in `expo-secure-store`, and the session is restored on launch by checking the token with `/auth/me`.
- **Home**: a grid of team cards filtered by league chips (Sri Lanka, IPL, LPL, PSL, Big Bash, Premier League). It has loading, error (with retry), empty and pull-to-refresh states.
- **Team details**: the screen receives only a team ID and loads its own data. It shows a hero banner and badge, stadium, location, year formed, league, an expandable description, and a squad preview of up to 10 players with coaching staff filtered out. The squad section is hidden when there are no players.
- **Favourites**: a heart toggle on cards and on the details header. Favourites are saved to AsyncStorage, survive restarts and are shown in their own tab, newest first.
- **Profile**: avatar, name, username and email, a dark mode switch and log out.
- **Share & deep link**: a share button on team details sends a `squadroom://team/<id>` link through the system share sheet. Opening that link launches the app on that team's details screen, even if the app was closed or you need to log in first.
- **Dark mode**: a toggle on Profile that is saved across restarts. On first launch the app follows the device setting.
- **Design tokens**: all colours, spacing, radii, typography and icon sizes come from one file. Touch targets are at least 48dp. Icons are Feather only.

## Screenshots

| Login | Home | Details |
| :---: | :---: | :---: |
| ![Login](docs/screenshots/login.png) | ![Home](docs/screenshots/home.png) | ![Details](docs/screenshots/details.png) |
| **Favourites** | **Share** | |
| ![Favourites](docs/screenshots/favourites.png) | ![Share](docs/screenshots/share.png) | |
| **Dark mode: Home** | **Dark mode: Profile** | |
| ![Dark mode: Home](docs/screenshots/dark_mode_2.png) | ![Dark mode: Profile](docs/screenshots/dark_mode_1.png) | |

## Tech stack

| Library | Used for |
| --- | --- |
| Expo SDK 58 + React Native 0.88 | App runtime, dev server and Expo Go |
| TypeScript (strict) | Typing for everything, including route params and Redux state. `any` is banned by ESLint |
| `@react-navigation/native`, `native-stack`, `bottom-tabs` | Auth stack, bottom tabs and the Home → Details stack |
| `@reduxjs/toolkit` (slices + RTK Query) | Client state (auth, favourites, theme, pending deep link) and server data (DummyJSON, TheSportsDB) |
| `react-redux` | Connects the store to React through typed `useAppDispatch` / `useAppSelector` hooks |
| `react-hook-form` + `@hookform/resolvers` | Login and register form state |
| `zod` (v4) | Form validation schemas. Form types are inferred from them |
| `expo-secure-store` | The auth token only (Keychain / Keystore) |
| `@react-native-async-storage/async-storage` | Favourites and the theme choice |
| `expo-linking` | Building share links and receiving incoming links |
| `react-native-safe-area-context` | Safe-area padding around screens |
| `@expo/vector-icons` (Feather only) | All icons |
| `expo-status-bar` | Status bar style that follows light/dark mode |
| Jest + `jest-expo` | Unit tests |
| ESLint + `eslint-config-expo` | Linting, plus a `no-explicit-any` error rule |

## Setup

### Prerequisites

- Node.js (I developed with Node 22) and npm
- The **Expo Go** app on an Android or iOS phone, on the same Wi-Fi network as your computer
- Optional: Android Studio / `adb` to test deep links from the command line

### Install and run

```bash
git clone https://github.com/SailendraShanmuganandan/squad-room.git squad-room
cd squad-room
npm install
npx expo start
```

Scan the QR code shown in the terminal with Expo Go (Android) or the Camera app (iOS). The app opens in Expo Go.

### Checks

```bash
npm run lint       # ESLint
npm test           # Jest unit tests
npx tsc --noEmit   # TypeScript type check
```

### Demo account

| Username | Password |
| --- | --- |
| `emilys` | `emilyspass` |

Registration is **simulated**: DummyJSON's `/users/add` returns the new user but does not save it, so you can't log in with an account you registered. After registering, the app goes back to Login with a message pointing to the demo account.

## Testing the deep link

The link format depends on how the app is running:

| Running in | Link format |
| --- | --- |
| Expo Go | `exp://<YOUR-IP>:8081/--/team/<id>` |
| Built app (dev build / APK) | `squadroom://team/<id>` |

`<YOUR-IP>` is the LAN address shown by `npx expo start` (the `exp://…` line above the QR code). `<id>` is a TheSportsDB team ID. In development, pressing Share also prints the exact link to the Metro terminal (`[share] team link: …`), which is the easiest way to get a working one.

With an Android device or emulator connected over `adb`:

```bash
# Expo Go
adb shell am start -W -a android.intent.action.VIEW -d "exp://<YOUR-IP>:8081/--/team/<id>"

# Built app
adb shell am start -W -a android.intent.action.VIEW -d "squadroom://team/<id>"
```

If you're logged out when the link arrives, the app opens Login first and goes to the team as soon as you sign in. Links that don't match the format are ignored.

## Architecture overview

### Folder structure

The code is grouped by feature. Each feature keeps its API, state, logic and UI next to each other.

```
App.tsx                      Providers + start-up (restore session, load favourites/theme)
src/
├── features/
│   ├── auth/
│   │   ├── authApi.ts           RTK Query: login, register, getMe (DummyJSON)
│   │   ├── authSlice.ts         user + status (restoring / authenticated / unauthenticated)
│   │   ├── authThunks.ts        restoreSession, logout
│   │   ├── tokenStorage.ts      expo-secure-store wrapper
│   │   ├── validation.ts        Zod login/register schemas
│   │   ├── hooks/               useLoginForm, useRegisterForm
│   │   ├── components/          AuthHeader
│   │   └── screens/             LoginScreen, RegisterScreen, ProfileScreen
│   ├── teams/
│   │   ├── teamsApi.ts          RTK Query: teams by chip, team by id, players by team
│   │   ├── leagues.ts           Home chips and the search each one runs
│   │   ├── normalizeTeam.ts     raw API record -> clean Team / Player
│   │   ├── filterSquad.ts       drop staff, cap at 10
│   │   ├── hooks/               useHomeTeams, useTeamDetails
│   │   ├── components/          TeamCard, TeamGrid, ChipRow, TeamHero, SquadSection, ...
│   │   └── screens/             HomeScreen, TeamDetailsScreen
│   ├── favourites/
│   │   ├── favouritesSlice.ts   items keyed by id, toggle/remove/hydrate, selectors
│   │   ├── favouritesStorage.ts load thunk + debounced auto-save listener
│   │   ├── toFavourite.ts       Team -> saved snapshot
│   │   ├── components/          FavouriteButton
│   │   └── screens/             FavouritesScreen
│   ├── share/
│   │   ├── deepLink.ts          pure parse/build helpers
│   │   ├── shareLink.ts         buildTeamLink (expo-linking createURL)
│   │   ├── deepLinkSlice.ts     pendingTeamId
│   │   ├── useDeepLinks.ts      listens for links, navigates when ready
│   │   └── components/          ShareButton
│   └── theme/
│       ├── tokens.ts            palettes, spacing, radius, typography, iconSize, minTouch
│       ├── ThemeContext.tsx     ThemeProvider + useTheme()
│       ├── themeSlice.ts        mode + hydrated
│       ├── themeStorage.ts      load thunk + auto-save listener
│       └── components/          DarkModeRow
├── navigation/
│   ├── RootNavigator.tsx    splash / AuthStack / MainTabs by auth status
│   ├── AuthStack.tsx, MainTabs.tsx, HomeStack.tsx
│   ├── types.ts             typed param lists
│   ├── navigationRef.ts     navigation outside components (deep links)
│   ├── useHeaderOptions.ts  themed headers
│   └── SplashScreen.tsx
├── store/
│   ├── index.ts             configureStore
│   ├── hooks.ts             useAppDispatch / useAppSelector
│   ├── createAppThunk.ts    pre-typed createAsyncThunk
│   └── listenerMiddleware.ts
└── shared/
    ├── components/          Button, Card, TextField, FormTextField, Banner, EmptyState, ErrorState, ...
    └── utils/getErrorMessage.ts
```

### Navigation tree

```
RootNavigator
├── SplashScreen                (while the session and the theme are being restored)
├── AuthStack                   (logged out)
│   ├── Login
│   └── Register
└── MainTabs                    (logged in)
    ├── HomeTab -> HomeStack
    │   ├── HomeList
    │   └── TeamDetails { teamId }
    ├── FavouritesTab
    └── ProfileTab
```

`RootNavigator` switches between the auth stack and the tabs based on `auth.status` in Redux, so login and logout need no manual navigation. All route params are typed in `src/navigation/types.ts`. `TeamDetails` uses `getId` so that opening a different team pushes a new screen.

### Data flow

```
Screen  ->  feature hook  ->  RTK Query endpoint  ->  fetchBaseQuery  ->  API
(UI only)   (useHomeTeams,     (teamsApi, authApi)                        (TheSportsDB / DummyJSON)
             useTeamDetails,         |
             useLoginForm...)        v
                              normalizeTeam / filterSquad (pure functions)
```

- **Screens** only render. Logic lives in hooks such as `useHomeTeams`, `useTeamDetails`, `useLoginForm` and `useRegisterForm`.
- **RTK Query** handles fetching, caching, loading and error flags. Team responses are normalised in `transformResponse`. The squad request waits (`skip`) until the team has loaded.
- **Slices** hold client state: `auth`, `favourites`, `theme` and `deepLink`.
- **Storage**: the token goes to `expo-secure-store`. Favourites and the theme go to AsyncStorage. On start-up, `App.tsx` dispatches `restoreSession`, `loadFavourites` and `loadTheme`.
- **Listener middleware** saves to storage automatically. When `favourites.items` changes, a listener writes the list to AsyncStorage, debounced by 300 ms. When `theme.mode` changes, another listener saves it. Both wait until the saved data has been loaded, so they never overwrite it with an empty default.
- **Errors**: `getErrorMessage` turns every RTK Query error into a short message (network, timeout, rate limit, server message, or a fallback).

## State management choice

I used **RTK Query for server data** and **plain Redux slices for client state**.

- Team lists, team details, squads and the auth calls are server data. RTK Query gives caching, request de-duplication, `isFetching`/`error` flags and `refetch` without hand-written loading reducers. That matters here because the free TheSportsDB key is rate limited: the teams API keeps results for 10 minutes (`keepUnusedDataFor: 600`) and turns off refetch-on-focus and refetch-on-reconnect, so switching back to a chip doesn't hit the API again.
- The logged-in user, favourites, theme mode and pending deep link belong to the app, not the server. They are small slices with plain reducers. That makes them easy to unit test (see `favouritesSlice.test.ts`), and other code can read them with selectors.
- Both live in one Redux store, so a thunk like `logout` can clear the session and reset the API cache in one place. Listener middleware keeps storage side effects out of reducers and components.

## How the Share & deep link twist works

1. **Share**: `TeamDetailsScreen` puts `DetailsHeaderActions` in the header, with `FavouriteButton` and `ShareButton` (`src/features/share/components/ShareButton.tsx`).
2. **Build the link**: `ShareButton` calls `buildTeamLink(teamId)` in `src/features/share/shareLink.ts`, which uses `expo-linking`'s `Linking.createURL('team/<id>')`. In a built app that gives `squadroom://team/<id>` (the `scheme` in `app.json`). In Expo Go it gives `exp://<ip>:8081/--/team/<id>`.
3. **Send it**: React Native's `Share.share` opens the system share sheet with "Check out <team> on Squad Room: <link>".
4. **Receive it**: `useDeepLinks` (`src/features/share/useDeepLinks.ts`) runs inside `RootNavigator`. It reads `Linking.getInitialURL()` when a link opens a closed app, and listens to `Linking.addEventListener('url')` while the app is running.
5. **Validate it**: each URL goes through `parseTeamLink` in `src/features/share/deepLink.ts`. This pure regex function accepts only `squadroom://team/<id>` or `exp://…/--/team/<id>` with a safe ID (letters, digits, `_`, `-`). Anything else returns `null` and is ignored.
6. **Hold it until ready**: a valid ID is stored as `pendingTeamId` in `deepLinkSlice` (`src/features/share/deepLinkSlice.ts`).
7. **Navigate**: once the user is authenticated and the `NavigationContainer` is ready, `useDeepLinks` calls `navigationRef.navigate('HomeTab', { screen: 'TeamDetails', params: { teamId }, initial: false })` and clears the pending ID. `initial: false` keeps the Home list underneath, so Back works.
8. **Load**: `TeamDetailsScreen` gets only `teamId` and loads the team through `useTeamDetails`. An unknown ID shows a "not found" state.

I didn't use React Navigation's `linking` prop because the root swaps whole navigator trees on auth state. A link that arrives during the splash screen or while logged out would point at a screen that doesn't exist yet and would be dropped. Storing it as pending in Redux avoids that.

## Key decisions

1. RTK Query for handling API requests

I chose RTK Query instead of writing API calls manually using thunks for TheSportsDB and DummyJSON. It makes handling API requests easier by providing built-in caching, loading and error states. It also makes implementing the Retry button simple with refetch. Another reason for choosing it was to avoid unnecessary API requests, especially since the free API has rate limits. For example, team data for each league is cached for 10 minutes, so switching between leagues doesn't trigger another request every time. For client-side data such as authentication, favourites and theme settings, I used regular Redux slices.

2. Secure storage for the token and AsyncStorage for other data

I used expo-secure-store to save the access token because it uses the device's Keychain or Keystore to store sensitive data securely. AsyncStorage is not encrypted, so it wouldn't be suitable for storing tokens. Instead, I use it for favourites and theme preferences, since those don't contain sensitive information. I only store the access token, while Redux keeps the user details needed by the UI. When the app starts, it checks whether the saved token is still valid by calling /auth/me. If the token is rejected, it removes it and clears the session.

3. Handling deep links manually

I decided to handle deep links manually instead of using React Navigation's linking prop. The main reason is that my app has separate navigators for login and authenticated users. This means a user might open a team link before the Details screen is available, especially when they are logged out or the app is still restoring their session. To handle this, I extract the team ID from the link and temporarily store it in Redux as a pending link. Once the user is logged in and the navigator is ready, the app automatically navigates to the correct Details screen. This approach works whether the app is opened through a link, already running, or the user needs to log in first. I also kept the link parser as a separate pure function so it could be tested independently.

4. Saving favourites as small snapshots

Instead of saving the entire team object, I only store the information needed to display a favourite: its ID, name, badge, country and league. This is enough to show favourite cards even when the device is offline. When a user opens a team's Details page, the app fetches the latest information using its ID. I also added a debounce when saving favourites and made sure the saved data is loaded before allowing any updates. This prevents the app's initial empty state from accidentally overwriting previously saved favourites. Since DummyJSON doesn't provide a way to store favourites, they are saved locally on each device.

## API notes and limitations

- **TheSportsDB free key (`123`)**: `search_all_teams.php` returns **at most 10 teams** per league, so a league can show fewer teams than it really has. League names must match exactly (e.g. `Australian Big Bash League`).
- **Squad lists** (`lookup_all_players.php`) return at most 10 entries, can include coaching staff (filtered out by `filterSquad`) and are `null` for some teams. In that case the squad section is hidden.
- **Optional fields**: badge, banner, stadium, location, year formed and description are often missing, especially for Sri Lankan teams. Empty strings become `null` and those parts of the UI are hidden. If there's no banner, the hero uses the fan art image, and if that's missing too, a plain block in the theme colour.
- **Rate limiting**: bursts of requests can return Cloudflare's plain-text `error code: 1015` instead of JSON. RTK Query reports this as a `PARSING_ERROR`, and `getErrorMessage` shows "Too many requests. Please wait a moment and retry." with a retry button. HTTP 429 is handled the same way. Caching and turning off automatic refetching keep the request count low.
- **Favourites are per device**: they are stored in AsyncStorage, not on a server, so they don't sync between devices and aren't tied to the logged-in account.
- **Registration is simulated**: DummyJSON doesn't save new users. Use the demo account to log in.

## Tests

Run with `npm test` (Jest, `jest-expo` preset). Each test file sits next to the code it tests.

| File | What it covers |
| --- | --- |
| `src/features/auth/validation.test.ts` | Login and register schemas: valid input passes; short username, invalid email, short password and mismatched `confirmPassword` fail with the exact message on the right field; trimming; required names |
| `src/features/favourites/favouritesSlice.test.ts` | Toggle adds then removes, `removeFavourite`, `hydrateFavourites` (keeps teams toggled before loading), `selectFavouriteList` newest first, `selectIsFavourite` |
| `src/features/share/deepLink.test.ts` | `parseTeamLink` accepts the `squadroom://` and Expo Go forms, trailing slash, query and hash; rejects wrong paths, wrong schemes and illegal characters; `buildTeamLinkFromBase` round-trips with `parseTeamLink` |
| `src/features/teams/normalizeTeam.test.ts` | Field mapping, empty strings become `null`, banner falls back to fan art then `null`, `normalizeTeams` returns `[]` for `null` and for the API's error string |
| `src/features/teams/filterSquad.test.ts` | Removes coach/manager roles, keeps players without a position, caps at 10 (after filtering) |
| `src/shared/utils/getErrorMessage.test.ts` | Invalid credentials message, network error, HTTP 429, plain-text 1015 rate limit, other non-JSON bodies, serialized errors, unknown values |

## Bonus: dark mode

- A **Dark mode** switch on the Profile screen (`src/features/theme/components/DarkModeRow.tsx`) dispatches `setMode` to `themeSlice`.
- `ThemeProvider` rebuilds the theme from `tokens.ts` (light or dark palette) whenever the mode changes. Every component reads colours through `useTheme()`. `RootNavigator` maps the same tokens onto React Navigation's theme, so headers and the tab bar switch too, and the status bar style follows.
- The choice is **saved across restarts**. A listener in `themeStorage.ts` writes it to AsyncStorage, and `loadTheme` reads it on launch. The splash screen waits until it has loaded, so the first screen never flashes in the wrong colours. With nothing saved, the app starts in the device's colour scheme.
