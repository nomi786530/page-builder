// src/components/editor/Sidebar.jsx
import React from 'react';

const Sidebar = () => {
  const handleDragStart = (e, componentType) => {
    e.dataTransfer.setData('componentType', componentType);
  };

  return (
    <aside className="w-64 bg-gray-50 border-r border-gray-200 p-4">
      <h2 className="text-lg font-semibold mb-4">Elements</h2>
      <div
        className="bg-white p-3 border border-gray-300 rounded-md mb-2 cursor-grab"
        draggable
        onDragStart={(e) => handleDragStart(e, 'text')}
      >
        Text Block
      </div>
      <div
        className="bg-white p-3 border border-gray-300 rounded-md mb-2 cursor-grab"
        draggable
        onDragStart={(e) => handleDragStart(e, 'image')}
      >
        Image
      </div>
      <div
        className="bg-white p-3 border border-gray-300 rounded-md mb-2 cursor-grab"
        draggable
        onDragStart={(e) => handleDragStart(e, 'button')}
      >
        Button
      </div>
      <div
        className="bg-white p-3 border border-gray-300 rounded-md mb-2 cursor-grab"
        draggable
        onDragStart={(e) => handleDragStart(e, 'video')}
      >
        Video
      </div>
      <div
        className="bg-white p-3 border border-gray-300 rounded-md mb-2 cursor-grab"
        draggable
        onDragStart={(e) => handleDragStart(e, 'accordion')}
      >
        Accordion
      </div>
      <div
        className="bg-white p-3 border border-gray-300 rounded-md mb-2 cursor-grab"
        draggable
        onDragStart={(e) => handleDragStart(e, 'container')}
      >
        Container
      </div>
    </aside>
  );
};

export default Sidebar;