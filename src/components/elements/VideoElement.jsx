// src/components/elements/VideoElement.jsx
import React from 'react';

const VideoElement = ({ src, style }) => {
  return (
    <div style={style}>
      <iframe
        className="w-full aspect-video"
        src={src || "https://www.youtube.com/embed/dQw4w9WgXcQ"}
        title="Embedded video"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      ></iframe>
    </div>
  );
};

export default VideoElement;