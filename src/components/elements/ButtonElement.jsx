// src/components/elements/ButtonElement.jsx
import React from 'react';

const ButtonElement = ({ content, style }) => {
  return (
    <div style={style}>
      <button className="px-4 py-2 rounded-md" style={style}>{content}</button>
    </div>
  );
};

export default ButtonElement;