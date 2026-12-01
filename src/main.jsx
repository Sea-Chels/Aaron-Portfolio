import React from 'react';
import ReactDOM from 'react-dom/client';
import './styles/tokens.css';
import './styles/app.css';
import App from './App';
// Imported after App so its overrides come after every component stylesheet in the bundle.
import './styles/mobile.css';
import { must } from './must';

ReactDOM.createRoot(must(document.getElementById('root'), '#root element')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
