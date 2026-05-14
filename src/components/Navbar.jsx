import { useState, useEffect } from "react";
import { FaSchool, FaBars, FaTimes } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false); // Status menu HP (Buka/Tutup)

  // Cek scroll buat ubah warna navbar
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Fungsi scroll halus
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsOpen(false); // Tutup menu otomatis setelah diklik
    }
  };

  return (
    <nav style={{ 
      display: 'flex', justifyContent: 'space-between', alignItems: 'center', 
      padding: '1.5rem 2rem', position: 'fixed', width: '100%', top: 0, zIndex: 100, 
      background: scrolled || isOpen ? 'rgba(15, 23, 42, 0.95)' : 'transparent',
      backdropFilter: scrolled || isOpen ? 'blur(10px)' : 'none',
      borderBottom: scrolled ? '1px solid rgba(255,255,255,0.1)' : 'none',
      transition: '0.3s'
    }}>
      
      {/* LOGO KELAS */}
      <div onClick={() => scrollToSection('home')} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1.5rem', fontWeight: 'bold', cursor: 'pointer', zIndex: 102 }}>
        <FaSchool style={{ color: '#6366f1' }} />
        <span>X <span style={{ color: '#8b5cf6' }}>RPL 1</span></span>
      </div>

      {/* TOMBOL BURGER (HANYA MUNCUL DI HP) */}
      <div className="mobile-toggle" onClick={() => setIsOpen(!isOpen)} style={{ fontSize: '1.8rem', cursor: 'pointer', zIndex: 102 }}>
        {isOpen ? <FaTimes /> : <FaBars />}
      </div>

      {/* MENU DESKTOP (HILANG DI HP) */}
      <ul className="desktop-menu" style={{ display: 'flex', gap: '2rem', listStyle: 'none', cursor: 'pointer' }}>
        <li onClick={() => scrollToSection('home')}>Home</li>
        <li onClick={() => scrollToSection('jadwal')}>Jadwal</li>
        <li onClick={() => scrollToSection('anggota')} style={{color: '#fbbf24'}}>Wali Kelas</li>
        <li onClick={() => scrollToSection('gallery')}>Galeri</li>
        <li onClick={() => scrollToSection('attendance')}>Absen</li>
      </ul>

      {/* MENU MOBILE (MUNCUL PAS DIKLIK) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            style={{
              position: 'absolute', top: '100%', left: 0, width: '100%',
              background: 'rgba(15, 23, 42, 0.98)', borderBottom: '1px solid rgba(255,255,255,0.1)',
              padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem', alignItems: 'center',
              boxShadow: '0 10px 30px rgba(0,0,0,0.5)'
            }}
          >
            <span onClick={() => scrollToSection('home')} style={{ fontSize: '1.2rem' }}>Home</span>
            <span onClick={() => scrollToSection('jadwal')} style={{ fontSize: '1.2rem' }}>Jadwal</span>
            <span onClick={() => scrollToSection('anggota')} style={{ fontSize: '1.2rem', color: '#fbbf24' }}>Wali Kelas & Anggota</span>
            <span onClick={() => scrollToSection('gallery')} style={{ fontSize: '1.2rem' }}>Galeri</span>
            <span onClick={() => scrollToSection('attendance')} style={{ fontSize: '1.2rem', background: '#6366f1', padding: '10px 30px', borderRadius: '20px' }}>Absen Sekarang</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CSS KHUSUS RESPONSIF */}
      <style>{`
        /* Tampilan Desktop: Sembunyikan Tombol Burger */
        .mobile-toggle { display: none; }

        /* Tampilan HP (Max 768px): Sembunyikan Menu Desktop, Munculkan Burger */
        @media (max-width: 768px) {
          .desktop-menu { display: none !important; }
          .mobile-toggle { display: block; }
          nav { padding: 1rem 1.5rem !important; } /* Padding lebih kecil di HP */
        }
      `}</style>
    </nav>
  );
};

export default Navbar;