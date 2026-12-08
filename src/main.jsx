import '@fontsource-variable/fraunces/full.css';
import '@fontsource-variable/fraunces/full-italic.css';
import '@fontsource-variable/bricolage-grotesque';
import '@fontsource/nanum-pen-script/latin-400.css';
import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, MemoryRouter } from 'react-router-dom';
// VITE_ARTIFACT=1 builds a preview that keeps routes in memory (for hosts without URL paths)
const Router = import.meta.env.VITE_ARTIFACT === '1' ? MemoryRouter : BrowserRouter;
import { CartProvider } from './lib/cart.jsx';
import App from './App.jsx';
import './styles.css';
createRoot(document.getElementById('root')).render(
  <React.StrictMode><Router><CartProvider><App /></CartProvider></Router></React.StrictMode>
);
