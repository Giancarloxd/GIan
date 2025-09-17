import { useState } from 'react';

function Counter() {
  const [Counter, setCounter] = useState(0);
  const [mensaje, setMenssage] = useState('');

  const incrementar = () => {
    setCounter(prev => prev + 1);
    setMenssage(`Has clickeado ${Counter + 1} veces`);
  };

  return (
    <div className="counter-app">
      <h2>Counter Interactivo</h2>
      <p className="numero">{Counter}</p>
      <button 
        onClick={incrementar}
        className="btn-primary"
      >
        Incrementar
      </button>
      {mensaje && <p className="mensaje">{mensaje}</p>}
    </div>
  );
}

export default Counter