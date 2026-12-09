# Squad Room — project context

IN3210 React Native assignment (University of Moratuwa). Index **234184D** → domain **Sports**, twist **Share & deep link**.

A sports team explorer, cricket-first (Sri Lanka / South Asia angle), also football and basketball.

## Core features

- **Auth:** DummyJSON login + registration, form validation, token in secure storage.
- **Navigation:** React Navigation — auth stack; bottom tabs Home / Favourites / Profile; Home → Details stack; typed route params.
- **Home:** team cards with loading, error and empty states.
- **Details:** receives **only a team ID** and loads its own data.
- **Favourites:** persisted across launches.
- **Theme:** design tokens; dark mode toggle (bonus).
- **Icons:** Feather only.
- **Twist:** share a team as `squadroom://team/<id>`; opening that link launches the app on that team's Details screen.

## Stack

- Expo + TypeScript
- React Navigation (`native-stack` + `bottom-tabs`)
- Redux Toolkit + RTK Query
- react-hook-form + Zod
- `expo-secure-store` — **auth token only**, never AsyncStorage
- `@react-native-async-storage/async-storage` — favourites and theme preference
- `@expo/vector-icons` **Feather only**
- jest-expo, ESLint

> AGENTS.md recommends Expo Router. **This project uses React Navigation instead** — ignore the Expo Router guidance there. Its other advice (`npx expo install`, versioned Expo docs, lint + typecheck before done) still applies.

## APIs

- **Auth:** DummyJSON (`https://dummyjson.com`).
- **Teams:** TheSportsDB, free key `123` — base `https://www.thesportsdb.com/api/v1/json/123/`.

### TheSportsDB free-key notes (tested 2026-12-09)

- `search_all_teams.php?l=<league>` returns **at most 10 teams**; league name must be exact (e.g. `Australian Big Bash League`, not `Big Bash League`).
- `search_all_teams.php?s=Cricket&c=Sri%20Lanka` works for country filtering.
- `search_all_leagues.php?s=Cricket` returns only **5** leagues.
- `lookup_all_players.php?id=` returns **at most 10** entries, may include staff (coaches), and is `null` for some teams (e.g. Lanka Premier League).
- Rate limited: bursts return Cloudflare `error code: 1015` (plain text, not JSON) — handle as an error state.
- Image/field coverage varies by league: always treat badge, banner, stadium, description etc. as optional.

## Decisions

- **Home league chips:** Sri Lanka (country search `s=Cricket&c=Sri%20Lanka`), Indian Premier League, Lanka Premier League, Pakistan Super League, Australian Big Bash League, English Premier League.
- **Banner falls back to badge** when `strBanner` is missing.
- **Squad section is hidden** when the players list is empty or `null`.
- **Non-JSON responses:** the API can return a plain-text rate-limit error (`error code: 1015`), so the API layer must read the body as text, try to parse JSON, and turn failures into a typed error.
- **Theme:** all tokens in `src/features/theme/tokens.ts`; components read them via `useTheme()`. `ThemeProvider` takes a `mode` prop so the dark toggle can be wired in later.

## Rules

- Feature-based folders: `src/features/{auth,teams,favourites,theme,share}`, plus `src/navigation`, `src/store`, `src/shared`.
- Keep API calls, state and UI separate.
- Theme tokens only — no hardcoded colours or spacing.
- Touch targets at least 48dp.
- No `any`; code must pass ESLint (and `npx tsc --noEmit`).
- Small, readable files with short comments — the author must be able to explain every line in a viva.
- **Never run `git commit`, `git push`, or any git command that changes history.** The author handles git. At the end of each step, say it is finished and list what changed.
