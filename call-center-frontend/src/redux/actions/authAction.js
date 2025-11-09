// src/redux/actions/authActions.js
import axios from 'axios';


import {
  loginSuccess,
  loginFailure,
  registerSuccess,
  registerFailure,
  setUser,
  logout

} from '../reducers/authReducers';

const API_URL = 'http://127.0.0.1:8000/api';

// LOGIN
export const login = (credentials, navigate) => async (dispatch) => {
  try {
    const res = await axios.post(`${API_URL}/login`, credentials);
    const token = res.data.token;

    localStorage.setItem('token', token);
    dispatch(loginSuccess(token));

    // Récupérer les infos utilisateur (ex: dans res.data.user)
    const user = res.data.user; 

    if (user.role === 'agent') {
      navigate('/');
    } else if (user.role === 'superviseur') {
      navigate('/supperviseur/dashboard');
      window.reload
    } else {
      // fallback, si rôle inconnu
      navigate('/');
    }

    return "success";

  } catch (error) {
    dispatch(loginFailure(error.message));
  }
};

// REGISTER
export const register = (formData, navigate) => {
  return async (dispatch) => {
    try {
      const res = await axios.post(`${API_URL}/register`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      dispatch(registerSuccess(res.data));
      navigate('/login');
    } catch (err) {
      dispatch(registerFailure(err.response?.data?.message || 'Erreur lors de l’inscription'));
      throw err;
    }
  };
};


export const getUser = () => async (dispatch) => {
  try {
    const token = localStorage.getItem('token');
    const res = await axios.get(`${API_URL}/me`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    dispatch(setUser(res.data));
  } catch (err) {
    console.error(err);
  }
};


export const logoutUser = (navigate) => (dispatch) => {
  localStorage.removeItem('token');
  dispatch(logout());
  navigate('/login');
};