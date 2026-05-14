import { useState } from "react";
import { AnimatePresence } from "framer-motion";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Jadwal from "./components/Jadwal1";
import Anggota from "./components/Anggota";
import Gallery from "./components/Gallery";
import Attendance from "./components/Attendance";
import Preloader from "./components/Preloader";
import ScrollToTop from "./components/ScrollToTop";
import LivingBackground from "./components/LivingBackground";

function App() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      <AnimatePresence>
        {loading && <Preloader onFinish={() => setLoading(false)} />}
      </AnimatePresence>

      {!loading && (
        <div style={{ width: '100%', overflowX: 'hidden', position: 'relative' }}>
          
          <LivingBackground /> 
          <ScrollToTop />
          
          <Navbar />
          
          <div id="home"> <Hero /> </div>
          <Jadwal />
          <Anggota />
          <div id="gallery"> <Gallery /> </div>
          <Attendance />
          
          <footer style={{ textAlign: 'center', padding: '3rem', color: '#cbd5e1', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
            <p>&copy; 2026 X RPL 1 &bull; Made by Hamdan</p>
          </footer>
        </div>
      )}
    </>
  );
}

export default App;