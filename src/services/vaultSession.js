export const IDLE_MS = 60_000;

// Keep the key-bearing save closure private and invalidate callbacks on every lock.
export function createVaultSession({ authenticate, open, publish, foreground }) {
  let generation = 0;
  let timer;
  let deadline;
  let current;
  let pending = false;
  let opening = false;
  let writing = false;

  function lock() {
    generation++;
    clearTimeout(timer);
    current = null;
    writing = false;
    publish({ locked: true });
  }

  function active(token) {
    if (generation !== token || !current) return false;
    if (Date.now() >= deadline || !foreground()) {
      lock();
      return false;
    }
    return true;
  }

  function arm() {
    clearTimeout(timer);
    deadline = Date.now() + IDLE_MS;
    timer = setTimeout(lock, IDLE_MS);
  }

  async function unlock() {
    if (pending || current || !foreground()) return;
    pending = true;
    const token = ++generation;
    publish({ locked: true, busy: true });
    try {
      if (!await authenticate()) {
        if (token === generation) publish({ locked: true, error: 'Unlock cancelled or unavailable. Check your device lock.' });
        return;
      }
      if (token !== generation) return;
      if (!foreground()) return lock();
      opening = true;
      const vault = await open();
      if (token !== generation) return;
      if (!foreground()) return lock();
      current = vault;
      arm();
      publish(view());
    } catch {
      if (token === generation) publish({ locked: true, error: 'Could not unlock. Check device security and local storage. Existing data was not reset.' });
    } finally {
      opening = false;
      pending = false;
    }
  }

  function view(error) {
    const token = generation;
    const snapshot = current.entries;
    return {
      entries: snapshot, busy: writing, error,
      touch() {
        if (active(token)) arm();
      },
      async save(entries) {
        if (!active(token) || writing || current.entries !== snapshot) return false;
        writing = true;
        publish(view());
        let failed = false;
        try {
          await current.save(entries, () => active(token));
        } catch {
          failed = true;
        }
        if (!active(token)) return false;
        writing = false;
        if (!failed) current.entries = entries;
        publish(view(failed ? 'Save failed. Check storage or lock and reopen.' : undefined));
        return !failed;
      },
    };
  }

  return {
    unlock, lock,
    // System credential prompts can temporarily take focus while still locked.
    obscure() { if (current || opening) lock(); },
  };
}
