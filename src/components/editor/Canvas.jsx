// src/components/editor/Canvas.jsx
import React, { Suspense } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addComponent, selectElement } from '../redux/actions';
import { v4 as uuidv4 } from 'uuid';
import elementRegistry from '../elements/elementRegistry';

const renderComponents = (comps, dispatch, selectedElementId) => {
  if (!comps) return null;

  return comps.map((component) => {
    const ElementComponent = elementRegistry[component.type];
    if (!ElementComponent) return null;

    const isSelected = selectedElementId === component.id;
    const borderStyle = isSelected
      ? 'border-2 border-blue-500 ring-2 ring-blue-300'
      : 'border border-transparent';

    const handleSelectElement = (e) => {
      e.stopPropagation();
      dispatch(selectElement(component.id));
    };

    const handleDrop = (e) => {
      e.preventDefault();
      e.stopPropagation();
      const componentType = e.dataTransfer.getData('componentType');
      if (componentType) {
        const newId = uuidv4();
        dispatch(addComponent(componentType, newId, component.id));
      }
    };

    const handleDragOver = (e) => {
      e.preventDefault();
      e.stopPropagation();
    };
    
    const isContainer = component.type === 'container';

    return (
      <div
        key={component.id}
        data-id={component.id}
        onClick={handleSelectElement}
        onDrop={isContainer ? handleDrop : undefined}
        onDragOver={isContainer ? handleDragOver : undefined}
        className={`relative group p-2 cursor-pointer ${borderStyle}`}
      >
        <Suspense fallback={<div>Loading...</div>}>
          <ElementComponent {...component.props}>
            {isContainer && renderComponents(component.children, dispatch, selectedElementId)}
          </ElementComponent>
        </Suspense>
      </div>
    );
  });
};

const Canvas = () => {
  const dispatch = useDispatch();
  const components = useSelector(state => state.present.components);
  const selectedElementId = useSelector(state => state.present.selectedElement);
  const mode = useSelector(state => state.present.mode);

  const handleCanvasDrop = (e) => {
    e.preventDefault();
    const componentType = e.dataTransfer.getData('componentType');
    if (componentType) {
      const newId = uuidv4();
      dispatch(addComponent(componentType, newId, 'root'));
      dispatch(selectElement(newId));
    }
  };

  const handleCanvasDragOver = (e) => {
    e.preventDefault();
  };
  
  const handleCanvasClick = (e) => {
    if (mode !== 'preview' && e.target === e.currentTarget) {
      dispatch(selectElement(null));
    }
  };

  return (
    <div
      className="w-full min-h-[100%] border-4 border-dashed border-gray-400 rounded-lg bg-white relative flex flex-col gap-4 p-4"
      onDrop={handleCanvasDrop}
      onDragOver={handleCanvasDragOver}
      onClick={handleCanvasClick}
    >
      {components?.length > 0 ? (
        renderComponents(components, dispatch, selectedElementId)
      ) : (
        <p className="text-center text-gray-500 mt-20">Drag and drop elements here</p>
      )}
    </div>
  );
};

export default Canvas;