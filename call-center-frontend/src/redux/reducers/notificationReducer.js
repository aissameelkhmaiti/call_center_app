// redux/reducers/notificationReducer.js

const initialState = {
  unread: 0,
};

const notificationReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'SET_UNREAD_NOTIFICATIONS':
      return {
        ...state,
        unread: action.payload,
      };
    case 'INCREMENT_UNREAD_NOTIFICATIONS':
      return {
        ...state,
        unread: state.unread + 1,
      };
    case 'RESET_UNREAD_NOTIFICATIONS':
      return {
        ...state,
        unread: 0,
      };
    default:
      return state;
  }
};

export default notificationReducer;
