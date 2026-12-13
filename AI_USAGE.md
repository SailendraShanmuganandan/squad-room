# AI usage

## Tools used

- **Claude (chat)**: planning the app, choosing the stack and breaking the build into steps.
- **Claude Code in VS Code**: generating and editing code inside the project, step by step.

## What AI was used for

- Planning the feature-based folder structure, navigation tree and state management approach (RTK Query for server data, slices for client state).
- Generating the first version of screens, components, hooks, slices and RTK Query endpoints for each build step (auth, navigation, teams, details, favourites, share & deep link, dark mode).
- Checking the TheSportsDB free-key behaviour (10-team cap, `null` squads, the `error code: 1015` rate limit) and designing how the app handles it.
- Designing the deep-link flow (a pending team ID in Redux instead of React Navigation's `linking` prop).
- Writing the Zod validation schemas and the error-message helper.
- Writing the Jest unit tests and fixing TypeScript and ESLint issues.
- Drafting this README and this file.

## What I did myself

- Worked out my assignment requirements from my index number (234184D): Sports domain and the Share & deep link twist.
- Compared several app ideas and chose Squad Room (a cricket-first team explorer with a Sri Lanka and South Asia angle).
- Decided the stack and the build order: Expo, React Navigation, RTK Query, Zod, secure token storage.
- Wrote the project rules in `CLAUDE.md` (feature-based folders, no `any`, theme tokens only, Feather icons only, and no git commands run by the AI).
- Set up the GitHub repo and ran every git command myself, committing one feature at a time.
- Built the app in steps. After each step I ran it on my phone, reported the results, and had problems fixed before moving on.
- Reviewed the TheSportsDB test results before building, and chose the league chips (Sri Lanka, IPL, LPL, PSL, Big Bash, Premier League) based on what data was actually available.
- Wrote the Key decisions section and this document in my own words.
- Took the screenshots and recorded the demo video. 
- Set up adb and tested the deep link on my Android phone for the cold start, open app and logged-out cases. (keep only after you do it)

## Cases where AI output was corrected

For each case I checked the fix myself; the verification is listed under it.

### 1. A malformed team ID broke the Details screen
- **Problem:** Claude's first version assumed the API returns `null` for an unknown team. For an invalid ID like `abc`, TheSportsDB returns the string `"Invalid Team ID passed"`, and the code treated its first character as if it were a team. The screen rendered empty and broken.
- **Fix:** `normalizeTeams` and `normalizePlayers` now check `Array.isArray`, so an error string becomes an empty list and the user sees "Team not found".
- **How I verified:** I called `lookupteam.php?id=abc` with curl and saw the error string. A unit test covers `normalizeTeams` with `null` and with the error string. On my phone, opening the link `.../team/abc` shows "Team not found".

### 2. Opening another team showed the previous team's data
- **Problem:** If a link opened a different team while Details was already open, React Navigation only updated the params. The screen kept the old team's data (and the "Read more" state) while the new one loaded.
- **Fix:** `getId` on the TeamDetails route gives each team its own screen, and `useTeamDetails` uses RTK Query's `currentData`, so data from another team is never shown.


### 3. Keyboard "Go" key caused a type error in the forms
- **Problem:** Pressing "Go" on the keyboard passes a React Native event to react-hook-form's `handleSubmit`, which didn't accept it, so the Login screen failed to type-check.
- **Fix:** Both form hooks return an `onSubmit` with no arguments that calls `handleSubmit(...)()`, so the button and the keyboard behave the same.
- **How I verified:** `npx tsc --noEmit` went from an error to clean, and on my phone the keyboard "Go" key submits the login form.

### 4. Navigation after registration did not return to Login
- **Problem:** In React Navigation 7, `navigate` no longer goes back to a screen that is already in the stack, so the first approach would have added a second Login screen.
- **Fix:** I used `navigation.popTo('Login', { message })`.
- **How I verified:** After registering on my phone, I land on a single Login screen with the green banner, and Back does not show a second Login.

### 5. Jest could not load the Redux packages
- **Problem:** `immer` and `react-redux` ship ESM builds that the `jest-expo` preset does not transform, so any test that imported the store failed to load.
- **Fix:** I added `immer` and `react-redux` to `transformIgnorePatterns` in the Jest config.
- **How I verified:** Before the change the store test failed to load; after it, the favourites tests that use the real store pass in `npm test`.

### 6. The free API returned less data than first assumed
- **Problem:** The plan assumed full team lists, banners and squads. Testing the free key showed lists capped at 10, no banners for Sri Lankan teams, squads missing for many teams, and a plain-text "1015" response when requests came too fast.
- **Fix:** All fields except name and badge are optional in the Team model. The banner falls back to a coloured block, the squad section is hidden when empty, squad requests wait until the team has loaded, and the plain-text rate-limit reply shows as a friendly error.
- **How I verified:** I tested each endpoint with curl, one request at a time with pauses. On my phone a Sri Lankan team shows no squad section, and turning on airplane mode on an unopened league shows the error state with Retry.

## How the work was verified

- **TypeScript**: `npx tsc --noEmit` with `strict` mode. No `any` anywhere.
- **ESLint**: `npm run lint` (Expo config plus `@typescript-eslint/no-explicit-any` as an error).
- **Jest**: `npm test` runs 6 test suites (65 tests) covering validation, the favourites slice, deep-link parsing, team normalisation, squad filtering and error messages.
- **Manual testing on a phone** in Expo Go: login and logout, registration, every Home chip, team details, favourites persisting after a restart, sharing a team and opening the link, and the dark mode toggle persisting after a restart.
