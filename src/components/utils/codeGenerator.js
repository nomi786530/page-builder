// src/utils/codeGenerator.js

import { getTailwindClassForStyle } from './styleConverter';

// A set to store all unique Tailwind classes used in the design
const usedClasses = new Set();

const generateHtml = (components) => {
  if (!components || components.length === 0) {
    return '';
  }

  return components.map(comp => {
    // Convert the style object into a Tailwind class string
    const styleClasses = getTailwindClassForStyle(comp.props.style);

    // Add all classes to our set for the stylesheet
    styleClasses.split(' ').forEach(cls => usedClasses.add(cls));

    switch (comp.type) {
      case 'text':
        return `<p class="${styleClasses}">${comp.props.content}</p>`;
      case 'image':
        return `<img src="${comp.props.src}" alt="${comp.props.alt}" class="${styleClasses}" />`;
      case 'button':
        return `<button class="${styleClasses}">${comp.props.content}</button>`;
      case 'video':
        return `<iframe src="${comp.props.src}" class="${styleClasses}" frameborder="0" allowfullscreen></iframe>`;
      case 'container':
        // Recursively generate HTML for children inside the container
        { const childrenHtml = generateHtml(comp.children);
        return `<div class="${styleClasses}">${childrenHtml}</div>`; }
      case 'accordion':
        // Generate a simplified HTML for the accordion for now
        return `
          <div class="${styleClasses}">
            <details>
              <summary>${comp.props.title}</summary>
              <p>${comp.props.content}</p>
            </details>
          </div>
        `;
      default:
        return '';
    }
  }).join('');
};

const getStyleSheet = () => {
  // We'll use a simplified approach to get the necessary CSS
  // A real-world app would use a library like Tailwind JIT, but for our purposes, this is sufficient
  const styleString = Array.from(usedClasses).map(cls => {
    // A simple mapping for a few common classes for demonstration
    // This part would be much more comprehensive in a full project
    switch(cls) {
      case 'w-full': return '.w-full { width: 100%; }';
      case 'text-xl': return '.text-xl { font-size: 1.25rem; }';
      case 'bg-blue-500': return '.bg-blue-500 { background-color: #3b82f6; }';
      default: return '';
    }
  }).join('');
  
  return `<style>${styleString}</style>`;
};

export const generateFinalCode = (componentTree) => {
  // Reset the used classes for each export
  usedClasses.clear();
  const bodyHtml = generateHtml(componentTree);
  const styleSheet = getStyleSheet();

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Exported Page</title>
  <script src="https://cdn.tailwindcss.com"></script>
  ${styleSheet}
</head>
<body>
  ${bodyHtml}
</body>
</html>`;
};