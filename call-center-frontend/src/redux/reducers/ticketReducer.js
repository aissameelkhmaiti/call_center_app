// src/redux/slices/ticketsSlice.js
import { createSlice } from '@reduxjs/toolkit';

const ticketsSlice = createSlice({
  name: 'ticket',
  initialState: {
    tickets: [],
    loading: false,
    error: null,
  },
  reducers: {
    fetchTicketsStart(state) {
      state.loading = true;
      state.error = null;
    },
    fetchTicketsSuccess(state, action) {
      state.loading = false;
      state.tickets = action.payload;
    },
    fetchTicketsFailure(state, action) {
      state.loading = false;
      state.error = action.payload;
    },
    createTicketStart(state) {
      state.loading = true;
      state.error = null;
    },
    createTicketSuccess(state, action) {
      state.loading = false;
      state.tickets.push(action.payload);
    },
    createTicketFailure(state, action) {
      state.loading = false;
      state.error = action.payload;
    },
    updateTicketStart(state) {
      state.loading = true;
      state.error = null;
    },
    updateTicketSuccess(state, action) {
      state.loading = false;
      const index = state.tickets.findIndex(ticket => ticket.id === action.payload.id);
      if (index !== -1) state.tickets[index] = action.payload;
    },
    updateTicketFailure(state, action) {
      state.loading = false;
      state.error = action.payload;
    },
    deleteTicketStart(state) {
      state.loading = true;
      state.error = null;
    },
    deleteTicketSuccess(state, action) {
      state.loading = false;
      state.tickets = state.tickets.filter(ticket => ticket.id !== action.payload);
    },
    deleteTicketFailure(state, action) {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const {
  fetchTicketsStart,
  fetchTicketsSuccess,
  fetchTicketsFailure,
  createTicketStart,
  createTicketSuccess,
  createTicketFailure,
  updateTicketStart,
  updateTicketSuccess,
  updateTicketFailure,
  deleteTicketStart,
  deleteTicketSuccess,
  deleteTicketFailure,
} = ticketsSlice.actions;

export default ticketsSlice.reducer;
