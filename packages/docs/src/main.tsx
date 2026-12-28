import '@sehee-design/react/styles.css';
import '@sehee-design/react/global.css';
import './docs.css';

import * as React from 'react';
import { createRoot } from 'react-dom/client';

import { App } from './app';

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
