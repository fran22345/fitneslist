import { useState } from "react";
import * as XLSX from "xlsx";

export default function Home() {
  const [formData, setFormData] = useState({
    nombre: "",
    edad: "",
    sexo: "Masculino",
    estatura: "",
    peso: "",
    cintura: "",
    cadera: "",
    fecha: "",
  });

  const [registros, setRegistros] = useState([]);
  const [nombreUsuario, setNombreUsuario] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { nombre, edad, sexo, estatura, peso, cintura, cadera, fecha } = formData;

    const imc = (peso / ((estatura / 100) ** 2)).toFixed(2);
    const relacionCC = cintura && cadera ? (cintura / cadera).toFixed(2) : "-";

    const nuevoRegistro = {
      fecha,
      nombre,
      peso,
      estatura,
      imc,
      cintura: cintura || "-",
      cadera: cadera || "-",
      relacionCC,
    };

    setRegistros([...registros, nuevoRegistro]);
    setNombreUsuario(nombre);

    setFormData({
      nombre: "",
      edad: "",
      sexo: "Masculino",
      estatura: "",
      peso: "",
      cintura: "",
      cadera: "",
      fecha: "",
    });
  };

  const exportarExcel = () => {
    const ws = XLSX.utils.json_to_sheet(registros);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Registros");

    const nombreArchivo = nombreUsuario
      ? `seguimiento_fitness_${nombreUsuario}.xlsx`
      : "seguimiento_fitness.xlsx";

    XLSX.writeFile(wb, nombreArchivo);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 p-6 font-sans">
      <h1 className="text-4xl font-extrabold text-center text-blue-700 mb-10">
        Seguimiento Fitness
      </h1>

      {/* Card del formulario */}
      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10 bg-white p-6 rounded-2xl shadow-lg border border-gray-200"
      >
        <input
          type="text"
          id="nombre"
          placeholder="Nombre"
          value={formData.nombre}
          onChange={handleChange}
          required
          className="border rounded-lg p-3 focus:ring-2 focus:ring-blue-400 outline-none"
        />
        <input
          type="number"
          id="edad"
          placeholder="Edad"
          value={formData.edad}
          onChange={handleChange}
          required
          className="border rounded-lg p-3 focus:ring-2 focus:ring-blue-400 outline-none"
        />
        <select
          id="sexo"
          value={formData.sexo}
          onChange={handleChange}
          className="border rounded-lg p-3 focus:ring-2 focus:ring-blue-400 outline-none"
        >
          <option>Masculino</option>
          <option>Femenino</option>
          <option>Otro</option>
        </select>
        <input
          type="number"
          id="estatura"
          placeholder="Estatura (cm)"
          value={formData.estatura}
          onChange={handleChange}
          required
          className="border rounded-lg p-3 focus:ring-2 focus:ring-blue-400 outline-none"
        />
        <input
          type="number"
          id="peso"
          placeholder="Peso (kg)"
          value={formData.peso}
          onChange={handleChange}
          required
          className="border rounded-lg p-3 focus:ring-2 focus:ring-blue-400 outline-none"
        />
        <input
          type="number"
          id="cintura"
          placeholder="Cintura (cm)"
          value={formData.cintura}
          onChange={handleChange}
          className="border rounded-lg p-3 focus:ring-2 focus:ring-blue-400 outline-none"
        />
        <input
          type="number"
          id="cadera"
          placeholder="Cadera (cm)"
          value={formData.cadera}
          onChange={handleChange}
          className="border rounded-lg p-3 focus:ring-2 focus:ring-blue-400 outline-none"
        />
        <input
          type="date"
          id="fecha"
          value={formData.fecha}
          onChange={handleChange}
          required
          className="border rounded-lg p-3 focus:ring-2 focus:ring-blue-400 outline-none"
        />

        <button
          type="submit"
          className="col-span-1 md:col-span-2 bg-blue-600 text-white rounded-lg p-3 font-semibold hover:bg-blue-700 transition"
        >
          ➕ Agregar Registro
        </button>
      </form>

      {/* Tabla de registros */}
      <h3 className="text-2xl font-bold mb-4 text-gray-800">📊 Registros</h3>
      <div className="overflow-x-auto bg-white rounded-2xl shadow-md border border-gray-200">
        <table className="w-full border-collapse text-sm text-center">
          <thead className="bg-blue-600 text-white">
            <tr>
              <th className="p-3">Fecha</th>
              <th className="p-3">Nombre</th>
              <th className="p-3">Peso (kg)</th>
              <th className="p-3">Estatura (cm)</th>
              <th className="p-3">IMC</th>
              <th className="p-3">Cintura</th>
              <th className="p-3">Cadera</th>
              <th className="p-3">Rel. Cintura/Cadera</th>
            </tr>
          </thead>
          <tbody>
            {registros.map((r, i) => (
              <tr
                key={i}
                className={i % 2 === 0 ? "bg-gray-50" : "bg-white"}
              >
                <td className="p-3 border">{r.fecha}</td>
                <td className="p-3 border font-medium">{r.nombre}</td>
                <td className="p-3 border">{r.peso}</td>
                <td className="p-3 border">{r.estatura}</td>
                <td className="p-3 border">{r.imc}</td>
                <td className="p-3 border">{r.cintura}</td>
                <td className="p-3 border">{r.cadera}</td>
                <td className="p-3 border">{r.relacionCC}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {registros.length > 0 && (
        <div className="flex justify-center mt-6">
          <button
            onClick={exportarExcel}
            className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition shadow-md"
          >
            📥 Descargar Excel
          </button>
        </div>
      )}
    </div>
  );
}
