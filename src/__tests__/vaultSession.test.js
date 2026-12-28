import { createVaultSession, IDLE_MS } from '../services/vaultSession';

let session, state, authenticate, open, save;
beforeEach(() => {
  jest.useFakeTimers();
  authenticate = jest.fn().mockResolvedValue(true);
  save = jest.fn();
  open = jest.fn().mockResolvedValue({ entries: [], save });
  session = createVaultSession({ authenticate, open, foreground: () => true, publish: next => { state = next; } });
});
afterEach(() => {
  session.lock();
  jest.useRealTimers();
});

test('cancellation never opens storage', async () => {
  authenticate.mockResolvedValue(false);
  await session.unlock();
  expect(open).not.toHaveBeenCalled();
  expect(state.locked).toBe(true);
});

test('touch extends the idle deadline and expiry removes the session', async () => {
  await session.unlock();
  jest.advanceTimersByTime(IDLE_MS - 1);
  state.touch();
  jest.advanceTimersByTime(IDLE_MS - 1);
  expect(state.entries).toEqual([]);
  jest.advanceTimersByTime(1);
  expect(state).toEqual({ locked: true });
});

test('tab departure invalidates a pending prompt', async () => {
  const attempt = session.unlock();
  session.lock();
  await attempt;
  expect(open).not.toHaveBeenCalled();
  expect(state.locked).toBe(true);
});

test('background during decryption cannot reopen the vault', async () => {
  open.mockImplementation(() => { session.obscure(); return { entries: [], save }; });
  await session.unlock();
  expect(state).toEqual({ locked: true });
});

test('background clears data and prevents stale saves after reopening', async () => {
  await session.unlock();
  const previous = state;
  session.obscure();
  expect(state).toEqual({ locked: true });
  await session.unlock();
  expect(await previous.save([])).toBe(false);
  expect(save).not.toHaveBeenCalled();
});

test('late write completion cannot repopulate locked state', async () => {
  await session.unlock();
  const writing = state.save([{}]);
  session.lock();
  expect(await writing).toBe(false);
  expect(state).toEqual({ locked: true });
});

test('failed writes keep the last saved state and hide native errors', async () => {
  await session.unlock();
  save.mockRejectedValueOnce(new Error('private detail'));
  expect(await state.save([{}])).toBe(false);
  expect(state.entries).toEqual([]);
  expect(state.error).not.toContain('private detail');
  expect(await state.save([{}])).toBe(true);
  expect(state.entries).toHaveLength(1);
});
