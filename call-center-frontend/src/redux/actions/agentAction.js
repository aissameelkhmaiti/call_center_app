import axios from 'axios';
import {
  setAgents,
  updateAgentSuccess,
  deleteAgentSuccess,
  agentError
} from '../reducers/agentReducer';

const API_URL = 'http://127.0.0.1:8000/api';

// ✅ Récupérer tous les agents
export const fetchAgents = () => async (dispatch) => {
  try {
    const token = localStorage.getItem('token');
    const res = await axios.get(`${API_URL}/agents?role=agent`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    dispatch(setAgents(res.data));
  } catch (err) {
    dispatch(agentError(err.response?.data?.message || 'Erreur de chargement'));
  }
};

// ✅ Mettre à jour un agent
export const updateAgent = (id,agent) => async (dispatch) => {
  try {
    const token = localStorage.getItem('token');
    const res = await axios.put(`${API_URL}/users/${id}`, agent, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    console.log(res.data)
    dispatch(updateAgentSuccess(res.data));
  } catch (err) {
    dispatch(agentError(err.response?.data?.message || 'Erreur de mise à jour'));
  }
};

// ✅ Supprimer un agent
export const deleteAgent = (id) => async (dispatch) => {
  try {
    const token = localStorage.getItem('token');
    await axios.delete(`${API_URL}/users/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    dispatch(deleteAgentSuccess(id));
  } catch (err) {
    dispatch(agentError(err.response?.data?.message || 'Erreur de suppression'));
  }
};
