// Onde colocar este código: frontend/src/components/PropertyList.jsx
import React from 'react';
import PropertyCard from './PropertyCard'; // Importamos nosso card

// O Conceito:
// Este componente recebe um array "properties" como prop.
// Ele usa o método .map() do JavaScript para iterar sobre o array.
// Para cada "property" no array, ele renderiza um <PropertyCard>.

function PropertyList({ properties }) {
  // Estilo só para alinhar os cards
  const listStyle = {
    display: 'flex',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginTop: '20px',
  };

  return (
    <div style={listStyle}>
      {properties.map((property) => (
        // O "key" é crucial para o React. Ajuda o React
        // a identificar qual item mudou, foi adicionado ou removido.
        // Sempre use um ID único para a key.
        <PropertyCard key={property.id} property={property} />
      ))}
    </div>
  );
}

export default PropertyList;