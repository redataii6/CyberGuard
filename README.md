# CyberGuard

CyberGuard is a five-student mobile security education project built with Expo SDK 58, React Native, React Navigation and Redux Toolkit. This branch adds an encrypted local password vault to the shared application shell.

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
- `src/services/` contains vault storage and session management. The hooks, utils, data and theme directories are reserved for shared work.
- `docs/SETUP.md` covers installation, validation and team workflow.

## Access and limitations

Development starts on Dashboard. Open Login from Dashboard to exercise Login and Register. Both offer a development-only shortcut back to Main. In production, signed-out users can only access Auth. The auth slice starts signed out and has no sign-in action yet. Yahya will implement authentication.

Open Vault and use the device lock to manage sample logins. Read the [vault design and device checklist](docs/VAULT.md) before testing. No accounts, persistent sign-in, backend, other security tools or lessons are implemented. Use dummy data only. Web support is incomplete.

## Branches

Use `feature/<topic>` branches from `develop`, review changes into `develop`, and reserve `main` for releases. The initial shared shell lives on `feature/project-foundation`. See the [setup guide](docs/SETUP.md) before starting a module.
