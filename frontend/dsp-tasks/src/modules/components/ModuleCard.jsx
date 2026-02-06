/**
 * Module Card Component
 * 
 * Individual card component for displaying signal processing module information.
 * Features hover effects, animations, and clean modern design.
 */
import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/ModuleCard.css';

const getSignalIcon = (title) => {
  const icons = {
    'ECG': '❤️',
    'EEG': '🧠', 
    'Doppler Shift': '📡',
    'Speech Recognition': '🎤',
    'SAR Image Analysis': '🛰️',
    'Radar': '🎯'
  };
  return icons[title] || '📊';
};

export default function ModuleCard({ data, index }) {
  return (
    <div 
      className="module-card"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      {/* Card header with icon */}
      <div className="card-image-container">
        <div className="signal-icon">
          {getSignalIcon(data.title)}
        </div>
        <div className="card-overlay"></div>
      </div>
      
      {/* Main card content */}
      <div className="card-content">
        <div className="card-header">
          <h3 className="card-title">{data.title}</h3>
          <div className="title-underline"></div>
        </div>
        
        <p className="card-description">{data.description}</p>
        
        {/* Features list */}
        <div className="card-features">
          <h4 className="features-title">Key Features:</h4>
          <ul className="features-list">
            {data.features.map((feature, featureIndex) => (
              <li key={`feature-${featureIndex}`} className="feature-item">
                <span className="feature-check">✓</span>
                <span className="feature-text">{feature}</span>
              </li>
            ))}
          </ul>
        </div>
        
        {/* Navigation button */}
        <div className="card-footer">
          <Link
            to={data.path} 
            className="explore-btn"
            aria-label={`Explore ${data.title} signal processor`}
          >
            <span className="btn-text">Explore</span>
            <svg 
              width="16" 
              height="16" 
              viewBox="0 0 24 24" 
              fill="currentColor"
              className="btn-arrow"
            >
              <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"/>
            </svg>
          </Link>
        </div>
      </div>
      
      {/* Hover glow effect */}
      <div className="card-glow"></div>
    </div>
  );
}

