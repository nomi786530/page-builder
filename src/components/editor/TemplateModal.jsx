// src/components/editor/TemplateModal.jsx
import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { loadTemplate } from '../redux/actions';
import { v4 as uuidv4 } from 'uuid';

const TemplateModal = ({ onClose }) => {
  const dispatch = useDispatch();
  const currentComponents = useSelector(state => state.present.components);
  const [templates, setTemplates] = useState([]);
  const [templateName, setTemplateName] = useState('');

  // Load templates from localStorage when the modal opens
  useEffect(() => {
    const savedTemplates = JSON.parse(localStorage.getItem('templates')) || [];
    setTemplates(savedTemplates);
  }, []);

  const handleSaveTemplate = () => {
    if (!templateName.trim()) {
      alert('Please enter a name for the template.');
      return;
    }

    const newTemplate = {
      id: uuidv4(),
      name: templateName,
      components: currentComponents,
    };

    const updatedTemplates = [...templates, newTemplate];
    localStorage.setItem('templates', JSON.stringify(updatedTemplates));
    setTemplates(updatedTemplates);
    setTemplateName(''); // Clear the input field
    alert('Template saved successfully!');
  };

  const handleLoadTemplate = (templateId) => {
    const templateToLoad = templates.find(t => t.id === templateId);
    if (templateToLoad) {
      dispatch(loadTemplate(templateToLoad));
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full p-6 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 text-2xl font-bold"
        >
          &times;
        </button>
        <h2 className="text-2xl font-bold mb-4 text-gray-800">Templates</h2>
        
        {/* Save Template Section */}
        <div className="mb-6 pb-4 border-b">
          <h3 className="text-xl font-semibold mb-2">Save Current Design</h3>
          <div className="flex items-center space-x-2">
            <input
              type="text"
              value={templateName}
              onChange={(e) => setTemplateName(e.target.value)}
              placeholder="Enter template name..."
              className="flex-1 p-2 border rounded-md"
            />
            <button
              onClick={handleSaveTemplate}
              className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition-colors"
            >
              Save
            </button>
          </div>
        </div>

        {/* Load Templates Section */}
        <div>
          <h3 className="text-xl font-semibold mb-2">Load Templates</h3>
          {templates.length > 0 ? (
            <ul className="space-y-2 max-h-60 overflow-y-auto">
              {templates.map(template => (
                <li key={template.id} className="flex justify-between items-center bg-gray-100 p-3 rounded-md">
                  <span className="font-medium">{template.name}</span>
                  <button
                    onClick={() => handleLoadTemplate(template.id)}
                    className="bg-green-500 text-white px-3 py-1 rounded-md text-sm hover:bg-green-600 transition-colors"
                  >
                    Load
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-500">No saved templates found.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default TemplateModal;