// src/redux/store.js
import { configureStore } from '@reduxjs/toolkit';
import authReducer from './reducers/authReducers';
import callsReducer from './reducers/callReducer';
import ticketReducer from './reducers/ticketReducer'
import agentReducer from './reducers/agentReducer'
import notificationReducer from './reducers/notificationReducer';
export const store = configureStore({
  reducer: {
    auth: authReducer,
    call: callsReducer,
    ticket:ticketReducer,
    agent: agentReducer,
    notifications: notificationReducer,
  },
});
