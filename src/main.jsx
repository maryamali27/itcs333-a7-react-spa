import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles.css';

// In development, start the MSW worker so /api/items is served by src/mocks.
async function enableMocking() {
  if (!import.meta.env.DEV) return;
  const { worker } = await import('./mocks/browser');
  await worker.start({ onUnhandledRequest: 'bypass' });
}

enableMocking().then(() => {
  ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
});
