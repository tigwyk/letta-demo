import React, { useState } from 'react';
import './ApiKeyForm.css';

interface ApiKeyFormProps {
  onApiKeySubmit: (apiKey: string) => void;
  isLoading?: boolean;
}

export const ApiKeyForm: React.FC<ApiKeyFormProps> = ({ onApiKeySubmit, isLoading = false }) => {
  const [apiKey, setApiKey] = useState('');
  const [showKey, setShowKey] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (apiKey.trim()) {
      onApiKeySubmit(apiKey.trim());
    }
  };

  return (
    <div className="api-key-form-container">
      <div className="api-key-form">
        <div className="form-header">
          <h2>Welcome to Letta AI Chat</h2>
          <p>Please enter your Letta AI Cloud API key to get started</p>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label htmlFor="apiKey">API Key</label>
            <div className="input-wrapper">
              <input
                id="apiKey"
                type={showKey ? 'text' : 'password'}
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="Enter your Letta AI API key..."
                required
                disabled={isLoading}
                className="api-key-input"
              />
              <button
                type="button"
                onClick={() => setShowKey(!showKey)}
                className="toggle-visibility"
                disabled={isLoading}
              >
                {showKey ? (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                    <line x1="1" y1="1" x2="23" y2="23"></line>
                  </svg>
                ) : (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                    <circle cx="12" cy="12" r="3"></circle>
                  </svg>
                )}
              </button>
            </div>
          </div>
          
          <button
            type="submit"
            disabled={!apiKey.trim() || isLoading}
            className="submit-button"
          >
            {isLoading ? (
              <>
                <div className="spinner"></div>
                Connecting...
              </>
            ) : (
              'Start Chatting'
            )}
          </button>
        </form>
        
        <div className="help-text">
          <p>
            Don't have an API key? Get one from{' '}
            <a href="https://cloud.letta.com" target="_blank" rel="noopener noreferrer">
              Letta Cloud
            </a>
          </p>
          <p className="api-note">
            📋 Make sure you're using a <strong>Letta Cloud</strong> API key, not a self-hosted key
          </p>
          <p className="debug-note">
            🐛 If you're getting 401 errors, check the browser console (F12) for detailed logs
          </p>
          <p className="security-note">
            🔒 Your API key is stored locally and never sent to our servers
          </p>
        </div>
      </div>
    </div>
  );
};