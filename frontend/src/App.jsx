import { useState } from 'react';
import './App.css';

const GATEWAY_URL = 'https://gateway.happybush-f63e33fa.southeastasia.azurecontainerapps.io';

// In dev: Vite proxies /api/* → gateway (avoids CORS)
// In production: direct gateway URL is used
const HEALTH_ENDPOINT = import.meta.env.DEV ? '/api/health' : `${GATEWAY_URL}/health`;

export default function App() {
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [errorMsg, setErrorMsg] = useState('');

  const checkHealth = async () => {
    setStatus('loading');
    setErrorMsg('');
    try {
      const res = await fetch(HEALTH_ENDPOINT);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      if (data.status === 'ok') {
        setStatus('success');
      } else {
        setErrorMsg('Unexpected response from gateway.');
        setStatus('error');
      }
    } catch (err) {
      setErrorMsg(err.message || 'Network error.');
      setStatus('error');
    }
  };

  return (
    <div className="page">
      <div className="card">
        <div className="header">
          <div className="icon">⚡</div>
          <h1 className="title">Azure Microservices Lab</h1>
          <p className="subtitle">API Gateway Health Monitor</p>
        </div>

        <div className="section">
          <span className="label">Gateway URL</span>
          <a className="url" href={GATEWAY_URL} target="_blank" rel="noreferrer">
            {GATEWAY_URL}
          </a>
        </div>

        <div className="section">
          <span className="label">Health Endpoint</span>
          <span className="url-plain">{GATEWAY_URL}/health</span>
        </div>

        <button
          className="btn"
          onClick={checkHealth}
          disabled={status === 'loading'}
        >
          {status === 'loading' ? (
            <><span className="spinner" /> Checking…</>
          ) : (
            'Check Gateway Health'
          )}
        </button>

        {status === 'success' && (
          <div className="result success">
            <span>✓</span> Gateway is healthy
          </div>
        )}
        {status === 'error' && (
          <div className="result error">
            <span>✕</span> {errorMsg || 'Could not reach the gateway.'}
          </div>
        )}
      </div>
    </div>
  );
}
