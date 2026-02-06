import React from 'react';
import './SpeechHeader.css';

/**
 * SpeechHeader Component
 * Displays title and description for Speech Recognition task
 */
export default function SpeechHeader() {
    return (
        <div className="speech-header">
            <div className="speech-header-content">
                <h1 className="speech-title">
                    <span className="speech-icon">🎙️</span>
                    Speech Recognition & Analysis
                </h1>
                <p className="speech-subtitle">
                    Upload audio, recognize gender, analyze resampling effects, and apply anti-aliasing
                </p>
            </div>
            <div className="speech-features">
                <div className="feature-badge">
                    <span className="badge-icon">🎵</span>
                    <span className="badge-text">Audio Upload</span>
                </div>
                <div className="feature-badge">
                    <span className="badge-icon">👤</span>
                    <span className="badge-text">Gender Recognition</span>
                </div>
                <div className="feature-badge">
                    <span className="badge-icon">🔄</span>
                    <span className="badge-text">Resampling</span>
                </div>
                <div className="feature-badge">
                    <span className="badge-icon">✨</span>
                    <span className="badge-text">Anti-Aliasing</span>
                </div>
            </div>
        </div>
    );
}


