
import React from 'react';
import { RouterProvider, createBrowserRouter } from 'react-router-dom';
import { Layout } from './components/shared/layout';
import { Home } from './modules';
import ECGViewer from './modules/components/ecg/ECGViewer.jsx';
import EEGViewer from './modules/components/eeg/EEGViewer.jsx';
import DopplerAnalyzer from './modules/components/doppler/DopplerAnalyzer.jsx';
import SARAnalyzer from './modules/components/sar/SARAnalyzer.jsx';
import SpeechProcessor from './modules/components/speech/SpeechProcessor.jsx';
import './App.css';

function App() {
  let routers = createBrowserRouter([
    {
      path: '', 
      element: <Layout />, 
      children: [
        {
          index: true, 
          element: <Home />
        },
        {
          path: 'ecg', 
          element: <ECGViewer />
        },
        {
          path: 'eeg', 
          element: <EEGViewer />
        },
        {
          path: 'dopplershift', 
          element: <DopplerAnalyzer />
        },
        {
          path: 'sar', 
          element: <SARAnalyzer />
        },
        {
          path: 'speech', 
          element: <SpeechProcessor />
        }
      ]
    }
  ]);
  
  return (
    <div className='App'>
      <RouterProvider router={routers} />
    </div>
  );
}

export default App;
