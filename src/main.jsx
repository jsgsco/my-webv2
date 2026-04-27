import React from 'react';
import ReactDOM from 'react-dom/client';
import WebFont from 'webfontloader';
import './i18n/config';
import App from './App.jsx';

import { HelmetProvider } from 'react-helmet-async';

WebFont.load({
  google: {
    families: ['Roboto:300,400,500,700,900', 'Fira Code:400,700']
  }
});

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <HelmetProvider>
      <App />
    </HelmetProvider>
  </React.StrictMode>
);
