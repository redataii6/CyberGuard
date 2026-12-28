import { openVault, search, upsert } from '../services/vault';

let mockKey, mockPayload;
jest.mock('expo-secure-store', () => ({
  getItemAsync: async () => mockKey,
  setItemAsync: async (_, value) => { mockKey = value; },
}));
jest.mock('expo-sqlite', () => ({
  openDatabaseAsync: async () => ({
    execAsync: jest.fn(),
    getFirstAsync: async () => mockPayload == null ? null : { payload: mockPayload },
    runAsync: async (sql, value, previous) => {
      if (sql.startsWith('UPDATE') && previous !== mockPayload) return { changes: 0 };
      mockPayload = value;
      return { changes: 1 };
    },
  }),
}));

// Exercise the storage contract using Node AES-GCM in place of Expo native bindings.
jest.mock('expo-crypto', () => {
  const crypto = require('crypto');
  return {
    randomUUID: crypto.randomUUID,
    AESKeySize: { AES256: 256 },
    AESEncryptionKey: {
      generate: async bits => {
        const bytes = crypto.randomBytes(bits / 8);
        return { bytes, encoded: encoding => bytes.toString(encoding) };
      },
      import: async (value, encoding) => ({ bytes: Buffer.from(value, encoding) }),
    },
    AESSealedData: { fromCombined: value => Buffer.from(value, 'base64') },
    aesEncryptAsync: async (data, key) => {
      const iv = crypto.randomBytes(12);
      const cipher = crypto.createCipheriv('aes-256-gcm', key.bytes, iv);
      const result = Buffer.concat([iv, cipher.update(data), cipher.final(), cipher.getAuthTag()]);
      return { combined: encoding => result.toString(encoding) };
    },
    aesDecryptAsync: async (data, key) => {
      const cipher = crypto.createDecipheriv('aes-256-gcm', key.bytes, data.subarray(0, 12));
      cipher.setAuthTag(data.subarray(-16));
      return Buffer.concat([cipher.update(data.subarray(12, -16)), cipher.final()]);
    },
  };
});

beforeEach(() => { mockKey = mockPayload = null; });
const sample = { title: ' School ', username: 'Student', password: ' sample 🔑 ', notes: 'école' };
const active = () => true;

test('create, search, edit and delete persist across sessions', async () => {
  const vault = await openVault();
  const entries = upsert([], null, sample);
  await vault.save(entries, active);
  expect(Buffer.from(mockPayload, 'base64').toString()).not.toContain('sample');
  const reopened = await openVault();
  expect(reopened.entries).toEqual(entries);
  expect(search(entries, 'SCH')).toEqual(entries);
  expect(search(entries, 'student')).toEqual(entries);
  expect(search(entries, 'sample')).toEqual([]);
  await reopened.save(upsert(entries, entries[0].id, { ...sample, title: 'Edited' }), active);
  const edited = await openVault();
  expect(edited.entries).toEqual([{ ...entries[0], title: 'Edited' }]);
  await edited.save([], active);
  expect((await openVault()).entries).toEqual([]);
});

test('required fields reject blank titles and empty passwords', () => {
  expect(() => upsert([], null, { ...sample, title: ' ' })).toThrow();
  expect(() => upsert([], null, { ...sample, password: '' })).toThrow();
});

test('missing key or damaged payload never resets existing storage', async () => {
  await openVault();
  const key = mockKey;
  const original = mockPayload;
  mockKey = null;
  await expect(openVault()).rejects.toThrow();
  expect(mockPayload).toBe(original);
  expect(mockKey).toBeNull();
  mockKey = key;
  const damaged = Buffer.from(original, 'base64');
  damaged[13] ^= 1;
  mockPayload = damaged.toString('base64');
  await expect(openVault()).rejects.toThrow();
  expect(mockPayload).toBe(damaged.toString('base64'));
});

test('expired and stale writes cannot replace newer data', async () => {
  const first = await openVault();
  const second = await openVault();
  const initial = mockPayload;
  await first.save([], () => false);
  expect(mockPayload).toBe(initial);
  await first.save([], active);
  expect(mockPayload).not.toBe(initial);
  await expect(second.save([], active)).rejects.toThrow();
});
