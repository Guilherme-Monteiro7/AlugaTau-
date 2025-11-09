// Onde colocar este código: frontend/src/main.jsx

import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom'; // Importamos o BrowserRouter
import App from './App.jsx';
import './index.css'; // Nosso CSS global

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* O Conceito:
      Envolvemos todo o App com o <BrowserRouter>.
      Isso "ativa" o sistema de rotas para toda a nossa aplicação.
    */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
);