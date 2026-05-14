import { motion } from "framer-motion";

const FloatingBackground = () => {
  // Posisi acak buat bola-bolanya
  const shapes = [
    { color: "#6366f1", top: "10%", left: "10%", delay: 0 },
    { color: "#a855f7", top: "70%", left: "80%", delay: 2 },
    { color: "#ec4899", top: "40%", left: "30%", delay: 4 },
    { color: "#06b6d4", top: "80%", left: "10%", delay: 1 },
    { color: "#22c55e", top: "20%", left: "90%", delay: 3 },
  ];

  return (
    <div style={{
      position: "fixed", top: 0, left: 0, width: "100%", height: "100%",
      overflow: "hidden", zIndex: -1, pointerEvents: "none" // Penting: biar gak ngehalangin tombol
    }}>
      {shapes.map((shape, index) => (
        <motion.div
          key={index}
          animate={{
            y: [0, -50, 0], // Gerak naik turun
            x: [0, 30, 0],  // Gerak kanan kiri
            scale: [1, 1.2, 1], // Membesar mengecil
            opacity: [0.3, 0.6, 0.3] // Kedip-kedip
          }}
          transition={{
            duration: 10 + index * 2, // Durasi beda-beda biar natural
            repeat: Infinity,
            ease: "easeInOut",
            delay: shape.delay
          }}
          style={{
            position: "absolute",
            top: shape.top,
            left: shape.left,
            width: "30vw", // Ukuran besar
            height: "30vw",
            background: shape.color,
            borderRadius: "50%",
            filter: "blur(80px)", // Efek blur biar kayak asap/cahaya
            opacity: 0.4
          }}
        />
      ))}
    </div>
  );
};

export default FloatingBackground;