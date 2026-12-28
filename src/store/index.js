import { configureStore } from '@reduxjs/toolkit';

import awarenessReducer from './awarenessSlice';
import authReducer from './authSlice';
import scannerReducer from './scannerSlice';
import uiReducer from './uiSlice';
import vaultReducer from './vaultSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    vault: vaultReducer,
    scanner: scannerReducer,
    awareness: awarenessReducer,
    ui: uiReducer,
  },
});

export default store;
