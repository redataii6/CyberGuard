# CyberGuard setup

The shared foundation uses Expo SDK 58 with JavaScript, React Navigation and Redux Toolkit. It provides placeholder routes for the five-person team.

## Requirements

- Git and Node.js 24 LTS with npm
- A phone with Expo Go supporting SDK 58, or Android Studio with a configured emulator
- macOS and Xcode for the local iOS simulator

## Install from the repository root

Teammates with package-lock.json should run `npm ci`. This replaces node_modules with the locked dependency tree. If the manifest and lockfile disagree, check that both came from the same revision.

For initial setup without a lockfile, or after intentionally editing dependencies, run `npm install`. Use `npx expo install package-name` for native dependencies. Review and share package.json and package-lock.json together. No environment values are required for the placeholders. Keep local values in ignored files and never put secrets in the client.

## Start

- `npm start` starts Metro. Connect the phone and computer to the same network and scan the QR code in Expo Go.
- `npx expo start --tunnel` is an alternative when LAN access fails and requires tunnel support.
- `npm run android` opens Android. Start the emulator first.
- `npm run ios` opens the simulator on macOS.
- The web script lacks web dependencies. Target mobile for this foundation.

## Validate

Run these commands separately from the root:

```sh
npx expo install --check
npx expo-doctor
npm test -- --runInBand
npx expo export --platform android --output-dir dist
```

Use `npm run test:watch` for interactive Jest runs. The jest-expo tests cover the initial Redux state and route declarations with mocked navigation. Android export checks bundling. It does not install an APK or exercise a device.

## Manual navigation checks

In development, verify Dashboard opens, visit Vault, Tools, Scanner and Learn, exercise nested screens and back navigation, then open Settings from Dashboard. Open Login from Dashboard and exercise Register and both continuation buttons. These shortcuts leave Redux unchanged.

In production only Auth is registered while signed out. With auth.isAuthenticated set to true, Main and Settings replace Auth. There is currently no way to sign in through the UI. Authentication and session handling remain Yahya's responsibility. The [Vault](VAULT.md) has a separate device unlock prompt even during development. Other feature screens are placeholders. Do not enter real credentials.

## Layout and Git workflow

Entry points are index.js and App.js. Under src, navigation owns route registration, screens contains feature folders, components holds reusable UI, store contains Redux slices and __tests__ contains tests. The services, hooks, data, theme and utils directories are reserved for future work.

Use feature/project-foundation for the shared shell. After integration, branch from develop as feature/<topic>, keep changes scoped to the module and submit them for review into develop. Reserve main for releases. Keep generated dependencies, builds, local configuration and credentials out of Git.
