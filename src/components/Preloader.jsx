import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const Preloader = ({ onFinish }) => {
  const [text, setText] = useState("Initializing...");

  useEffect(() => {
    // Simulasi loading teks ala hacker
    const texts = ["Connect to Server...", "Loading Assets...", "Fetching Data...", "Welcome to X RPL 1"];
    let i = 0;
    
    const interval = setInterval(() => {
      setText(texts[i]);
      i++;
      if (i >= texts.length) clearInterval(interval);
    }, 800); // Ganti teks setiap 0.8 detik

    // Selesai loading setelah 3.5 detik
    const timeout = setTimeout(() => {
      onFinish();
    }, 3500);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [onFinish]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -50 }} // Efek hilang ke atas
      transition={{ duration: 0.5 }}
      style={{
        position: 'fixed', top: 0, left: 0, width: '100%', height: '100vh',
        background: '#0f172a', zIndex: 9999, display: 'flex', flexDirection: 'column',
        justifyContent: 'center', alignItems: 'center', color: 'white'
      }}
    >
      {/* Animasi Spinner Muter */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        style={{
          width: '50px', height: '50px', border: '5px solid rgba(255,255,255,0.1)',
          borderTop: '5px solid #6366f1', borderRadius: '50%', marginBottom: '20px'
        }}
      />
      
      {/* Teks Berubah-ubah */}
      <motion.h2
        key={text} // Kunci biar animasi ulang tiap ganti teks
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        style={{ fontSize: '1.2rem', letterSpacing: '2px', fontFamily: 'monospace' }}
      >
        {text}
      </motion.h2>
    </motion.div>
  );
};

export default Preloader;