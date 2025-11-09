import { createSlice } from '@reduxjs/toolkit';

const agentSlice = createSlice({
  name: 'agent',
  initialState: {
    agents: [],
    error: null,
  },
  reducers: {
    setAgents: (state, action) => {
      state.agents = action.payload;
    },
    updateAgentSuccess: (state, action) => {
      const updated = action.payload;
      const index = state.agents.findIndex((a) => a.id === updated.id);
      if (index !== -1) {
        state.agents[index] = updated;
      }
    },
    deleteAgentSuccess: (state, action) => {
      const id = action.payload;
      state.agents = state.agents.filter((a) => a.id !== id);
    },
    agentError: (state, action) => {
      state.error = action.payload;
    },
  },
});

export const {
  setAgents,
  updateAgentSuccess,
  deleteAgentSuccess,
  agentError,
} = agentSlice.actions;

export default agentSlice.reducer;
