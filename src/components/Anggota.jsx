import { motion } from "framer-motion";
import { FaWhatsapp, FaInstagram, FaUserTie } from "react-icons/fa";

const Anggota = () => {
  
  // --- 1. DATA WALI KELAS (HANYA 1 ORANG) ---
  const waliKelas = {
    nama: "Bapak Rofik, S.Kom",
    role: "Wali Kelas",
    img: "/guru.jpg", // Pastikan ada foto guru.jpg di folder public
    no: "628123456789",
    ig: "@pakrofik",
    quote: "Jadilah programmer yang berakhlak mulia."
  };

  // --- 2. DATA SISWA (36 ORANG - EDIT MANUAL DI SINI) ---
  const members = [
    // --- PENGURUS KELAS ---
    { id: 1, nama: "Ahmad Zaky", role: "Ketua Kelas", img: "/zaky.jpg", no: "628123456789", ig: "@zaky", quote: "Siap 86!" },
    { id: 2, nama: "Budi Santoso", role: "Wakil Ketua", img: "/budi.jpg", no: "628123456789", ig: "@budi", quote: "Gas teros." },
    { id: 3, nama: "Citra Lestari", role: "Sekretaris - 1", img: "", no: "628123456789", ig: "@citra", quote: "Catatan lengkap." },
    { id: 3, nama: "Citra Lestari", role: "Sekretaris - 2", img: "", no: "628123456789", ig: "@citra", quote: "Catatan lengkap." },
    { id: 4, nama: "Dedi Corbuzier", role: "Bendahara - 1", img: "", no: "628123456789", ig: "@dedi", quote: "Bayar kas woy." },
    { id: 4, nama: "Dedi Corbuzier", role: "Bendahara - 2", img: "", no: "628123456789", ig: "@dedi", quote: "Bayar kas woy." },

    // --- SISWA LAINNYA (ABSEN 5 - 36) ---
    // Ganti "Nama Siswa X" dengan nama temanmu
    { id: 5, nama: "Eka Saputra", role: "Siswa", img: "", no: "628123456789", ig: "@eka", quote: "RPL Jaya." },
    { id: 6, nama: "Fajar Nugraha", role: "Siswa", img: "", no: "628123456789", ig: "@fajar", quote: "Coding is life." },
    { id: 7, nama: "Gita Gutawa", role: "Siswa", img: "", no: "628123456789", ig: "@gita", quote: "Semangat!" },
    { id: 8, nama: "Hendra Setiawan", role: "Siswa", img: "", no: "628123456789", ig: "@hendra", quote: "Login bang." },
    { id: 9, nama: "Indah Permatasari", role: "Siswa", img: "", no: "628123456789", ig: "@indah", quote: "No bug no life." },
    { id: 10, nama: "Joko Anwar", role: "Siswa", img: "", no: "628123456789", ig: "@joko", quote: "Sineas muda." },

    { id: 11, nama: "Kartika Putri", role: "Siswa", img: "", no: "628123456789", ig: "@kartika", quote: "Belajar terus." },
    { id: 12, nama: "Lukman Hakim", role: "Siswa", img: "", no: "628123456789", ig: "@lukman", quote: "Santuy gaming." },
    { id: 13, nama: "Mawar Eva", role: "Siswa", img: "", no: "628123456789", ig: "@mawar", quote: "Cantik & pinter." },
    { id: 14, nama: "Nanda Arsyinta", role: "Siswa", img: "", no: "628123456789", ig: "@nanda", quote: "Makeup artist." },
    { id: 15, nama: "Opick Tomboati", role: "Siswa", img: "", no: "628123456789", ig: "@opick", quote: "Religi." },
    { id: 16, nama: "Putri Delina", role: "Siswa", img: "", no: "628123456789", ig: "@putri", quote: "Sule prikitiew." },

    { id: 17, nama: "Qorygore", role: "Siswa", img: "", no: "628123456789", ig: "@qory", quote: "Bocah kematian." },
    { id: 18, nama: "Raffi Ahmad", role: "Siswa", img: "", no: "628123456789", ig: "@raffi", quote: "Sultan Andara." },
    { id: 19, nama: "Sule Prikitiw", role: "Siswa", img: "", no: "628123456789", ig: "@sule", quote: "Awas kamu ya." },
    { id: 20, nama: "Tulus Hati", role: "Siswa", img: "", no: "628123456789", ig: "@tulus", quote: "Hati-hati di jalan." },
    { id: 21, nama: "Uya Kuya", role: "Siswa", img: "", no: "628123456789", ig: "@uya", quote: "Hipnotis." },
    { id: 22, nama: "Vicky Prasetyo", role: "Siswa", img: "", no: "628123456789", ig: "@vicky", quote: "Kondisisasi." },

    { id: 23, nama: "Wendi Cagur", role: "Siswa", img: "", no: "628123456789", ig: "@wendi", quote: "Anak motor." },
    { id: 24, nama: "Xabiru Oshe", role: "Siswa", img: "", no: "628123456789", ig: "@xabiru", quote: "Selebgram cilik." },
    { id: 25, nama: "Youtuber Gaming", role: "Siswa", img: "", no: "628123456789", ig: "@youtube", quote: "Subscribe bang." },
    { id: 26, nama: "Zainal Abidin", role: "Siswa", img: "", no: "628123456789", ig: "@zainal", quote: "Terakhir absen." },
    { id: 27, nama: "Siswa Tambahan 1", role: "Siswa", img: "", no: "628123456789", ig: "@siswa27", quote: "Masih kosong." },
    { id: 28, nama: "Siswa Tambahan 2", role: "Siswa", img: "", no: "628123456789", ig: "@siswa28", quote: "Masih kosong." },

    { id: 29, nama: "Siswa Tambahan 3", role: "Siswa", img: "", no: "628123456789", ig: "@siswa29", quote: "Masih kosong." },
    { id: 30, nama: "Siswa Tambahan 4", role: "Siswa", img: "", no: "628123456789", ig: "@siswa30", quote: "Masih kosong." },
    { id: 31, nama: "Siswa Tambahan 5", role: "Siswa", img: "", no: "628123456789", ig: "@siswa31", quote: "Masih kosong." },
    { id: 32, nama: "Siswa Tambahan 6", role: "Siswa", img: "", no: "628123456789", ig: "@siswa32", quote: "Masih kosong." },
    { id: 33, nama: "Siswa Tambahan 7", role: "Siswa", img: "", no: "628123456789", ig: "@siswa33", quote: "Masih kosong." },
    { id: 34, nama: "Siswa Tambahan 8", role: "Siswa", img: "", no: "628123456789", ig: "@siswa34", quote: "Masih kosong." },

  ];

  return (
    <section 
      id="anggota" 
      style={{ padding: '6rem 2rem', background: '#0f172a', textAlign: 'center' }}
    >
      <motion.h2 
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '1rem', color: 'white' }}
      >
        Struktur <span style={{ color: '#6366f1' }}>Kelas</span>
      </motion.h2>

      {/* --- KARTU WALI KELAS --- */}
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '4rem' }}>
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          style={{
            background: 'linear-gradient(145deg, #1e293b, #0f172a)',
            padding: '2.5rem',
            borderRadius: '24px',
            border: '2px solid #fbbf24', // Warna Emas
            boxShadow: '0 0 30px rgba(251, 191, 36, 0.2)',
            maxWidth: '350px',
            width: '100%'
          }}
        >
          {/* FOTO GURU */}
          <div style={{ width: '120px', height: '120px', margin: '0 auto 1.5rem', borderRadius: '50%', overflow: 'hidden', border: '4px solid #fbbf24', background: '#334155' }}>
            {waliKelas.img ? (
              <img src={waliKelas.img} alt={waliKelas.nama} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            ) : (
              <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <FaUserTie size={50} color="#fbbf24" />
              </div>
            )}
          </div>
          
          <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'white' }}>{waliKelas.nama}</h3>
          <span style={{ background: '#fbbf24', color: '#000', padding: '4px 12px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 'bold' }}>
            {waliKelas.role} 👑
          </span>
          <p style={{ marginTop: '1rem', color: '#cbd5e1', fontStyle: 'italic' }}>"{waliKelas.quote}"</p>
        </motion.div>
      </div>

      {/* --- GRID SISWA (36 KOTAK) --- */}
      <div style={{ 
        display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', 
        gap: '2rem', maxWidth: '1200px', margin: '0 auto' 
      }}>
        {members.map((member, index) => (
          <motion.div
            key={member.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            viewport={{ once: true }}
            whileHover={{ y: -10 }}
            style={{
              background: 'rgba(30, 41, 59, 0.4)',
              padding: '1.5rem',
              borderRadius: '16px',
              border: '1px solid rgba(255, 255, 255, 0.05)',
              backdropFilter: 'blur(5px)',
              textAlign: 'center'
            }}
          >
            {/* FOTO SISWA */}
            <div style={{ width: '80px', height: '80px', margin: '0 auto 1rem', borderRadius: '50%', overflow: 'hidden', border: '2px solid #6366f1', background: '#1e293b' }}>
              {member.img ? (
                <img src={member.img} alt={member.nama} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              ) : (
                <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <span style={{ fontSize: '2rem', color: '#64748b' }}>?</span>
                </div>
              )}
            </div>

            <h3 style={{ fontSize: '1.1rem', fontWeight: 'bold', color: 'white' }}>{member.nama}</h3>
            <span style={{ 
              fontSize: '0.75rem', padding: '2px 10px', borderRadius: '12px', 
              background: member.role === 'Ketua Kelas' ? '#ef4444' : 'rgba(255,255,255,0.1)',
              color: member.role === 'Ketua Kelas' ? 'white' : '#94a3b8'
            }}>
              {member.role}
            </span>

            {/* TOMBOL WA & IG */}
            <div style={{ marginTop: '1rem', display: 'flex', justifyContent: 'center', gap: '8px' }}>
              <button onClick={() => window.open(`https://wa.me/${member.no}`, '_blank')} style={{ background: '#22c55e', border: 'none', borderRadius: '50%', width: '32px', height: '32px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
                <FaWhatsapp size={14} />
              </button>
              <button onClick={() => window.open(`https://instagram.com/${member.ig.replace('@','')}`, '_blank')} style={{ background: '#ec4899', border: 'none', borderRadius: '50%', width: '32px', height: '32px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
                <FaInstagram size={14} />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Anggota;