import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section className="hero-section">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="glass-panel"
        style={{ padding: '3rem', textAlign: 'center' }}
      >
        <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem', fontWeight: 800 }}>
          <span className="title-gradient">P</span> vs <span style={{ color: 'var(--color-np)' }}>NP</span>
        </h1>
        
        <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', maxWidth: '800px', margin: '0 auto 2rem' }}>
          The greatest unsolved problem in computer science. 
          If finding a solution is hard, is checking the solution also hard?
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginTop: '3rem' }}>
          <div style={{ textAlign: 'left' }}>
            <h3 className="p-text" style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>P (Polynomial)</h3>
            <p style={{ lineHeight: '1.6' }}>
              Problems that computers can solve <strong>quickly</strong>. As the input grows, the time taken grows reasonably (e.g., sorting a list).
            </p>
          </div>
          
          <div style={{ textAlign: 'left' }}>
            <h3 className="np-text" style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>NP (Expon. / Hard)</h3>
            <p style={{ lineHeight: '1.6' }}>
              Problems where a solution can be <strong>verified quickly</strong>, but finding it might take billions of years (e.g., perfect travel route).
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
