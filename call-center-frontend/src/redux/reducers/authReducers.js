import { createSlice } from '@reduxjs/toolkit';

const token = localStorage.getItem('token');

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    token: token || null,
    user: null,
    isLoggedIn: localStorage.getItem('token') ? true : false,
    error: null,
  },
  reducers: {
    loginSuccess: (state, action) => {
      state.token = action.payload;
      state.error = null;
      state.isLoggedIn = true;
    },
     loginFailure: (state, action) => {
      state.error = action.payload;
    },
    registerSuccess: (state, action) => {
      state.error = null;
    },
    registerFailure: (state, action) => {
      state.error = action.payload;
    },
    setUser: (state, action) => {
      state.user = action.payload;
    },
    logout: (state) => {
  state.token = null;
  state.user = null;
  state.isLoggedIn = false;     // <-- Important pour dire que l'utilisateur est déconnecté
  state.error = null;
  localStorage.removeItem('token');
},
  },
});

export const {
  loginSuccess,
  registerSuccess,
  registerFailure,
  setUser,
  logout,
  loginFailure,
} = authSlice.actions;

export default authSlice.reducer;