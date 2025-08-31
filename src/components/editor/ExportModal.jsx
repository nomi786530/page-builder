// src/components/editor/ExportModal.jsx
import React, { useState } from 'react';
import { FaCopy, FaDownload } from 'react-icons/fa';

const ExportModal = ({ htmlCode, onClose }) => {
  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(htmlCode)
      .then(() => {
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 2000); // Reset "Copied" message after 2 seconds
      })
      .catch(err => {
        console.error('Failed to copy text: ', err);
      });
  };

  const handleDownload = () => {
    const blob = new Blob([htmlCode], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'page_layout.html';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full p-6 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 text-2xl font-bold"
        >
          &times;
        </button>
        <h2 className="text-2xl font-bold mb-4 text-gray-800">Export Code</h2>
        
        <div className="flex space-x-2 mb-4">
          <button
            onClick={handleCopy}
            className="flex items-center space-x-2 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
          >
            <FaCopy />
            <span>{isCopied ? 'Copied!' : 'Copy HTML'}</span>
          </button>
          <button
            onClick={handleDownload}
            className="flex items-center space-x-2 bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors"
          >
            <FaDownload />
            <span>Download HTML</span>
          </button>
        </div>

        <div className="bg-gray-800 text-gray-200 p-4 rounded-lg overflow-x-auto font-mono text-sm h-[400px]">
          <pre>{htmlCode}</pre>
        </div>
      </div>
    </div>
  );
};

export default ExportModal;