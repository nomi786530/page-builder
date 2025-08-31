// src/redux/historyReducer.js
import { 
  ADD_COMPONENT, UPDATE_COMPONENT_PROPS, DELETE_COMPONENT, 
  UNDO, REDO, TOGGLE_MODE, SET_DEVICE, LOAD_TEMPLATE 
} from './actions';
import rootReducer from './reducers';

const initialState = {
  past: [],
  present: rootReducer(undefined, {}),
  future: [],
};

export default function historyReducer(state = initialState, action) {
  const { past, present, future } = state;

  // Actions that do NOT save history, but still update the present state
  if (action.type === TOGGLE_MODE || action.type === SET_DEVICE || action.type === LOAD_TEMPLATE) {
    return {
      ...state,
      present: rootReducer(present, action),
    };
  }

  // Actions that DO save history
  switch (action.type) {
    case UNDO:
      { if (past.length === 0) return state;

      const previous = past[past.length - 1];
      const newPast = past.slice(0, past.length - 1);
      return {
        past: newPast,
        present: previous,
        future: [present, ...future],
      }; }

    case REDO:
      { if (future.length === 0) return state;

      const next = future[0];
      const newFuture = future.slice(1);
      return {
        past: [...past, present],
        present: next,
        future: newFuture,
      }; }

    case ADD_COMPONENT:
    case UPDATE_COMPONENT_PROPS:
    case DELETE_COMPONENT:
      { const newPresent = rootReducer(present, action);
      return {
        past: [...past, present],
        present: newPresent,
        future: [],
      }; }

    default:
      return state;
  }
}