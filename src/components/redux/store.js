// src/redux/store.js
import { createStore } from 'redux';
import historyReducer from './historyReducer';

const store = createStore(
  historyReducer,
  window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__()
);

export default store;