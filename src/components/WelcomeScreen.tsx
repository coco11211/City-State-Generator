import { motion } from 'framer-motion';

interface WelcomeScreenProps {
  onGenerateNew: () => void;
  isGenerating: boolean;
}

export default function WelcomeScreen({ onGenerateNew, isGenerating }: WelcomeScreenProps) {
  return (
    <div style={{
      width: '100%',
      height: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'radial-gradient(ellipse at center, rgba(59, 130, 246, 0.1) 0%, transparent 70%)',
    }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={{
          textAlign: 'center',
          maxWidth: '600px',
          padding: '40px',
        }}
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
          style={{
            fontSize: '80px',
            marginBottom: '24px',
          }}
        >
          🏙️
        </motion.div>

        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          style={{
            fontSize: '48px',
            fontWeight: 800,
            marginBottom: '16px',
            background: 'linear-gradient(135deg, var(--accent-blue), var(--accent-purple))',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          City State Generator
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          style={{
            fontSize: '18px',
            color: 'var(--text-secondary)',
            marginBottom: '40px',
            lineHeight: '1.6',
          }}
        >
          Generate procedural cities with realistic laws, economies, crime systems, and governance.
          Each city is unique with its own story to tell.
        </motion.p>

        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          onClick={onGenerateNew}
          disabled={isGenerating}
          whileHover={{ scale: isGenerating ? 1 : 1.05 }}
          whileTap={{ scale: isGenerating ? 1 : 0.95 }}
          style={{
            padding: '18px 48px',
            background: isGenerating
              ? 'var(--bg-elevated)'
              : 'linear-gradient(135deg, var(--accent-blue), var(--accent-purple))',
            color: 'white',
            border: 'none',
            borderRadius: 'var(--radius-lg)',
            fontSize: '16px',
            fontWeight: 700,
            cursor: isGenerating ? 'not-allowed' : 'pointer',
            boxShadow: isGenerating ? 'none' : '0 10px 40px rgba(59, 130, 246, 0.3)',
            transition: 'all var(--transition-base)',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '12px',
          }}
        >
          {isGenerating ? (
            <>
              <span style={{
                width: '20px',
                height: '20px',
                border: '3px solid white',
                borderTopColor: 'transparent',
                borderRadius: '50%',
                animation: 'spin 0.6s linear infinite',
              }} />
              Generating City...
            </>
          ) : (
            <>✨ Generate Your First City</>
          )}
        </motion.button>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          style={{
            marginTop: '64px',
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '24px',
          }}
        >
          {[
            { icon: '⚖️', label: 'Governance' },
            { icon: '💰', label: 'Economy' },
            { icon: '🚔', label: 'Crime' },
            { icon: '📜', label: 'Laws' },
          ].map((feature, i) => (
            <motion.div
              key={feature.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 + i * 0.1 }}
              style={{
                padding: '16px',
                background: 'var(--bg-secondary)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-md)',
                textAlign: 'center',
              }}
            >
              <div style={{ fontSize: '32px', marginBottom: '8px' }}>{feature.icon}</div>
              <div style={{
                fontSize: '12px',
                color: 'var(--text-secondary)',
                fontWeight: 600,
              }}>
                {feature.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      <style>
        {`
          @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
        `}
      </style>
    </div>
  );
}
