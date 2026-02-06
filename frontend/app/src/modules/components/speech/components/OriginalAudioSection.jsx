import React from 'react';
import AudioPlayer from './AudioPlayer';
import './OriginalAudioSection.css';

/**
 * OriginalAudioSection Component
 * Handles audio file upload and optional gender recognition
 */
export default function OriginalAudioSection({
    audioFile,
    audioUrl,
    genderResult,
    genderLoading,
    uploadStatus,
    onFileChange,
    onGenderRecognition,
    onDownload
}) {
    return (
        <div className="original-audio-section">
            <div className="section-header">
                <h3 className="section-title">
                    <span className="section-icon">📁</span>
                    Step 1: Upload Audio & Gender Recognition
                </h3>
                <p className="section-description">
                    Upload an audio file (WAV, MP3, OGG, or WebM). Optionally analyze the speaker&apos;s gender.
                    Gender recognition is independent and not required for other operations.
                </p>
            </div>

            <div className="upload-container">
                <label className="upload-label" htmlFor="audio-upload">
                    <div className="upload-content">
                        <span className="upload-icon">🎵</span>
                        <span className="upload-text">
                            {audioFile ? audioFile.name : 'Choose Audio File'}
                        </span>
                        <span className="upload-hint">
                            Supported formats: WAV, MP3, OGG, WebM
                        </span>
                    </div>
                </label>
                <input
                    id="audio-upload"
                    type="file"
                    accept="audio/*"
                    onChange={onFileChange}
                    className="upload-input"
                />
            </div>

            {uploadStatus === 'success' && audioUrl && (
                <>
                    {/* Audio Player */}
                    <div className="audio-player-container">
                        <AudioPlayer
                            audioUrl={audioUrl}
                            title="Original Audio"
                            showWaveform={true}
                            onDownload={onDownload}
                            downloadFilename={audioFile?.name || 'original_audio.wav'}
                        />
                    </div>

                    {/* Gender Recognition Button */}
                    <div className="recognition-container">
                        <button
                            onClick={onGenderRecognition}
                            disabled={genderLoading || genderResult !== null}
                            className="recognition-btn"
                        >
                            {genderLoading ? (
                                <>
                                    <span className="spinner"></span>
                                    Analyzing Gender...
                                </>
                            ) : genderResult ? (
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

                    {/* Gender Result Display */}
                    {genderResult && (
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
                                    <div className={`result-value gender-${genderResult.gender}`}>
                                        {genderResult.gender === 'male' ? '👨 Male' : '👩 Female'}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </>
            )}
        </div>
    );
}


