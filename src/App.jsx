// src/App.jsx
import React, { Suspense } from 'react';
import { Provider, useSelector } from 'react-redux';
import store from './components/redux/store';

import Header from './components/editor/Header';
import Sidebar from './components/editor/Sidebar';
import LayersPanel from './components/editor/LayersPanel';
import Canvas from './components/editor/Canvas';
import ConfigurationPanel from './components/editor/ConfigurationPanel';

const AppContent = () => {
  const mode = useSelector(state => state.present.mode);
  const device = useSelector(state => state.present.device);

  const isPreviewMode = mode === 'preview';

  const canvasWrapperClasses = {
    desktop: 'w-full',
    tablet: 'w-[768px] mx-auto',
    mobile: 'w-[375px] mx-auto'
  }[device];

  return (
    <div className="flex h-screen bg-gray-100 font-sans">
      {!isPreviewMode && <Sidebar />}

      <div className="flex-1 flex flex-col">
        <Header />
        <div className="flex flex-1 overflow-hidden">
          {!isPreviewMode && <LayersPanel />}
          
          <div className={`flex-1 flex justify-center items-center p-8 transition-all duration-300 ease-in-out`}>
            <div className={`h-full overflow-y-auto ${canvasWrapperClasses}`}>
              <Canvas />
            </div>
          </div>

          {!isPreviewMode && <ConfigurationPanel />}
        </div>
      </div>
    </div>
  );
};

function App() {
  return (
    <Provider store={store}>
      <Suspense fallback={
        <div className="flex items-center justify-center h-screen text-xl font-medium">
          Loading page builder...
        </div>
      }>
        <AppContent />
      </Suspense>
    </Provider>
  );
}

export default App;