import React from "react";

export default function App() {
  const [count, setCount] = React.useState(0);
  const increment = () => setCount((c) => c + 1);
  const decrement = () => setCount((c) => Math.max(0, c - 1));
  const isFull = count > 10;

  return (
    <div className="container">
      <h1>Controlador de Entrada</h1>

      <div className={`counter ${isFull ? "full" : ""}`}>{count}</div>

      <div className="buttons">
        <button onClick={decrement} disabled={count === 0}>
          Saída (-1)
        </button>
        <button onClick={increment}>Entrada (+1)</button>
      </div>

      <p className="message">
        {isFull ? "Capacidade Máxima Atingida!" : "Vagas Disponíveis"}
      </p>
    </div>
  );
}
