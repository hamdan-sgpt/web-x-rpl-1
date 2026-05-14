import { motion } from "framer-motion";

const LivingBackground = () => {
  return (
    <div style={{
      position: "fixed",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      overflow: "hidden",
      zIndex: -1, 
      background: "#0f172a"
    }}>
      {/* Overlay Gelap (Biar tulisan terbaca) */}
      <div style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        background: "rgba(15, 23, 42, 0.4)", 
        zIndex: 2
      }}></div>

      {/* Animasi Foto Gerak */}
      <motion.div
        initial={{ scale: 1 }}
        animate={{ 
          scale: [1, 1.1, 1], 
          x: [0, -20, 0],     
        }}
        transition={{ 
          duration: 20,       
          repeat: Infinity,   
          ease: "easeInOut" 
        }}
        style={{
          width: "100%",
          height: "100%",
          backgroundImage: "url('/fotokelas.jpeg')", 
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}  
      />
    </div>
  );
};

export default LivingBackground;