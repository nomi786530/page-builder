// src/utils/styleConverter.js

const styleToTailwindMap = {
  // Padding
  'padding': {
    '4px': 'p-1', '8px': 'p-2', '12px': 'p-3', '16px': 'p-4', '20px': 'p-5', '24px': 'p-6'
  },
  'paddingLeft': {
    '4px': 'pl-1', '8px': 'pl-2', '12px': 'pl-3', '16px': 'pl-4', '20px': 'pl-5', '24px': 'pl-6'
  },
  'paddingRight': {
    '4px': 'pr-1', '8px': 'pr-2', '12px': 'pr-3', '16px': 'pr-4', '20px': 'pr-5', '24px': 'pr-6'
  },
  'paddingTop': {
    '4px': 'pt-1', '8px': 'pt-2', '12px': 'pt-3', '16px': 'pt-4', '20px': 'pt-5', '24px': 'pt-6'
  },
  'paddingBottom': {
    '4px': 'pb-1', '8px': 'pb-2', '12px': 'pb-3', '16px': 'pb-4', '20px': 'pb-5', '24px': 'pb-6'
  },
  // Margin
  'margin': {
    '4px': 'm-1', '8px': 'm-2', '12px': 'm-3', '16px': 'm-4', '20px': 'm-5', '24px': 'm-6'
  },
  'marginLeft': {
    '4px': 'ml-1', '8px': 'ml-2', '12px': 'ml-3', '16px': 'ml-4', '20px': 'ml-5', '24px': 'ml-6'
  },
  'marginRight': {
    '4px': 'mr-1', '8px': 'mr-2', '12px': 'mr-3', '16px': 'mr-4', '20px': 'mr-5', '24px': 'mr-6'
  },
  'marginTop': {
    '4px': 'mt-1', '8px': 'mt-2', '12px': 'mt-3', '16px': 'mt-4', '20px': 'mt-5', '24px': 'mt-6'
  },
  'marginBottom': {
    '4px': 'mb-1', '8px': 'mb-2', '12px': 'mb-3', '16px': 'mb-4', '20px': 'mb-5', '24px': 'mb-6'
  },
  // Text
  'fontSize': {
    '12px': 'text-xs', '14px': 'text-sm', '16px': 'text-base', '18px': 'text-lg', '20px': 'text-xl', '24px': 'text-2xl'
  },
  'color': {
    '#000000': 'text-black', '#ffffff': 'text-white', '#3b82f6': 'text-blue-500'
  },
  'textAlign': {
    'left': 'text-left', 'center': 'text-center', 'right': 'text-right'
  },
  // Background
  'backgroundColor': {
    '#ffffff': 'bg-white', '#000000': 'bg-black', '#3b82f6': 'bg-blue-500'
  },
  // Other
  'borderRadius': {
    '4px': 'rounded-sm', '8px': 'rounded-md', '16px': 'rounded-lg', '9999px': 'rounded-full'
  },
  'border': {
    '2px dashed #9ca3af': 'border-2 border-dashed border-gray-400'
  },
  'minHeight': {
    '100px': 'min-h-[100px]'
  },
};

export const getTailwindClassForStyle = (styleObject) => {
  const classes = [];
  for (const prop in styleObject) {
    if (Object.prototype.hasOwnProperty.call(styleObject, prop)) {
      const value = styleObject[prop];
      if (styleToTailwindMap[prop] && styleToTailwindMap[prop][value]) {
        classes.push(styleToTailwindMap[prop][value]);
      }
    }
  }
  return classes.join(' ');
};