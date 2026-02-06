import React from 'react';
import AudioPlayer from './AudioPlayer';
import './AntiAliasedAudioSection.css';

/**
 * AntiAliasedAudioSection Component
 * Handles anti-aliasing processing (independent operation)
 */
export default function AntiAliasedAudioSection({
    antiAliasedAudio,
    antiAliasingLoading,
    antiAliasedGender,
    antiAliasedGenderLoading,
    onAntiAliasing,
    onAntiAliasedGenderRecognition,
    onDownload
}) {
    return (
        <div className="antialiased-audio-section">
            <div className="section-header">
                <h3 className="section-title">
                    <span className="section-icon">✨</span>
                    Step 3: Anti-Aliasing Filter
                </h3>
                <p className="section-description">
                    Apply anti-aliasing filter to reduce artifacts and restore audio quality.
                    Works on resampled audio if available, or directly on the original audio.
                </p>
            </div>

            {!antiAliasedAudio && (
                <>
                    {/* Info Box */}
                    <div className="info-box">
                        <div className="info-icon">📚</div>
                        <div className="info-content">
                            <h4>What is Anti-Aliasing?</h4>
                            <p>
                                Anti-aliasing is a technique used to reduce or eliminate aliasing artifacts 
                                that occur when a signal is sampled at a rate lower than the Nyquist rate. 
                                It typically involves:
                            </p>
                            <ul>
                                <li><strong>Low-pass filtering:</strong> Removing high-frequency components before sampling</li>
                                <li><strong>Interpolation:</strong> Reconstructing the original signal from samples</li>
                                <li><strong>Smoothing:</strong> Reducing jagged edges and distortion</li>
                            </ul>
                        </div>
                    </div>

                    {/* Anti-Aliasing Button */}
                    <div className="antialiasing-btn-container">
                        <button
                            onClick={onAntiAliasing}
                            disabled={antiAliasingLoading}
                            className="antialiasing-btn"
                        >
                            {antiAliasingLoading ? (
                                <>
                                    <span className="spinner"></span>
                                    Applying Anti-Aliasing...
                                </>
                            ) : (
                                <>
                                    <span className="btn-icon">🎯</span>
                                    Apply Anti-Aliasing Filter
                                </>
                            )}
                        </button>
                    </div>
                </>
            )}

            {/* Anti-Aliased Audio Player */}
            {antiAliasedAudio && (
                <div className="antialiased-result">
                    <div className="result-header">
                        <h4 className="result-title">
                            <span className="result-icon">🎉</span>
                            Anti-Aliased Audio
                        </h4>
                        <div className="result-badge">
                            Filtered & Restored
                        </div>
                    </div>
                    <AudioPlayer
                        audioUrl={antiAliasedAudio.url}
                        title="Anti-Aliased Audio"
                        showWaveform={true}
                        onDownload={onDownload}
                        downloadFilename={`antialiased_${antiAliasedAudio.frequency}Hz.wav`}
                    />

                    {/* Gender Recognition Section - Same as Original */}
                    <div className="recognition-container">
                        <button
                            onClick={onAntiAliasedGenderRecognition}
                            disabled={antiAliasedGenderLoading || antiAliasedGender !== null}
                            className="recognition-btn"
                        >
                            {antiAliasedGenderLoading ? (
                                <>
                                    <span className="spinner"></span>
                                    Analyzing Gender...
                                </>
                            ) : antiAliasedGender ? (
                                <>
                                    <span className="check-icon">✓</span>
                                    Recognition Complete
                                </>
                            ) : (
                                <>
                                    <span className="btn-icon">🔍</span>
                                    Recognize Gender
                                </>
                            )}
                        </button>
                    </div>

                    {/* Gender Result Display - Same as Original */}
                    {antiAliasedGender && (
                        <div className="gender-result">
                            <div className="result-header">
                                <h4 className="result-title">
                                    <span className="result-icon">✨</span>
                                    Recognition Results
                                </h4>
                            </div>
                            <div className="result-content">
                                <div className="result-card primary-result">
                                    <div className="result-label">Detected Gender</div>
                                    <div className={`result-value gender-${antiAliasedGender.gender || (antiAliasedGender.toLowerCase && antiAliasedGender.toLowerCase())}`}>
                                        {(antiAliasedGender.gender || antiAliasedGender) === 'male' ? '👨 Male' : '👩 Female'}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    <div className="success-box">
                        <div className="success-icon">✅</div>
                        <div className="success-content">
                            <strong>Anti-Aliasing Applied Successfully!</strong>
                            <p>
                                The audio has been processed through an anti-aliasing filter. 
                                Listen to the improved audio quality and compare it with the 
                                resampled version above. Notice how the filter reduces distortion 
                                and restores clarity to the audio signal.
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}


