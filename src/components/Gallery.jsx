import { motion } from "framer-motion";

const photos = [
  { id: 1, title: "Class Meeting", desc: "Juara 1 Futsal" },
  { id: 2, title: "Study Tour", desc: "Kenangan di Bali" },
  { id: 3, title: "Ujian Praktek", desc: "Coding semalaman" },
];

const Gallery = () => {
  return (
    <div className="container" style={{ padding: '4rem 0' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '3rem', fontSize: '2.5rem' }}>
        Galeri <span className="gradient-text">Kenangan</span>
      </h2>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        {photos.map((photo, index) => (
          <motion.div 
            key={photo.id}
            className="glass-card"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.2 }}
            viewport={{ once: true }}
          >
            <div style={{ height: '200px', background: '#334155', borderRadius: '8px', marginBottom: '1rem' }}>
              {/* Ganti div ini dengan <img src="..." /> nanti */}
            </div>
            <h3>{photo.title}</h3>
            <p style={{ color: '#94a3b8' }}>{photo.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Gallery;