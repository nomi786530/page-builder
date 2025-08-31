// src/redux/actions.js

export const ADD_COMPONENT = 'ADD_COMPONENT';
export const SELECT_ELEMENT = 'SELECT_ELEMENT';
export const UPDATE_COMPONENT_PROPS = 'UPDATE_COMPONENT_PROPS';
export const DELETE_COMPONENT = 'DELETE_COMPONENT';
export const UNDO = 'UNDO';
export const REDO = 'REDO';
export const TOGGLE_MODE = 'TOGGLE_MODE';
export const SET_DEVICE = 'SET_DEVICE';
export const SAVE_TEMPLATE = 'SAVE_TEMPLATE'; // New
export const LOAD_TEMPLATE = 'LOAD_TEMPLATE'; // New

export const addComponent = (componentType, id, parentId) => ({
  type: ADD_COMPONENT,
  payload: { componentType, id, parentId },
});

export const selectElement = (id) => ({
  type: SELECT_ELEMENT,
  payload: id,
});

export const updateComponentProps = (id, newProps) => ({
  type: UPDATE_COMPONENT_PROPS,
  payload: { id, newProps },
});

export const deleteComponent = (id) => ({
  type: DELETE_COMPONENT,
  payload: id,
});

export const undo = () => ({
  type: UNDO,
});

export const redo = () => ({
  type: REDO,
});

export const toggleMode = () => ({
  type: TOGGLE_MODE,
});

export const setDevice = (device) => ({
  type: SET_DEVICE,
  payload: device,
});

export const saveTemplate = (templateData) => ({ // New
  type: SAVE_TEMPLATE,
  payload: templateData,
});

export const loadTemplate = (templateData) => ({ // New
  type: LOAD_TEMPLATE,
  payload: templateData,
});