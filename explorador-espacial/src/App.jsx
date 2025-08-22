import React, { useState, useEffect, useMemo } from "react";
import Planeta from "./Planeta";

function App() {
  // Estado de simulación
  const [distancia, setDistancia] = useState(0);
  const [combustible, setCombustible] = useState(100);
  const [estadoNave, setEstadoNave] = useState("En órbita");

  // Estado de la bitácora
  const [planetas, setPlanetas] = useState([]);
  const [nombre, setNombre] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [imagen, setImagen] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  // ---- Efectos de simulación ----
  useEffect(() => {
    console.log("¡El panel de control está listo!");

    const intervalo = setInterval(() => {
      setDistancia((prev) => prev + 10);
      setCombustible((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => {
      clearInterval(intervalo);
      console.log("El panel de control se ha apagado.");
    };
  }, []);

  useEffect(() => {
    console.log("¡Combustible actualizado!", combustible);
  }, [combustible]);

  // ---- LocalStorage ----
  useEffect(() => {
    const datosGuardados = localStorage.getItem("bitacoraPlanetas");
    if (datosGuardados) {
      setPlanetas(JSON.parse(datosGuardados));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("bitacoraPlanetas", JSON.stringify(planetas));
  }, [planetas]);

  // ---- Memo ----
  const mensajeEstado = useMemo(() => {
    return `Estado: ${estadoNave}`;
  }, [estadoNave]);

  // ---- Acciones ----
  const aterrizar = () => {
    setEstadoNave("Aterrizando");
    setPlanetas((prev) => [
      ...prev,
      {
        nombre: `Planeta-${prev.length + 1}`,
        descripcion: "Exploración automática",
        imagen: "",
      },
    ]);
  };

  const handleImagen = (e) => {
    const archivo = e.target.files[0];
    if (archivo) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagen(reader.result);
      };
      reader.readAsDataURL(archivo);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!nombre.trim() || !descripcion.trim()) return;

    const nuevoPlaneta = { nombre, descripcion, imagen };

    if (editIndex !== null) {
      const actualizados = [...planetas];
      actualizados[editIndex] = nuevoPlaneta;
      setPlanetas(actualizados);
      setEditIndex(null);
    } else {
      setPlanetas([...planetas, nuevoPlaneta]);
    }

    setNombre("");
    setDescripcion("");
    setImagen("");
  };

  const eliminarPlaneta = (index) => {
    const filtrados = planetas.filter((_, i) => i !== index);
    setPlanetas(filtrados);
  };

  const editarPlaneta = (index) => {
    const planeta = planetas[index];
    setNombre(planeta.nombre);
    setDescripcion(planeta.descripcion);
    setImagen(planeta.imagen);
    setEditIndex(index);
  };

  // ---- Interfaz ----
  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>🚀 Panel de Control + 🌌 Bitácora</h1>

      {/* Panel de control */}
      <div style={{ marginBottom: "30px", borderBottom: "2px solid #ccc" }}>
        <h2>Panel de Control</h2>
        <p>Distancia: {distancia} km</p>
        <p>Combustible: {combustible}%</p>
        <p>{mensajeEstado}</p>

        <button onClick={aterrizar} style={{ marginBottom: "20px" }}>
          Aterrizar
        </button>
      </div>

      {/* Formulario Bitácora */}
      <h2>📝 Registrar planeta en la Bitácora</h2>
      <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Nombre del planeta"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          required
          style={{ display: "block", marginBottom: "10px", padding: "8px" }}
        />
        <textarea
          placeholder="Descripción"
          value={descripcion}
          onChange={(e) => setDescripcion(e.target.value)}
          required
          style={{ display: "block", marginBottom: "10px", padding: "8px" }}
        />
        <input
          type="file"
          accept="image/*"
          onChange={handleImagen}
          style={{ display: "block", marginBottom: "10px" }}
        />
        <button type="submit" style={{ padding: "8px 15px", marginRight: "10px" }}>
          {editIndex !== null ? "Guardar cambios" : "Agregar planeta"}
        </button>
        {editIndex !== null && (
          <button
            type="button"
            onClick={() => {
              setEditIndex(null);
              setNombre("");
              setDescripcion("");
              setImagen("");
            }}
            style={{ padding: "8px 15px" }}
          >
            Cancelar
          </button>
        )}
      </form>

      {/* Lista de planetas */}
      <h2>🪐 Bitácora de Exploración</h2>
      {planetas.length === 0 ? (
        <p>No hay planetas en la bitácora.</p>
      ) : (
        planetas.map((planeta, index) => (
          <Planeta
            key={index}
            data={planeta}
            onEditar={() => editarPlaneta(index)}
            onEliminar={() => eliminarPlaneta(index)}
          />
        ))
      )}
    </div>
  );
}

export default App;
