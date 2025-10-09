// src/App.jsx
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import BentoGrid from "./components/BentoGrid";
import BentoCard from "./components/BentoCard";

export default function App() {
  const [loading, setLoading] = useState(true);
  const [dots, setDots] = useState("");

  // Simula tiempo de carga
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  // Anima los puntos suspensivos
  useEffect(() => {
    if (!loading) return;
    const interval = setInterval(() => {
      setDots((prev) => (prev.length < 3 ? prev + "." : ""));
    }, 500);
    return () => clearInterval(interval);
  }, [loading]);

  if (loading) {
    return (
      <div className="fixed inset-0 flex flex-col items-center justify-center bg-[#0b1220]/90 backdrop-blur-md text-white z-50">
        {/* Mariposas girando */}
        <motion.div
          className="relative w-40 h-40 flex items-center justify-center"
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 6, ease: "linear" }}
        >
          <motion.span
            className="absolute text-4xl"
            style={{ top: "0%", left: "50%", transform: "translateX(-50%)" }}
          >
            🦋
          </motion.span>
          <motion.span
            className="absolute text-4xl"
            style={{ bottom: "0%", left: "50%", transform: "translateX(-50%) rotate(180deg)" }}
          >
            🦋
          </motion.span>
          <motion.span
            className="absolute text-4xl"
            style={{ left: "0%", top: "50%", transform: "translateY(-50%) rotate(90deg)" }}
          >
            🦋
          </motion.span>
          <motion.span
            className="absolute text-4xl"
            style={{ right: "0%", top: "50%", transform: "translateY(-50%) rotate(-90deg)" }}
          >
            🦋
          </motion.span>
        </motion.div>

        {/* Texto animado */}
        <p className="mt-6 text-lg text-center text-pink-300 font-light tracking-wide">
          Nuestros más lindos recuerdos están cargando{dots}
        </p>
      </div>
    );
  }

  // Pantalla principal del álbum
  return (
    <div className="min-h-screen bg-[#0b1220] text-white p-4 sm:p-6">
      <motion.h1
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.8,
          type: "spring",
          damping: 15,
        }}
        className="text-2xl sm:text-3xl font-semibold mb-6 text-center"
      >
        Nuestro Álbum 💕
      </motion.h1>

      <BentoGrid>
        <BentoCard
          id="card-1"
          title="Donde Todo Empezó..."
          videoUrl="https://res.cloudinary.com/dmyur4mrr/video/upload/v1759959607/Adobe_Express_-_1752a6b9-2c62-4f79-80bd-a4692122b840_k2i4lx_eaiub8.mp4"
          span="lg:col-span-12"
        />
        <BentoCard
          id="card-2"
          title="Soy Más de Invierno, Solo Amo la Playa Si Estás Tú"
          img="https://res.cloudinary.com/dmyur4mrr/image/upload/v1759949296/IMG_6656_zggerg.jpg"
          span="lg:col-span-6"
        />
        <BentoCard
          id="card-3"
          title="Los Amores de Mi Vida"
          img="https://res.cloudinary.com/dmyur4mrr/image/upload/v1759949124/IMG_4030_w6hon5.jpg"
          span="lg:col-span-6"
        />
        <BentoCard
          title="La Mujer Más Sexi del Planeta"
          img="https://res.cloudinary.com/dmyur4mrr/image/upload/v1759948567/IMG_6650_d17zoy.jpg"
          span="lg:col-span-4"
        />
        <BentoCard
          id="card-4"
          title="Burgas y a Ti, Lo Único que Necesito"
          img="https://res.cloudinary.com/dmyur4mrr/image/upload/v1759949114/IMG_2496_blastj.jpg"
          span="lg:col-span-4"
        />
        <BentoCard
          id="card-5"
          title="Salir Contigo es Único"
          img="https://res.cloudinary.com/dmyur4mrr/image/upload/v1759949108/IMG_1408_qekl0y.jpg"
          span="lg:col-span-4"
        />
        <BentoCard
          id="card-6"
          title="Las Jodas Solo Son Lindas Si Estás Tú"
          videoUrl="https://res.cloudinary.com/dmyur4mrr/video/upload/v1759948566/e53ffa4adb6c4788b6252c8181e1726c_zidrj0.mp4"
          span="lg:col-span-7"
        />
        <BentoCard
          id="card-7"
          title="Primer Despedida"
          img="https://res.cloudinary.com/dmyur4mrr/image/upload/v1759949118/IMG_2891_hcta2h.jpg"
          span="lg:col-span-5"
        />
        <BentoCard
          id="card-8"
          title="Donut City, Nuestro Lugar"
          img="https://res.cloudinary.com/dmyur4mrr/image/upload/v1759948563/IMG_4504_fwuf5b.jpg"
          span="lg:col-span-5"
        />
        <BentoCard
          id="card-9"
          title="Donut City, Nuestro Lugar"
          img="https://res.cloudinary.com/dmyur4mrr/image/upload/v1759949266/6fe4e804-0eb0-46f5-8fec-21850633d871_okawmu.jpg"
          span="lg:col-span-7"
        />
      </BentoGrid>
    </div>
  );
}
