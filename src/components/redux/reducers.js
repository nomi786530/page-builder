// src/redux/reducers.js

const getInitialProps = (type) => {
  switch (type) {
    case 'text':
      return { 
        content: 'New Text Block',
        style: { fontSize: '16px', color: '#000000', padding: '16px' }
      };
    case 'image':
      return { 
        src: 'https://via.placeholder.com/200', 
        alt: 'Placeholder',
        style: { padding: '16px' }
      };
    case 'button':
      return { 
        content: 'Click Me',
        style: { fontSize: '16px', color: '#ffffff', backgroundColor: '#3b82f6', padding: '10px 20px', borderRadius: '4px' }
      };
    case 'video':
      return { 
        src: 'https://www.youtube.com/embed/dQw4w9WgXcQ', 
        style: { padding: '16px' }
      };
    case 'container':
      return { 
        style: { border: '2px dashed #9ca3af', minHeight: '100px', padding: '16px' }
      };
    case 'accordion':
      return { 
        title: 'Accordion Title',
        content: 'Accordion Content',
        style: { padding: '16px' }
      };
    default:
      return {};
  }
};

const initialState = {
  components: [],
  selectedElement: null,
  mode: 'edit',
  device: 'desktop',
};

const addComponentToTree = (components, parentId, newComponent) => {
  return components.map(comp => {
    if (comp.id === parentId) {
      return {
        ...comp,
        children: [...(comp.children || []), newComponent]
      };
    } else if (comp.children && comp.children.length > 0) {
      return {
        ...comp,
        children: addComponentToTree(comp.children, parentId, newComponent)
      };
    }
    return comp;
  });
};

const updateComponentPropsTree = (components, elementId, newProps) => {
  return components.map(comp => {
    if (comp.id === elementId) {
      return {
        ...comp,
        props: {
          ...comp.props,
          ...newProps,
          style: { ...comp.props.style, ...newProps.style }
        }
      };
    } else if (comp.children && comp.children.length > 0) {
      return {
        ...comp,
        children: updateComponentPropsTree(comp.children, elementId, newProps)
      };
    }
    return comp;
  });
};

const deleteComponentFromTree = (components, elementId) => {
  return components.filter(comp => comp.id !== elementId).map(comp => {
    if (comp.children && comp.children.length > 0) {
      return {
        ...comp,
        children: deleteComponentFromTree(comp.children, elementId)
      };
    }
    return comp;
  });
};

export default function rootReducer(state = initialState, action) {
  switch (action.type) {
    case 'ADD_COMPONENT':
      { const { componentType, id, parentId } = action.payload;
      const newComponent = {
        id: id,
        type: componentType,
        props: getInitialProps(componentType),
        children: [],
      };
      
      let updatedComponents;
      if (parentId === 'root') {
        updatedComponents = [...state.components, newComponent];
      } else {
        updatedComponents = addComponentToTree(state.components, parentId, newComponent);
      }

      return {
        ...state,
        components: updatedComponents,
        selectedElement: id,
      }; }

    case 'SELECT_ELEMENT':
      return {
        ...state,
        selectedElement: action.payload,
      };
      
    case 'UPDATE_COMPONENT_PROPS':
      { const { id: compId, newProps } = action.payload;
      return {
        ...state,
        components: updateComponentPropsTree(state.components, compId, newProps),
      }; }

    case 'DELETE_COMPONENT':
      return {
        ...state,
        components: deleteComponentFromTree(state.components, action.payload),
        selectedElement: null,
      };

    case 'TOGGLE_MODE':
      return {
        ...state,
        mode: state.mode === 'edit' ? 'preview' : 'edit',
        selectedElement: null,
      };

    case 'SET_DEVICE':
      return {
        ...state,
        device: action.payload,
      };

    case 'LOAD_TEMPLATE': // New case for loading a template
      return {
        ...state,
        components: action.payload.components,
        selectedElement: null, // Clear selection after loading
      };

    default:
      return state;
  }
}