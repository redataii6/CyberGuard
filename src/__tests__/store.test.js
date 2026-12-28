import { store } from '../store';

describe('Redux store', () => {
  it('initializes all foundation slices with empty, non-persisted state', () => {
    expect(store.getState()).toEqual({
      auth: { isAuthenticated: false, user: null },
      vault: { entries: [] },
      scanner: { history: [] },
      awareness: { completedLessons: [], quizResults: [] },
      ui: { theme: 'system' },
    });
  });
});
