// src/components/BentoCard.jsx
import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import ModalComentario from "./ModalComentario";

export default function BentoCard({ id, img, title, span = "", videoUrl = "" }) {
  const [isMuted, setIsMuted] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const isVideo = !!videoUrl;

  const toggleMute = (e) => {
    e.stopPropagation();
    setIsMuted((prev) => !prev);
  };

  const handleCardClick = () => setIsModalOpen(true);

  return (
    <>
      {/* CARD */}
      <div
        onClick={handleCardClick}
        className={`relative overflow-hidden rounded-2xl ${span}
          bg-neutral-800/40 border border-white/10 shadow
          transform transition-all duration-500 ease-out
          hover:scale-[1.03] hover:shadow-xl hover:shadow-pink-900/20
          hover:border-pink-700/50 animate-fadeUp cursor-pointer`}
      >
        {isVideo ? (
          <div className="relative w-full h-full">
            <video
              src={videoUrl}
              muted={isMuted}
              autoPlay
              loop
              playsInline
              className="w-full h-full object-contain md:object-cover transition-transform duration-500 ease-out hover:scale-105"
            />
            <button
              onClick={toggleMute}
              className="absolute top-2 right-2 bg-black/50 text-white text-xs sm:text-sm p-2 rounded-full z-10"
            >
              {isMuted ? "🔇" : "🔊"}
            </button>
          </div>
        ) : img ? (
          <img
            src={img}
            alt={title || "foto"}
            className="w-full h-auto md:h-full object-contain md:object-cover transition-transform duration-500 ease-out hover:scale-105"
            loading="lazy"
            draggable={false}
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-fuchsia-500 to-violet-600" />
        )}
        {title && (
          <div className="absolute inset-x-0 bottom-0 p-3 text-white/95 bg-gradient-to-t from-black/60 to-transparent text-xs sm:text-sm backdrop-blur-[1px]">
            {title}
          </div>
        )}
      </div>

      {/* MODAL con AnimatePresence */}
      <AnimatePresence>
        {isModalOpen && (
          <ModalComentario
            title={title}
            onClose={() => setIsModalOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
}