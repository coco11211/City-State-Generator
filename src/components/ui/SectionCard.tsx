import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface SectionCardProps {
  title: string;
  children: ReactNode;
  delay?: number;
}

export default function SectionCard({ title, children, delay = 0 }: SectionCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      style={{
        padding: '28px',
        background: 'var(--bg-secondary)',
        border: '1px solid var(--border-subtle)',
        borderRadius: 'var(--radius-lg)',
      }}
    >
      <h3 style={{
        fontSize: '18px',
        fontWeight: 700,
        marginBottom: '20px',
        color: 'var(--text-primary)',
      }}>
        {title}
      </h3>
      {children}
    </motion.div>
  );
}
