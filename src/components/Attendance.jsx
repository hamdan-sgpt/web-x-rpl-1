import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion"; 
import { FaWhatsapp, FaFileUpload, FaInfoCircle, FaLock, FaUnlock } from "react-icons/fa";

const Attendance = () => {
  // --- SETTING PASSWORD DISINI ---
  const PASSWORD_KELAS = "130310"; // Ganti kode ini sesuka hati
  // -----------------------------

  const [isUnlocked, setIsUnlocked] = useState(false);
  const [inputPin, setInputPin] = useState("");
  const [error, setError] = useState(false);

  // Cek apakah user pernah login sebelumnya (disimpan di browser)
  useEffect(() => {
    const status = localStorage.getItem("login_status");
    if (status === "unlocked") {
      setIsUnlocked(true);
    }
  }, []);

  // Fungsi Cek Password
  const handleLogin = (e) => {
    e.preventDefault();
    if (inputPin === PASSWORD_KELAS) {
      setIsUnlocked(true);
      localStorage.setItem("login_status", "unlocked"); // Simpan status login
      setError(false);
    } else {
      setError(true);
      // Goyang tombol kalau salah
      setTimeout(() => setError(false), 500);
    }
  };

  // --- STATE FORM ABSEN ---
  const [name, setName] = useState("");
  const [status, setStatus] = useState("Hadir");
  const [message, setMessage] = useState("");
  const [hasSurat, setHasSurat] = useState(false); 

  const handleSubmit = (e) => {
    e.preventDefault();

    if (status === "Sakit" && !hasSurat) {
      alert("Wajib menyertakan bukti surat sakit!");
      return;
    }

    const nomorWA = "6281234567890"; // GANTI NOMOR GURU DISINI

    let tambahanPesan = "";
    if (status === "Sakit") {
      tambahanPesan = `📸 *Bukti Surat Sakit:* (Foto akan saya kirim menyusul setelah pesan ini)`;
    } else {
      tambahanPesan = `📝 *Keterangan:* ${message || "-"}`;
    }

    const text = `Assalamualaikum Pak Rofik, saya ${name} dari kelas X Rpl 1%0A%0A` +
                 `Izin melaporkan kehadiran:%0A` +
                 `--------------------------------%0A` +
                 `👤 *Nama:* ${name}%0A` +
                 `📊 *Status:* ${status}%0A` +
                 `${tambahanPesan}`;

    window.open(`https://wa.me/${nomorWA}?text=${text}`, '_blank');
    
    // Reset Form
    setName("");
    setMessage("");
    setHasSurat(false);
  };

  return (
    <section 
      id="attendance" 
      style={{ 
        padding: '6rem 2rem', 
        background: '#0f172a', 
        display: 'flex', 
        justifyContent: 'center',
        position: 'relative',
        minHeight: '600px', // Tinggi minimal biar pas layoutnya
        alignItems: 'center'
      }}
    >
      <div style={{
        position: 'absolute', width: '300px', height: '300px',
        background: isUnlocked ? 'rgba(34, 197, 94, 0.15)' : 'rgba(239, 68, 68, 0.15)', // Hijau kalau login, Merah kalau terkunci
        filter: 'blur(120px)', borderRadius: '50%', zIndex: 0
      }}></div>

      <AnimatePresence mode="wait">
        
        {/* TAMPILAN 1: LOCK SCREEN (MUNCUL KALAU BELUM LOGIN) */}
        {!isUnlocked ? (
          <motion.div 
            key="lock-screen"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9, y: -20 }}
            style={{
              zIndex: 1,
              background: 'rgba(30, 41, 59, 0.8)',
              padding: '3rem',
              borderRadius: '24px',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(20px)',
              maxWidth: '400px',
              width: '100%',
              textAlign: 'center',
              boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3)'
            }}
          >
            <div style={{ marginBottom: '1.5rem', display: 'inline-block', padding: '20px', background: 'rgba(239, 68, 68, 0.1)', borderRadius: '50%' }}>
              <FaLock size={40} color="#ef4444" />
            </div>
            
            <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', color: 'white', marginBottom: '0.5rem' }}>
              Area Terbatas
            </h2>
            <p style={{ color: '#94a3b8', marginBottom: '2rem' }}>
              Masukkan Kode Akses Kelas untuk mengisi absen.
            </p>

            <form onSubmit={handleLogin}>
              <input 
                type="password" 
                placeholder="Kode Akses..." 
                value={inputPin}
                onChange={(e) => setInputPin(e.target.value)}
                style={{ 
                  width: '100%', padding: '14px', borderRadius: '12px', 
                  border: error ? '1px solid #ef4444' : '1px solid #334155', 
                  background: '#0f172a', color: 'white', outline: 'none',
                  textAlign: 'center', fontSize: '1.2rem', letterSpacing: '5px',
                  marginBottom: '1rem'
                }} 
              />
              
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                animate={error ? { x: [-10, 10, -10, 10, 0] } : {}} // Efek getar kalau salah
                type="submit"
                style={{ 
                  width: '100%',
                  background: '#6366f1', 
                  color: 'white', padding: '14px', border: 'none', borderRadius: '12px', 
                  fontSize: '1rem', fontWeight: 'bold', cursor: 'pointer'
                }}
              >
                Buka Akses 🔓
              </motion.button>
            </form>
          </motion.div>
        ) : (

        // TAMPILAN 2: FORM ABSENSI (MUNCUL SETELAH LOGIN)
          <motion.div 
            key="form-screen"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            style={{
              zIndex: 1,
              background: 'rgba(30, 41, 59, 0.7)',
              padding: '3rem',
              borderRadius: '24px',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(20px)',
              maxWidth: '500px',
              width: '100%',
              boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3)'
            }}
          >
             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h2 style={{ fontSize: '2rem', fontWeight: '800', color: 'white' }}>
                  Lapor <span style={{ color: status === 'Sakit' ? '#ef4444' : '#6366f1' }}>Pak Rofik</span>
                </h2>
                <button 
                  onClick={() => {
                    localStorage.removeItem("login_status");
                    setIsUnlocked(false);
                  }}
                  title="Logout"
                  style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: '#64748b' }}
                >
                  <FaLock />
                </button>
             </div>

            <p style={{ color: '#94a3b8', marginBottom: '2rem' }}>
              {status === 'Sakit' ? 'Jangan lupa lampirkan foto surat dokter!' : 'Isi form kehadiran dengan jujur.'}
            </p>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
              
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: '#cbd5e1', fontSize: '0.9rem', fontWeight: '600' }}>Nama Lengkap</label>
                <input 
                  required type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Nama kamu..." 
                  style={{ width: '100%', padding: '14px', borderRadius: '12px', border: '1px solid #334155', background: '#0f172a', color: 'white', outline: 'none' }} 
                />
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: '#cbd5e1', fontSize: '0.9rem', fontWeight: '600' }}>Status</label>
                <select 
                  value={status} onChange={(e) => setStatus(e.target.value)}
                  style={{ width: '100%', padding: '14px', borderRadius: '12px', border: '1px solid #334155', background: '#0f172a', color: 'white', outline: 'none', cursor: 'pointer' }}
                >
                  <option value="Hadir">✅ Hadir</option>
                  <option value="Sakit">🤒 Sakit</option>
                  <option value="Izin">📩 Izin</option>
                  <option value="Telat">🏃 Telat</option>
                </select>
              </div>

              {/* AREA KHUSUS JIKA SAKIT */}
              <AnimatePresence>
                {status === "Sakit" && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    style={{ overflow: 'hidden' }}
                  >
                    <div style={{ background: 'rgba(239, 68, 68, 0.1)', padding: '1rem', borderRadius: '12px', border: '1px dashed #ef4444' }}>
                      <label style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#fca5a5', marginBottom: '0.5rem', fontWeight: 'bold' }}>
                        <FaFileUpload /> Upload Bukti Surat
                      </label>
                      <input 
                        type="file" accept="image/*" onChange={(e) => setHasSurat(e.target.files.length > 0)}
                        style={{ color: 'white', fontSize: '0.9rem' }} 
                      />
                      <div style={{ display: 'flex', gap: '10px', marginTop: '10px', fontSize: '0.8rem', color: '#cbd5e1', alignItems: 'start' }}>
                        <FaInfoCircle style={{ flexShrink: 0, marginTop: '3px', color: '#60a5fa' }} />
                        <span>Pilih foto surat di sini. Nanti <b>kirim manual di WA</b> ya.</span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {status !== "Sakit" && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', color: '#cbd5e1', fontSize: '0.9rem', fontWeight: '600' }}>Keterangan</label>
                  <textarea 
                    rows="3" value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Keterangan..." 
                    style={{ width: '100%', padding: '14px', borderRadius: '12px', border: '1px solid #334155', background: '#0f172a', color: 'white', outline: 'none' }} 
                  />
                </motion.div>
              )}

              <motion.button 
                whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} type="submit"
                style={{ 
                  marginTop: '1rem',
                  background: status === 'Sakit' ? 'linear-gradient(to right, #ef4444, #b91c1c)' : 'linear-gradient(to right, #22c55e, #16a34a)', 
                  color: 'white', padding: '16px', border: 'none', borderRadius: '12px', fontSize: '1rem', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px'
                }}
              >
                <FaWhatsapp size={20} /> {status === 'Sakit' ? 'Kirim Surat Dokter' : 'Lapor Pak Rofik'}
              </motion.button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Attendance;