import React from 'react'
import ReactDOM from 'react-dom/client'
import App from '@/App.jsx'
import '@/index.css'

const root = document.getElementById('root');
// Filter, gallery and review links can open with a different first screen.
const params = new URLSearchParams(location.search);
const customView = ['type','view','screen','review'].some(key => params.has(key));
if (root.hasChildNodes() && root.dataset.path === location.pathname && !customView) {
  ReactDOM.hydrateRoot(root, <App />);
} else {
  ReactDOM.createRoot(root).render(<App />);
}
