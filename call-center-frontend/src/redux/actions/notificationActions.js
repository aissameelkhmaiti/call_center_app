// redux/actions/notificationActions.js
import axios from 'axios';

export const getUnreadNotifications = () => async (dispatch) => {
  try {
    const res = await axios.get('http://127.0.0.1:8000/api/notifications/unread-count', {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`,
      },
    });
    
    dispatch({ type: 'SET_UNREAD_NOTIFICATIONS', payload: res.data.count });
  } catch (err) {
    console.error(err);
  }
};

export const markNotificationsRead = () => async (dispatch) => {
  try {
    await axios.post('http://127.0.0.1:8000/api/notifications/mark-read', null, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`,
      },
    });
    dispatch({ type: 'SET_UNREAD_NOTIFICATIONS', payload: 0 });
  } catch (error) {
    console.error('Erreur marquage notifications:', error);
  }
};

export const incrementUnreadNotifications = () => (dispatch) => {
  dispatch({ type: 'INCREMENT_UNREAD_NOTIFICATIONS' });
};
