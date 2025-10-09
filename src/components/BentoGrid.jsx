// src/components/BentoGrid.jsx
import { motion } from "framer-motion";

export default function BentoGrid({ children }) {
  // Variantes para el contenedor
  const containerVariants = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1, // Retraso entre cada card
      }
    }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="
        mx-auto max-w-7xl px-3 sm:px-4
        grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12
        gap-3 sm:gap-4 lg:gap-5
        auto-rows-auto
      "
    >
      {children}
    </motion.div>
  );
}