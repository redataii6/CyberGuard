import { createSlice } from '@reduxjs/toolkit';

const vaultSlice = createSlice({
  name: 'vault',
  initialState: {
    entries: [],
  },
  reducers: {},
});

export default vaultSlice.reducer;
