import { createSlice } from '@reduxjs/toolkit';

const uiSlice = createSlice({
  name: 'ui',
  initialState: {
    theme: 'system',
  },
  reducers: {},
});

export default uiSlice.reducer;
