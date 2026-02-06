/**
 * Home Component
 * 
 * Landing page that displays available signal processing modules.
 * Shows cards for each available signal type with navigation capabilities.
 */
import React from 'react';
import { Link } from 'react-router-dom';
import ModuleCard from './ModuleCard.jsx';
import { ModulesData } from '../data/homeData.js';
import '../styles/Home.css';
import { Helmet } from 'react-helmet';

export default function Home() {
  return (
    <>
    <Helmet>
      <title>Signal Viewer & Classifier</title>
      <meta name="description" content="Multi-modal signal analysis platform for biomedical, acoustic, and RF signals with AI-powered classification." />
      <meta name="keywords" content="Signal Processing, ECG, EEG, Speech Recognition, Doppler Analysis, SAR, Digital Signal Processing" />
      <meta property="og:title" content="Signal Viewer & Classifier" />
      <meta property="og:description" content="Multi-modal signal analysis and classification platform." />
      <meta property="og:type" content="website" />
      <link rel="canonical" href="/" />
    </Helmet>
    <div className='home'>
      <div className='home-container'>
        {/* Page header with welcome content */}
        <div className='home-header'>
          <div className='header-content'>
            <h1 className='main-title'>Signal Viewer & Classifier</h1>
            <p className='main-description'>
              Multi-modal signal analysis platform for biomedical, acoustic, and RF signals. 
              Explore real-time visualization, sampling theory demonstrations, and AI-powered 
              classification across various signal types.
            </p>
          </div>
        </div>
        
        {/* Main content area with module cards */}
        <div className='home-content'>
          <h2 className='section-title'>Available Signal Processing Modules</h2>
          <div className='cards-grid'>
            {ModulesData.map((item, index) => (
              <ModuleCard 
                key={`module-${item.path}`} 
                data={item} 
                index={index} 
              />
            ))}
          </div>
        </div>
      </div>
    </div>
    </>
  );
}

