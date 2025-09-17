function MyComponent({ titulo, descripcion, active = false }) {
  return (
    <div className={`tarjeta ${active ? 'activa' : ''}`}>
      <h1>{titulo}</h1>
      <p>{descripcion}</p>
      {active && (
        <span className="badge">Destacado</span>
      )}
    </div>
  );
}

export default MyComponent