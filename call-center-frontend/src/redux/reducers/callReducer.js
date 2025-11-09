// src/redux/slices/callsSlice.js
import { createSlice } from '@reduxjs/toolkit';

const callsSlice = createSlice({
  name: 'call',
  initialState: {
    calls: [],
    loading: false,
    error: null,
  },
  reducers: {
    fetchCallsStart(state) {
      state.loading = true;
      state.error = null;
    },
    fetchCallsSuccess(state, action) {
      state.loading = false;
      state.calls = action.payload;
    },
    fetchCallsFailure(state, action) {
      state.loading = false;
      state.error = action.payload;
    },
    createCallStart(state) {
      state.loading = true;
      state.error = null;
    },
    createCallSuccess(state, action) {
      state.loading = false;
      state.calls.push(action.payload);
    },
    createCallFailure(state, action) {
      state.loading = false;
      state.error = action.payload;
    },
    updateCallStart(state) {
      state.loading = true;
      state.error = null;
    },
    updateCallSuccess(state, action) {
      state.loading = false;
      const index = state.calls.findIndex(call => call.id === action.payload.id);
      if (index !== -1) state.calls[index] = action.payload;
    },
    updateCallFailure(state, action) {
      state.loading = false;
      state.error = action.payload;
    },
    deleteCallStart(state) {
      state.loading = true;
      state.error = null;
    },
    deleteCallSuccess(state, action) {
      state.loading = false;
      state.calls = state.calls.filter(call => call.id !== action.payload);
    },
    deleteCallFailure(state, action) {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const {
  fetchCallsStart,
  fetchCallsSuccess,
  fetchCallsFailure,
  createCallStart,
  createCallSuccess,
  createCallFailure,
  updateCallStart,
  updateCallSuccess,
  updateCallFailure,
  deleteCallStart,
  deleteCallSuccess,
  deleteCallFailure,
} = callsSlice.actions;

export default callsSlice.reducer;
