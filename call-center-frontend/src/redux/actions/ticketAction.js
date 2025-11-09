// src/redux/actions/ticketsActions.js
import axios from 'axios';
import {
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
} from '../reducers/ticketReducer';

const API_URL = 'http://127.0.0.1:8000/api';

export const fetchTickets = () => async (dispatch) => {
  dispatch(fetchTicketsStart());
  try {
    const token = localStorage.getItem('token');
    const res = await axios.get(`${API_URL}/my-tickets`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    dispatch(fetchTicketsSuccess(res.data));
  } catch (error) {
    dispatch(fetchTicketsFailure(error.response?.data || error.message));
  }
};

export const fetchTicketsAll = () => async (dispatch) => {
  dispatch(fetchTicketsStart());
  try {
    const token = localStorage.getItem('token');
    const res = await axios.get(`${API_URL}/tickets`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    dispatch(fetchTicketsSuccess(res.data));
  } catch (error) {
    dispatch(fetchTicketsFailure(error.response?.data || error.message));
  }
};

export const createTicket = (ticketData) => async (dispatch) => {
  dispatch(createTicketStart());
  try {
    const token = localStorage.getItem('token');
    const res = await axios.post(`${API_URL}/tickets`, ticketData, {
      headers: { Authorization: `Bearer ${token}` },
    });
    dispatch(createTicketSuccess(res.data));
  } catch (error) {
    dispatch(createTicketFailure(error.response?.data || error.message));
  }
};

export const updateTicket = (id, ticket) => async (dispatch) => {
  

  try {
    
    const token = localStorage.getItem('token');
    const res = await axios.put(`${API_URL}/tickets/${id}`, ticket, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    dispatch(updateTicketSuccess(res.data));
  } catch (err) {
    console.error(" Erreur updateTicket:", err);
    dispatch(ticketError(err.response?.data?.message || 'Erreur de mise à jour'));
  }
};

export const deleteTicket = (id) => async (dispatch) => {
  dispatch(deleteTicketStart());
  try {
    const token = localStorage.getItem('token');
    await axios.delete(`${API_URL}/tickets/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    dispatch(deleteTicketSuccess(id));
  } catch (error) {
    dispatch(deleteTicketFailure(error.response?.data || error.message));
  }
};
