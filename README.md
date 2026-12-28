# CyberGuard

CyberGuard is a five-student mobile security education project built with Expo SDK 58, React Native, React Navigation and Redux Toolkit. This branch provides the shared JavaScript application shell and 13 placeholder screens.

## Quick start

Install Git, Node.js 24 LTS with npm, and an Expo Go client compatible with SDK 58. From the project root with the shared lockfile present, run:

```sh
npm ci
npm start
```

Scan the Metro QR code in Expo Go. Use `npm run android` for an Android emulator or `npm run ios` for the iOS simulator on macOS. Run `npm test` once or `npm run test:watch` while editing.

## Project map

- `index.js` registers the app. `App.js` provides Redux and safe-area context.
- `src/navigation/` contains the root stack, five tabs and nested stacks.
- `src/screens/` groups screens by feature. `src/components/` contains shared UI.
- `src/store/` contains the store and five slices. `src/__tests__/` contains Jest tests.
- `src/services/`, `hooks/`, `utils/`, `data/` and `theme/` under `src/` are reserved for shared work.
- `docs/SETUP.md` covers installation, validation and team workflow.

## Access and limitations

Development starts on Dashboard. Open Login from Dashboard to exercise Login and Register. Both offer a development-only shortcut back to Main. In production, signed-out users can only access Auth. The auth slice starts signed out and has no sign-in action yet. Yahya will implement authentication.

No accounts, persistent sessions, backend, credential storage, security tools or lessons are implemented. Use dummy data only. Web support is incomplete.

## Branches

Use `feature/<topic>` branches from `develop`, review changes into `develop`, and reserve `main` for releases. The initial shared shell lives on `feature/project-foundation`. See the [setup guide](docs/SETUP.md) before starting a module.
