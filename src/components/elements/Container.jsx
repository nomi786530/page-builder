// src/components/elements/Container.jsx
import React from 'react';

const Container = ({ children, style }) => {
  return (
    <div style={style} className="w-full flex flex-col gap-2 p-2">
      {/* This is where the children will be rendered */}
      {children}
    </div>
  );
};

export default Container;