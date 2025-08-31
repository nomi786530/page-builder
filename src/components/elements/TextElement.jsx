// src/components/elements/Text.jsx
import React from 'react';

const Text = ({ content, style, ...props }) => {
  return (
    <p style={style} {...props}>{content}</p>
  );
};

export default Text;