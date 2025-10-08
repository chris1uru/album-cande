// src/components/ModalComentario.jsx
import { useState, useEffect } from "react";
import { db } from "../firebase";
import {
  collection,
  addDoc,
  query,
  where,
  getDocs,
  serverTimestamp,
} from "firebase/firestore";

export default function ModalComentario({ title, onClose }) {
  const [comentarios, setComentarios] = useState([]);
  const [mensaje, setMensaje] = useState("");
  const [autor, setAutor] = useState("Chris");
  const [tab, setTab] = useState("ver"); // "ver" o "agregar"
  const [guardado, setGuardado] = useState(false);

  // Leer comentarios desde Firebase
  useEffect(() => {
    const cargarComentarios = async () => {
      const q = query(collection(db, "comentarios"), where("cardTitle", "==", title));
      const querySnapshot = await getDocs(q);
      const data = querySnapshot.docs.map((doc) => doc.data());
      setComentarios(data);
      if (data.length > 0) setTab("ver");
      else setTab("agregar");
    };
    cargarComentarios();
  }, [title]);

  // Guardar comentario en Firebase
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!mensaje.trim()) return;

    await addDoc(collection(db, "comentarios"), {
      cardTitle: title,
      mensaje,
      autor,
      fecha: serverTimestamp(),
    });

    setMensaje("");
    setGuardado(true);
    setTimeout(() => setGuardado(false), 2000);
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
      <div className="bg-neutral-900 p-6 rounded-2xl max-w-md w-full text-white relative">
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-gray-400 hover:text-white text-xl"
        >
          ×
        </button>

        <h2 className="text-xl font-semibold mb-4 text-center">{title}</h2>

        {/* Tabs */}
        <div className="flex justify-center mb-4 border-b border-gray-700">
          <button
            className={`px-4 py-2 ${tab === "ver" ? "border-b-2 border-pink-500 text-pink-400" : "text-gray-400"}`}
            onClick={() => setTab("ver")}
          >
            Comentarios
          </button>
          <button
            className={`px-4 py-2 ${tab === "agregar" ? "border-b-2 border-pink-500 text-pink-400" : "text-gray-400"}`}
            onClick={() => setTab("agregar")}
          >
            Agregar
          </button>
        </div>

        {tab === "ver" ? (
          <div className="max-h-64 overflow-y-auto space-y-3">
            {comentarios.length === 0 ? (
              <p className="text-gray-400 text-center">No hay comentarios aún 💬</p>
            ) : (
              comentarios.map((c, i) => (
                <div
                  key={i}
                  className="bg-neutral-800 p-3 rounded-lg border border-white/10"
                >
                  <p className="text-sm text-gray-300">{c.mensaje}</p>
                  <p className="text-xs text-pink-400 mt-1">— {c.autor}</p>
                </div>
              ))
            )}
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <textarea
              value={mensaje}
              onChange={(e) => setMensaje(e.target.value)}
              className="w-full p-2 rounded bg-neutral-800 text-white"
              rows={4}
              placeholder="Escribe tu comentario..."
            />

            <div className="flex justify-between items-center">
              <label className="flex items-center gap-2">
                <span className="text-sm text-gray-400">Autor:</span>
                <select
                  value={autor}
                  onChange={(e) => setAutor(e.target.value)}
                  className="bg-neutral-800 rounded p-1 text-sm"
                >
                  <option value="Chris">Chris</option>
                  <option value="Cande">Cande</option>
                </select>
              </label>

              <button
                type="submit"
                className="bg-pink-600 hover:bg-pink-700 px-3 py-1 rounded text-sm"
              >
                Enviar
              </button>
            </div>

            {guardado && (
              <p className="text-green-400 text-center text-sm mt-2">
                💌 Comentario guardado correctamente
              </p>
            )}
          </form>
        )}
      </div>
    </div>
  );
}
