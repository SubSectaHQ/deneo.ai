import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server.js';
import App from '../src/App.jsx';

export function render(path) {
  return renderToString(<App Router={StaticRouter} url={path}/>);
}
