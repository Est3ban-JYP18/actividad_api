import { useState } from "react";
import "./App.css";

function App() {
  const [mensaje, setMensaje] = useState("");
  const [orderId, setOrderId] = useState("");
  const [loading, setLoading] = useState(false);

  const crearOrden = async () => {
    try {
      setLoading(true);
      setMensaje("");

      const res = await fetch("http://localhost:3000/create-order", {
        method: "POST",
      });

      const data = await res.json();

      setMensaje(JSON.stringify(data, null, 2));
      setOrderId(data.id);
    } catch (error) {
      setMensaje("Error al crear orden");
    } finally {
      setLoading(false);
    }
  };

  const consultarOrden = async () => {
    try {
      setLoading(true);
      setMensaje("");

      const res = await fetch(`http://localhost:3000/order/${orderId}`);
      const data = await res.json();

      setMensaje(JSON.stringify(data, null, 2));
    } catch (error) {
      setMensaje("Error consultando orden");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contenedor">
      <div className="card">
        <h1>Integración PayPal API</h1>
        <p className="subtitulo">
          Proyecto de consumo de API externa con React + Node.js
        </p>

        <div className="botones">
          <button onClick={crearOrden} disabled={loading}>
            {loading ? "Procesando..." : "Crear Orden"}
          </button>

          <button
            onClick={consultarOrden}
            disabled={!orderId || loading}
            className="secundario"
          >
            Consultar Orden
          </button>
        </div>

        {orderId && (
          <div className="info">
            <strong>ID Orden:</strong> {orderId}
          </div>
        )}

        <pre className="respuesta">{mensaje}</pre>
      </div>
    </div>
  );
}

export default App;