# MeowLens — Movie Discovery and Favorites App

## Overview

MeowLens is an Expo/React Native application for discovering movies, viewing movie details, and maintaining a personal favorites list. It uses file-based navigation through Expo Router, Redux Toolkit for shared application state, AsyncStorage for persistence, TMDB for movie data, and a demo authentication service.

## Features and user flows

- **Authentication:** sign-in and sign-up routes with Yup-based form schemas; the current auth slice calls a demo API and persists the resulting session state locally. This is suitable for development, not production identity management.
- **Movie discovery:** home screen requests movie data from TMDB; movie cards provide poster, title, overview, and rating information. Search and refresh behavior are available in the home flow.
- **Details:** a dedicated details route displays information for the selected movie and allows a user to toggle its favorite state.
- **Favorites:** a separate favorites tab uses a Redux slice and AsyncStorage-backed persistence.
- **Theme:** the theme slice stores the selected appearance preference and exposes it across the app.
- **Navigation:** Expo Router groups authentication screens separately from the main tab layout.

## Technology

- Expo and React Native with TypeScript
- Expo Router and React Navigation bottom tabs
- Redux Toolkit and React Redux
- AsyncStorage for persisted client-side state
- Yup validation schemas
- TMDB API for movie discovery
- Jest with the `jest-expo` preset and Expo linting

## Requirements

- Node.js and npm
- Expo-supported Android/iOS tooling for native simulators or devices; Expo Go can be used for compatible development workflows
- Network access to the configured TMDB and demo-auth services

## Install and start

```bash
npm install
npm start
```

Use the Expo CLI prompts to open a platform, or run one of the project scripts:

```bash
npm run start:android
npm run start:ios
npm run start:web
```

For a web browser, use the web script. For native development, install the required Android/iOS toolchains following the Expo documentation.

## TMDB configuration

The API configuration is in `config/api.ts`. It reads `EXPO_PUBLIC_TMDB_API_KEY` and currently falls back to a placeholder when the variable is missing. For local development, create an untracked root `.env` file containing:

```dotenv
EXPO_PUBLIC_TMDB_API_KEY=your_tmdb_api_key
```

Restart Expo after changing environment values. Variables prefixed with `EXPO_PUBLIC_` are embedded in the client bundle and are visible to users; use only the TMDB client key intended for public app use, and never put private server credentials in this variable. Do not replace the placeholder by committing a real key.

## Authentication and data notes

The current authentication integration uses a public demo API rather than a project-owned identity backend. Do not use real user credentials, personal information, or this demo flow for production accounts. Favorites and theme preferences are stored on the device; they are not a cloud-synchronized user profile. Movie discovery requires internet access and a valid TMDB key.

## Project structure

- `app/(auth)/` — sign-in and sign-up routes
- `app/(tabs)/` — home, details, favorites, and tab navigation
- `app/_layout.tsx` and `app/index.tsx` — root layout and initial route
- `components/` — reusable movie, video, and navigation UI
- `config/api.ts` — TMDB API configuration
- `store/` — Redux store, typed hooks, and auth/favorites/theme slices
- `utils/validation.ts` — login and registration validation schemas
- `contexts/` — legacy like context retained in the codebase
- `assets/` — application icons, images, and fonts

## Quality checks

```bash
npm run lint
npm test -- --watchAll=false
```

The `npm test` script is configured for Jest watch mode; the additional flag runs it once. Review test output for the current project setup before release.

## Troubleshooting

- **Movies do not load:** confirm the public TMDB key is configured, restart Expo, and check network/API responses.
- **Authentication fails:** the demo service must be reachable; this app does not provide a production account backend.
- **Favorites or theme reset:** verify AsyncStorage availability on the target platform and check the relevant Redux persistence/loading path.
- **Native dependency errors:** run `npx expo-doctor` and follow the platform-specific Expo setup guidance.
