import React, { useState, useEffect } from "react";

function Planeta({ data, onEditar, onEliminar }) {
  const [mostrarDetalles, setMostrarDetalles] = useState(false);

  useEffect(() => {
    console.log(`¡El planeta ${data.nombre} ha aparecido!`);
    return () => {
      console.log(`¡El planeta ${data.nombre} ha desaparecido!`);
    };
  }, [data.nombre]);

  return (
    <div
      style={{
        border: "1px solid #ccc",
        borderRadius: "8px",
        padding: "10px",
        marginBottom: "10px",
      }}
    >
      <h3>{data.nombre}</h3>
      <button onClick={() => setMostrarDetalles(!mostrarDetalles)}>
        {mostrarDetalles ? "Ocultar detalles" : "Ver detalles"}
      </button>
      <button onClick={onEditar} style={{ marginLeft: "10px" }}>
        Editar
      </button>
      <button
        onClick={onEliminar}
        style={{ marginLeft: "10px", color: "red" }}
      >
        Eliminar
      </button>

      {mostrarDetalles && (
        <div style={{ marginTop: "10px" }}>
          <p>{data.descripcion}</p>
          {data.imagen && (
            <img
              src={data.imagen}
              alt={data.nombre}
              style={{ width: "200px", marginTop: "10px" }}
            />
          )}
        </div>
      )}
    </div>
  );
}

export default Planeta;
