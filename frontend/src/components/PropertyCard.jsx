// Onde colocar este código: frontend/src/components/PropertyCard.jsx
import React from 'react';

// O Conceito:
// Este componente recebe um objeto "property" como "prop".
// Props são como argumentos de função para componentes React.
// Ele não sabe de onde vêm os dados, ele só sabe como exibi-los.

function PropertyCard({ property }) {
  // Estilos inline simples só para não ficar tudo amontoado.
  // Não se preocupe, não vamos focar em CSS agora.
  const cardStyle = {
    border: '1px solid #ccc',
    borderRadius: '8px',
    padding: '16px',
    margin: '16px',
    width: '300px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
  };

  const imgStyle = {
    width: '100%',
    height: '200px',
    objectFit: 'cover',
    borderRadius: '4px',
  };

  return (
    <div style={cardStyle}>
      <img
        src={property.imagem_principal}
        alt={property.titulo}
        style={imgStyle}
      />
      <h3>{property.titulo}</h3>
      <p>
        <strong>Preço:</strong> R$ {property.preco} / mês
      </p>
      <p>
        <strong>Bairro:</strong> {property.bairro}
      </p>
      <p>
        {property.quartos} Quartos | {property.banheiros} Banheiros
      </p>
    </div>
  );
}

export default PropertyCard;