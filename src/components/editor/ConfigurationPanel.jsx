// src/components/editor/ConfigurationPanel.jsx
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { updateComponentProps, deleteComponent } from '../redux/actions';
import { FaTrashAlt } from 'react-icons/fa';

const ConfigurationPanel = () => {
  const dispatch = useDispatch();
  const selectedElement = useSelector(state => {
    const findComponent = (comps, id) => {
      for (const comp of comps) {
        if (comp.id === id) return comp;
        if (comp.children) {
          const found = findComponent(comp.children, id);
          if (found) return found;
        }
      }
      return null;
    };
    return findComponent(state.present.components, state.present.selectedElement);
  });

  if (!selectedElement) {
    return (
      <div 
        className="w-80 bg-white border-l border-gray-200 p-4 overflow-y-auto flex-shrink-0"
        onClick={e => e.stopPropagation()} // Stop propagation to prevent deselecting on canvas
      >
        <p className="text-gray-500">Select an element to configure</p>
      </div>
    );
  }

  const handlePropChange = (prop, value) => {
    const newProps = { ...selectedElement.props, [prop]: value };
    dispatch(updateComponentProps(selectedElement.id, newProps));
  };
  
  const handleStyleChange = (styleProp, value) => {
    const newStyle = { ...selectedElement.props.style, [styleProp]: value };
    const newProps = { ...selectedElement.props, style: newStyle };
    dispatch(updateComponentProps(selectedElement.id, newProps));
  };

  const handleDelete = () => {
    dispatch(deleteComponent(selectedElement.id));
  };

  return (
    <div 
      className="w-80 bg-white border-l border-gray-200 p-4 overflow-y-auto flex-shrink-0"
      onClick={e => e.stopPropagation()} // Stop propagation to prevent deselecting on canvas
    >
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-gray-800">
          {selectedElement.type.charAt(0).toUpperCase() + selectedElement.type.slice(1)}
        </h2>
        <button
          onClick={handleDelete}
          className="text-red-500 hover:text-red-700 transition-colors"
          title="Delete Element"
        >
          <FaTrashAlt />
        </button>
      </div>
      
      {/* Configuration Inputs */}
      {selectedElement.props.content !== undefined && (
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700">Content</label>
          <input
            type="text"
            value={selectedElement.props.content}
            onChange={(e) => handlePropChange('content', e.target.value)}
            className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
          />
        </div>
      )}

      {selectedElement.props.src !== undefined && (
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700">Source URL</label>
          <input
            type="text"
            value={selectedElement.props.src}
            onChange={(e) => handlePropChange('src', e.target.value)}
            className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
          />
        </div>
      )}
      
      {/* Style Inputs */}
      <div className="mt-6 border-t pt-4">
        <h3 className="text-lg font-semibold mb-2">Styles</h3>
        {selectedElement.props.style?.fontSize !== undefined && (
          <div className="mb-3">
            <label className="block text-sm font-medium text-gray-700">Font Size</label>
            <input
              type="text"
              value={selectedElement.props.style.fontSize}
              onChange={(e) => handleStyleChange('fontSize', e.target.value)}
              className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
            />
          </div>
        )}
        
        {selectedElement.props.style?.color !== undefined && (
          <div className="mb-3">
            <label className="block text-sm font-medium text-gray-700">Color</label>
            <input
              type="color"
              value={selectedElement.props.style.color}
              onChange={(e) => handleStyleChange('color', e.target.value)}
              className="mt-1 block w-full h-10 p-1 border border-gray-300 rounded-md"
            />
          </div>
        )}
        
        {selectedElement.props.style?.backgroundColor !== undefined && (
          <div className="mb-3">
            <label className="block text-sm font-medium text-gray-700">Background Color</label>
            <input
              type="color"
              value={selectedElement.props.style.backgroundColor}
              onChange={(e) => handleStyleChange('backgroundColor', e.target.value)}
              className="mt-1 block w-full h-10 p-1 border border-gray-300 rounded-md"
            />
          </div>
        )}
        
        {selectedElement.props.style?.padding !== undefined && (
          <div className="mb-3">
            <label className="block text-sm font-medium text-gray-700">Padding</label>
            <input
              type="text"
              value={selectedElement.props.style.padding}
              onChange={(e) => handleStyleChange('padding', e.target.value)}
              className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
            />
          </div>
        )}
        
        {selectedElement.props.style?.minHeight !== undefined && (
          <div className="mb-3">
            <label className="block text-sm font-medium text-gray-700">Min Height</label>
            <input
              type="text"
              value={selectedElement.props.style.minHeight}
              onChange={(e) => handleStyleChange('minHeight', e.target.value)}
              className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default ConfigurationPanel;