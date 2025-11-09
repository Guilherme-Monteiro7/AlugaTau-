// Onde colocar este código: frontend/src/pages/HomePage.jsx
import React from 'react';
import PropertyList from '../components/PropertyList'; // 1. Importamos o componente de lista
import { mockProperties } from '../mockData'; // 2. Importamos nossos dados falsos

function HomePage() {
  return (
    <div>
      <h2>🏠 Página Home (Aqui ficarão os destaques e a busca)</h2>

      {/* 3. Usamos o componente PropertyList e passamos os dados mockados como prop */}
      <PropertyList properties={mockProperties} />
    </div>
  );
}

export default HomePage;