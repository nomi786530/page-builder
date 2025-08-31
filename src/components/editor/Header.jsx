// src/components/editor/Header.jsx
import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { undo, redo, toggleMode, setDevice } from '../redux/actions';
import { FaUndo, FaRedo, FaLaptop, FaTabletAlt, FaMobileAlt, FaEye, FaEdit, FaCode, FaSave } from 'react-icons/fa';
import ExportModal from './ExportModal';
import { generateFinalCode } from '../utils/codeGenerator';
import TemplateModal from './TemplateModal'; // New Import

const Header = () => {
  const dispatch = useDispatch();
  const canUndo = useSelector(state => state.past.length > 0);
  const canRedo = useSelector(state => state.future.length > 0);
  const mode = useSelector(state => state.present.mode);
  const device = useSelector(state => state.present.device);
  const components = useSelector(state => state.present.components);

  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [isTemplateModalOpen, setIsTemplateModalOpen] = useState(false); // New State

  const handleUndo = () => {
    if (canUndo) {
      dispatch(undo());
    }
  };

  const handleRedo = () => {
    if (canRedo) {
      dispatch(redo());
    }
  };

  const handleToggleMode = () => {
    dispatch(toggleMode());
  };

  const handleSetDevice = (newDevice) => {
    dispatch(setDevice(newDevice));
  };

  const handleExport = () => {
    setIsExportModalOpen(true);
  };
  
  const handleTemplate = () => { // New handler
    setIsTemplateModalOpen(true);
  };
  
  const generatedCode = generateFinalCode(components);

  const isPreviewMode = mode === 'preview';

  return (
    <header className="bg-white border-b border-gray-200 p-3 flex justify-between items-center">
      <div className="flex items-center space-x-4">
        <h1 className="text-xl font-bold text-gray-800">Page Builder</h1>
      </div>

      <div className="flex items-center space-x-2">
        <button
          onClick={() => handleSetDevice('desktop')}
          className={`p-2 rounded ${device === 'desktop' ? 'bg-blue-500 text-white' : 'hover:bg-gray-200'}`}
          title="Desktop View"
        >
          <FaLaptop />
        </button>
        <button
          onClick={() => handleSetDevice('tablet')}
          className={`p-2 rounded ${device === 'tablet' ? 'bg-blue-500 text-white' : 'hover:bg-gray-200'}`}
          title="Tablet View"
        >
          <FaTabletAlt />
        </button>
        <button
          onClick={() => handleSetDevice('mobile')}
          className={`p-2 rounded ${device === 'mobile' ? 'bg-blue-500 text-white' : 'hover:bg-gray-200'}`}
          title="Mobile View"
        >
          <FaMobileAlt />
        </button>
      </div>

      <div className="flex items-center space-x-2">
        <button
          onClick={handleUndo}
          disabled={!canUndo}
          className={`p-2 rounded ${canUndo ? 'hover:bg-gray-200' : 'text-gray-400 cursor-not-allowed'}`}
          title="Undo"
        >
          <FaUndo />
        </button>
        <button
          onClick={handleRedo}
          disabled={!canRedo}
          className={`p-2 rounded ${canRedo ? 'hover:bg-gray-200' : 'text-gray-400 cursor-not-allowed'}`}
          title="Redo"
        >
          <FaRedo />
        </button>
        
        <button
          onClick={handleTemplate} // New Button
          className="flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors bg-purple-500 text-white hover:bg-purple-600"
        >
          <FaSave />
          <span>Templates</span>
        </button>
        
        <button
          onClick={handleExport}
          className="flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors bg-green-500 text-white hover:bg-green-600"
        >
          <FaCode />
          <span>Export</span>
        </button>

        <button
          onClick={handleToggleMode}
          className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${isPreviewMode ? 'bg-gray-700 text-white hover:bg-gray-800' : 'bg-blue-500 text-white hover:bg-blue-600'}`}
        >
          {isPreviewMode ? <FaEdit /> : <FaEye />}
          <span>{isPreviewMode ? 'Edit' : 'Preview'}</span>
        </button>
      </div>
      {isExportModalOpen && (
        <ExportModal 
          htmlCode={generatedCode} 
          onClose={() => setIsExportModalOpen(false)} 
        />
      )}
      {isTemplateModalOpen && (
        <TemplateModal // New Modal
          onClose={() => setIsTemplateModalOpen(false)}
        />
      )}
    </header>
  );
};

export default Header;