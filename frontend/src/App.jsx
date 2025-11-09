// Onde colocar este código: frontend/src/App.jsx

import React from 'react';
import { Routes, Route } from 'react-router-dom';

// Vamos criar esses componentes de página logo abaixo
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import PropertyDetailsPage from './pages/PropertyDetailsPage';
import SearchPage from './pages/SearchPage';

function App() {
  return (
    <div>
      {/* O Conceito:
        O <Routes> funciona como um "switch". Ele olha a URL atual.
        O <Route> diz: "Se a URL for 'path', renderize este 'element'."
      */}

      <h1>AlugaTauá (Este é o nosso Layout Principal)</h1>
      <hr />

      <Routes>
        {/* Rota 1: A Página Inicial */}
        <Route path="/" element={<HomePage />} />

        {/* Rota 2: A Página de Busca/Resultados */}
        <Route path="/buscar" element={<SearchPage />} />

        {/* Rota 3: A Página de Detalhes de um Imóvel */}
        {/* O ":id" é um parâmetro dinâmico. Vai corresponder a /imovel/123, /imovel/abc, etc. */}
        <Route path="/imovel/:id" element={<PropertyDetailsPage />} />

        {/* Rota 4: Login do Proprietário */}
        <Route path="/login" element={<LoginPage />} />

        {/* Rota 5: Painel do Proprietário */}
        <Route path="/painel" element={<DashboardPage />} />
      </Routes>
    </div>
  );
}

export default App;