# Local password vault

Use sample credentials only. Run `npm ci` after switching branches, then `npm start`. Open the Vault tab on an Android or iOS device with a screen lock set. iOS Face ID testing requires a development build, as described in [Expo LocalAuthentication](https://docs.expo.dev/versions/latest/sdk/local-authentication/).

## Device acceptance checklist

1. Cancel Unlock vault. Check that no entries appear. Retry and approve the system prompt.
2. Add a sample login with a title, username, password containing spaces and Unicode, and notes. Verify required fields and password masking. Search by title and username.
3. Reveal and hide the password, edit the title, save and verify the updated details.
4. Press Lock. Unlock again, then close and restart the app. Verify the vault starts locked and the saved changes survive.
5. While editing, change tabs and return. Repeat by backgrounding the app. Confirm both discard unsaved text and require another unlock.
6. Leave a revealed password untouched for 60 seconds. Check that the screen locks. Repeat with interaction halfway through and verify that the timer resets.
7. Cancel deletion, then confirm deletion. Reopen and check the login is gone. Check screen capture restrictions on the target OS using dummy data.

## Storage and session boundaries

- One local vault per app installation, shared by anyone who can unlock the device. No separate master password, synchronization, recovery, or account partitioning. Coordinate account scoping and logout with the auth owner before enabling multiple users.
- The app checks [device authentication](https://docs.expo.dev/versions/latest/sdk/local-authentication/) before opening storage. This is an application-level check. Key access itself does not require a second biometric prompt. A compromised runtime can bypass the UI or inspect memory.
- [Expo Crypto](https://docs.expo.dev/versions/latest/sdk/crypto/) generates a 256-bit AES key. [SecureStore](https://docs.expo.dev/versions/latest/sdk/securestore/) stores its base64 representation. SQLite holds one AES-GCM encrypted JSON array including titles, usernames, passwords and notes. Each save uses a new native-generated nonce. The combined payload includes the nonce and authentication tag.
- Saving replaces the previous ciphertext only if it still matches. This design targets small vaults. The entire collection is decrypted in memory. Loss of the key or database can make all entries unrecoverable. An unreadable existing record is never silently reset.
- Navigation receives only entry IDs. Redux holds no credentials. Locking discards the active session and unmounts the screens. JavaScript cannot guarantee immediate memory erasure. A database write already submitted may finish after locking.
- The unlocked stack requests screen capture protection. Platform limitations, keyboards, debugging tools and app switcher previews remain reasons to avoid real data.

## Automated checks

Run `npm test`. Jest substitutes in-memory storage and Node AES-GCM for the native bridges. These tests cover persistence logic, stale writes, damaged records, missing keys and session transitions. Complete the device checklist separately to verify native prompts, encryption, storage and lifecycle events.
