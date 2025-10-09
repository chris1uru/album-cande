// src/components/ModalComentario.jsx
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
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
  const [tab, setTab] = useState("ver");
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
    <AnimatePresence>
      {/* Backdrop con animación de fade */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 backdrop-blur-sm"
        onClick={onClose}
      >
        {/* Modal con animación de escala y desplazamiento */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          transition={{ 
            type: "spring", 
            damping: 25, 
            stiffness: 300,
            duration: 0.3 
          }}
          className="bg-neutral-900 p-6 rounded-2xl max-w-md w-full text-white relative shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Botón cerrar con hover */}
          <motion.button
            whileHover={{ scale: 1.1, rotate: 90 }}
            whileTap={{ scale: 0.9 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute top-2 right-2 text-gray-400 hover:text-white text-xl w-8 h-8 flex items-center justify-center"
          >
            ×
          </motion.button>

          {/* Título con animación */}
          <motion.h2
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl font-semibold mb-4 text-center"
          >
            {title}
          </motion.h2>

          {/* Tabs con animación */}
          <div className="flex justify-center mb-4 border-b border-gray-700">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-4 py-2 relative ${
                tab === "ver" ? "text-pink-400" : "text-gray-400"
              }`}
              onClick={() => setTab("ver")}
            >
              Comentarios
              {tab === "ver" && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-pink-500"
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                />
              )}
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-4 py-2 relative ${
                tab === "agregar" ? "text-pink-400" : "text-gray-400"
              }`}
              onClick={() => setTab("agregar")}
            >
              Agregar
              {tab === "agregar" && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-pink-500"
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                />
              )}
            </motion.button>
          </div>

          {/* Contenido con transición animada */}
          <AnimatePresence mode="wait">
            {tab === "ver" ? (
              <motion.div
                key="ver"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.2 }}
                className="max-h-64 px-2 overflow-y-auto overflow-x-hidden space-y-3"
              >
                {comentarios.length === 0 ? (
                  <motion.p
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-gray-400 text-center py-8"
                  >
                    No hay comentarios aún 💬
                  </motion.p>
                ) : (
                  comentarios.map((c, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                      whileHover={{ scale: 1.02 }}
                      className="bg-neutral-800 p-3 rounded-lg border border-white/10"
                    >
                      <p className="text-sm text-gray-300">{c.mensaje}</p>
                      <p className="text-xs text-pink-400 mt-1">— {c.autor}</p>
                    </motion.div>
                  ))
                )}
              </motion.div>
            ) : (
              <motion.form
                key="agregar"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
                onSubmit={handleSubmit}
                className="space-y-4"
              >
                <motion.textarea
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  value={mensaje}
                  onChange={(e) => setMensaje(e.target.value)}
                  className="w-full p-2 rounded bg-neutral-800 text-white border border-white/10 focus:border-pink-500 focus:outline-none transition-colors"
                  rows={4}
                  placeholder="Escribe tu comentario..."
                />
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 }}
                  className="flex justify-between items-center"
                >
                  <label className="flex items-center gap-2">
                    <span className="text-sm text-gray-400">Autor:</span>
                    <motion.select
                      whileHover={{ scale: 1.05 }}
                      value={autor}
                      onChange={(e) => setAutor(e.target.value)}
                      className="bg-neutral-800 rounded p-1 text-sm border border-white/10 focus:border-pink-500 focus:outline-none"
                    >
                      <option value="Chris">Chris</option>
                      <option value="Cande">Cande</option>
                    </motion.select>
                  </label>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    type="submit"
                    className="bg-pink-600 hover:bg-pink-700 px-4 py-2 rounded text-sm transition-colors"
                  >
                    Enviar
                  </motion.button>
                </motion.div>
                <AnimatePresence>
                  {guardado && (
                    <motion.p
                      initial={{ opacity: 0, y: -10, scale: 0.9 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="text-green-400 text-center text-sm mt-2"
                    >
                      💌 Comentario guardado correctamente
                    </motion.p>
                  )}
                </AnimatePresence>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}