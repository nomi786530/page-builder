// src/components/elements/Accordion.jsx
import React, { useState } from 'react';

const Accordion = ({ title, content, style }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div style={style}>
      <button
        className="flex justify-between items-center w-full p-4 bg-gray-200 border-b border-gray-300"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span>{title}</span>
        <span>{isOpen ? '-' : '+'}</span>
      </button>
      {isOpen && (
        <div className="p-4 bg-white border border-gray-300">
          <p>{content}</p>
        </div>
      )}
    </div>
  );
};

export default Accordion;