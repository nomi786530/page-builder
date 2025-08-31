// src/components/editor/LayersPanel.jsx
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { selectElement } from '../redux/actions';
import { FixedSizeList } from 'react-window';

const Row = ({ index, style, data }) => {
  const { items, dispatch, selectedElementId } = data;
  const component = items[index];
  const isSelected = selectedElementId === component.id;

  const handleClick = () => {
    dispatch(selectElement(component.id));
  };

  return (
    <div
      style={style}
      className={`p-2 cursor-pointer flex items-center justify-between text-sm transition-colors
        ${isSelected ? 'bg-blue-200 text-blue-800' : 'hover:bg-gray-200'}`}
      onClick={handleClick}
    >
      <span>{`${component.type} - ${component.id.slice(0, 4)}`}</span>
    </div>
  );
};

const LayersPanel = () => {
  const dispatch = useDispatch();
  const components = useSelector(state => state.present.components);
  const selectedElementId = useSelector(state => state.present.selectedElement);

  // Flatten the component tree for the list
  const flattenComponents = (comps) => {
    let flatList = [];
    comps.forEach(comp => {
      flatList.push(comp);
      if (comp.children && comp.children.length > 0) {
        flatList = flatList.concat(flattenComponents(comp.children));
      }
    });
    return flatList;
  };

  const flatComponentList = flattenComponents(components);

  const listData = {
    items: flatComponentList,
    dispatch,
    selectedElementId
  };

  return (
    <div className="w-64 bg-white border-r border-gray-200 p-4 overflow-y-auto flex-shrink-0">
      <h2 className="text-lg font-bold mb-4">Layers</h2>
      <div className="h-full">
        <FixedSizeList
          height={600} // You can adjust this height
          itemCount={flatComponentList.length}
          itemSize={36} // Item height in pixels
          itemData={listData}
        >
          {Row}
        </FixedSizeList>
      </div>
    </div>
  );
};

export default LayersPanel;