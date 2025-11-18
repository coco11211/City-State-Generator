import { motion } from 'framer-motion';

export default function TitleBar() {
  return (
    <motion.div
      initial={{ y: -32 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.3 }}
      style={{
        height: '32px',
        background: 'var(--bg-primary)',
        borderBottom: '1px solid var(--border-subtle)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        WebkitAppRegion: 'drag',
        userSelect: 'none',
        position: 'relative',
        zIndex: 1000,
      }}
    >
      <div style={{
        fontSize: '12px',
        fontWeight: 600,
        letterSpacing: '0.5px',
        color: 'var(--text-secondary)',
      }}>
        CITY STATE GENERATOR
      </div>
    </motion.div>
  );
}
