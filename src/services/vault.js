import { AESEncryptionKey, AESKeySize, AESSealedData, aesDecryptAsync, aesEncryptAsync, randomUUID } from 'expo-crypto';
import * as SecureStore from 'expo-secure-store';
import { openDatabaseAsync } from 'expo-sqlite';

const KEY = 'cyberguard.vault.v1';
const options = { keychainAccessible: SecureStore.WHEN_UNLOCKED_THIS_DEVICE_ONLY };
let database;

async function encrypt(entries, key) {
  const bytes = new TextEncoder().encode(JSON.stringify(entries));
  try {
    const sealed = await aesEncryptAsync(bytes, key);
    return await sealed.combined('base64');
  } finally {
    bytes.fill(0);
  }
}

async function decrypt(payload, key) {
  const bytes = await aesDecryptAsync(AESSealedData.fromCombined(payload), key);
  try {
    const entries = JSON.parse(new TextDecoder().decode(bytes));
    if (!Array.isArray(entries) || !entries.every(item =>
      ['id', 'title', 'username', 'password', 'notes'].every(field => typeof item[field] === 'string')
    )) throw new Error('Unsupported vault');
    return entries;
  } finally {
    bytes.fill(0);
  }
}

// Only call after device authentication. Never replace a key for existing data.
export async function openVault() {
  if (!database) database = await openDatabaseAsync('cyberguard-v1.db');
  const db = database;
  await db.execAsync('CREATE TABLE IF NOT EXISTS vault (id INTEGER PRIMARY KEY, payload TEXT NOT NULL)');
  const row = await db.getFirstAsync('SELECT payload FROM vault WHERE id = 1');
  const stored = await SecureStore.getItemAsync(KEY, options);
  if (row && !stored) throw new Error('Key unavailable');
  const key = stored
    ? await AESEncryptionKey.import(stored, 'base64')
    : await AESEncryptionKey.generate(AESKeySize.AES256);
  if (!stored) await SecureStore.setItemAsync(KEY, await key.encoded('base64'), options);
  const entries = row ? await decrypt(row.payload, key) : [];
  let payload = row?.payload;
  if (!row) {
    payload = await encrypt([], key);
    await db.runAsync('INSERT INTO vault (id, payload) VALUES (1, ?)', payload);
  }

  // Compare the previous ciphertext so a stale session cannot overwrite newer data.
  async function save(next, active) {
    const encrypted = await encrypt(next, key);
    if (!active()) return;
    const result = await db.runAsync(
      'UPDATE vault SET payload = ? WHERE id = 1 AND payload = ?', encrypted, payload
    );
    if (result.changes !== 1) throw new Error('Vault changed');
    payload = encrypted;
  }
  return { entries, save };
}

export function upsert(entries, id, fields) {
  const title = fields.title.trim();
  if (!title || !fields.password) throw new Error('Enter a title and password.');
  const item = { ...fields, title, id: id ?? randomUUID() };
  if (!id) return [item, ...entries];
  if (!entries.some(entry => entry.id === id)) throw new Error('Entry missing.');
  return entries.map(entry => entry.id === id ? item : entry);
}

export function search(entries, query) {
  const term = query.trim().toLowerCase();
  return entries.filter(({ title, username }) =>
    [title, username].some(value => value.toLowerCase().includes(term))
  );
}
