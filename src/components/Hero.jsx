import { motion } from "framer-motion";
import Typewriter from "typewriter-effect";

const Hero = () => {
  return (
    <section style={{ 
      height: '100vh', 
      width: '100vw', 
      display: 'flex', 
      flexDirection: 'column', 
      justifyContent: 'center', 
      alignItems: 'center',
      position: 'relative',
      overflow: 'hidden',
      // --- BAGIAN INI YANG BIKIN BAGUS ---
      // Foto dijadikan background dengan lapisan gradasi di atasnya
      backgroundImage: `linear-gradient(to bottom, rgba(15, 23, 42, 0.6), rgba(15, 23, 42, 1)), url('/fotokelas.jpg')`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      // ------------------------------------
    }}>
      
      <div style={{ zIndex: 10, textAlign: 'center', padding: '0 20px' }}>
        {/* Kotak Kaca di belakang teks biar makin pop-up */}
        <div style={{
            background: 'rgba(255, 255, 255, 0.05)',
            backdropFilter: 'blur(10px)',
            padding: '3rem',
            borderRadius: '30px',
            border: '1px solid rgba(255,255,255,0.1)',
            boxShadow: '0 20px 40px rgba(0,0,0,0.3)'
        }}>
            <h2 style={{ fontSize: '1.5rem', letterSpacing: '5px', color: '#94a3b8', marginBottom: '10px', textTransform: 'uppercase' }}>
            Official Class Site
            </h2>
            
            <h1 style={{ 
            fontSize: 'clamp(3rem, 6vw, 6rem)', 
            fontWeight: '900', 
            color: 'white',
            marginBottom: '1rem',
            textShadow: '0 0 20px rgba(99, 102, 241, 0.5)'
            }}>
            X RPL 1
            </h1>

            <div style={{ fontSize: '1.8rem', color: '#a855f7', fontWeight: 'bold', height: '50px', marginBottom: '2rem' }}>
            <Typewriter
                options={{
                strings: ['Our Class, Our Family.', 'We Code Future.', 'Solidarity Forever.'],
                autoStart: true,
                loop: true,
                delay: 75,
                }}
            />
            </div>

            <motion.button
            whileHover={{ scale: 1.05, background: '#6366f1' }}
            onClick={() => document.getElementById('jadwal').scrollIntoView({ behavior: 'smooth' })}
            style={{
                padding: '15px 50px',
                fontSize: '1.1rem',
                background: 'rgba(99, 102, 241, 0.8)',
                border: 'none',
                color: 'white',
                borderRadius: '50px',
                cursor: 'pointer',
                fontWeight: 'bold',
                transition: '0.3s'
            }}
            >
            Jelajahi Kelas 🚀
            </motion.button>
        </div>
      </div>
    </section>
  );
};

export default Hero;