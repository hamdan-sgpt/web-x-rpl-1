import { motion } from "framer-motion";
import { FaBook, FaRunning, FaCode, FaGamepad, FaCoffee } from "react-icons/fa";

const days = [
  { day: "Senin", mapel: ["Upacara", "IPAS", "B Indo", "Senbud", "B Inggris", "B Jawa"], icon: <FaBook /> },
  { day: "Selasa", mapel: ["Sejarah", "Inggris", "IPAS", "MAT"], icon: <FaRunning /> },
  { day: "Rabu", mapel: ["Full Produktif Coding", "PKK"], icon: <FaCode /> },
  { day: "Kamis", mapel: ["Agama", "Jawa", "BK", "MTK Lanjut"], icon: <FaGamepad /> },
  { day: "Jumat", mapel: ["Senam", "Ngaji", "Pulang Cepet"], icon: <FaCoffee /> },
];

const Jadwal = () => {
  return (
    <section 
      id="jadwal" 
      style={{ 
        padding: '5rem 2rem', 
        background: '#020617', 
        scrollMarginTop: '50px' 
      }}
    >
      <h2 style={{ textAlign: 'center', fontSize: '3rem', fontWeight: '800', marginBottom: '3rem', color: 'white' }}>
        Weekly <span style={{ color: '#6366f1' }}>Schedule</span>
      </h2>

      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '2rem' }}>
        {days.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            viewport={{ once: true }}
            whileHover={{ y: -10, borderColor: '#6366f1' }} // Cuma naik dikit, ringan!
            style={{
              background: 'rgba(30, 41, 59, 0.5)', // Kurangi transparansi biar blur gak berat
              padding: '2rem',
              borderRadius: '20px',
              width: '280px',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              // backdropFilter: 'blur(5px)', // HAPUS BLUR BIAR RINGAN
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
              cursor: 'default'
            }}
          >
            <div style={{ fontSize: '3rem', color: '#6366f1', marginBottom: '1rem' }}>
              {item.icon}
            </div>
            <h3 style={{ fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '1rem', color: 'white' }}>
              {item.day}
            </h3>
            <ul style={{ listStyle: 'none', color: '#94a3b8' }}>
              {item.mapel.map((m, i) => (
                <li key={i} style={{ padding: '5px 0', borderBottom: '1px dashed rgba(255,255,255,0.1)' }}>{m}</li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Jadwal;