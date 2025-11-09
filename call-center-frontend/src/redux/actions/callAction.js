// src/redux/actions/callsActions.js
import axios from 'axios';
import {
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
} from '../reducers/callReducer';

const API_URL = 'http://127.0.0.1:8000/api';

export const fetchCalls = () => async (dispatch) => {
  dispatch(fetchCallsStart());
  try {
    const token = localStorage.getItem('token');
    const res = await axios.get(`${API_URL}/calls/mycalls/me`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    dispatch(fetchCallsSuccess(res.data));
  } catch (error) {
    dispatch(fetchCallsFailure(error.response?.data || error.message));
  }
};
export const fetchCallsAll = () => async (dispatch) => {
  dispatch(fetchCallsStart());
  try {
    const token = localStorage.getItem('token');
    const res = await axios.get(`${API_URL}/calls`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    dispatch(fetchCallsSuccess(res.data));
  } catch (error) {
    dispatch(fetchCallsFailure(error.response?.data || error.message));
  }
};

export const createCall = (callData) => async (dispatch) => {
  dispatch(createCallStart());
  try {
    const token = localStorage.getItem('token');
    const res = await axios.post(`${API_URL}/calls`, callData, {
      headers: { Authorization: `Bearer ${token}` },
    });
    dispatch(createCallSuccess(res.data));
    
  } catch (error) {
    dispatch(createCallFailure(error.response?.data || error.message));
  }
};

export const updateCall = (id, callData) => async (dispatch) => {
  dispatch(updateCallStart());
  try {
    const token = localStorage.getItem('token');
    const res = await axios.put(`${API_URL}/calls/${id}`, callData, {
      headers: { Authorization: `Bearer ${token}` },
    });
    dispatch(updateCallSuccess(res.data));
  } catch (error) {
    dispatch(updateCallFailure(error.response?.data || error.message));
  }
};

export const deleteCall = (id) => async (dispatch) => {
  dispatch(deleteCallStart());
  try {
    const token = localStorage.getItem('token');
    await axios.delete(`${API_URL}/calls/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    dispatch(deleteCallSuccess(id));
  } catch (error) {
    dispatch(deleteCallFailure(error.response?.data || error.message));
  }
};
