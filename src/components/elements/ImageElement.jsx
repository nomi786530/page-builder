// src/components/elements/ImageElement.jsx
import React from 'react';

const ImageElement = ({ src, alt, style }) => {
  // Use a random image API if no 'src' prop is provided
  const imageUrl = src || 'https://picsum.photos/600/400';

  return (
    <div style={style}>
      <img src={imageUrl} alt={alt || 'Random image from Lorem Picsum'} className="w-full h-auto" />
    </div>
  );
};
 
export default ImageElement;