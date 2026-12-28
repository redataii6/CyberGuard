import { createSlice } from '@reduxjs/toolkit';

const awarenessSlice = createSlice({
  name: 'awareness',
  initialState: {
    completedLessons: [],
    quizResults: [],
  },
  reducers: {},
});

export default awarenessSlice.reducer;
