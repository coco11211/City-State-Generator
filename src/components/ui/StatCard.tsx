import { motion } from 'framer-motion';

interface StatCardProps {
  title: string;
  value: string;
  subtitle?: string;
  icon: string;
  trend?: 'up' | 'down';
  color: string;
}

export default function StatCard({ title, value, subtitle, icon, trend, color }: StatCardProps) {
  return (
    <motion.div
      whileHover={{ y: -4, boxShadow: 'var(--shadow-xl)' }}
      style={{
        padding: '24px',
        background: 'var(--bg-secondary)',
        border: '1px solid var(--border-subtle)',
        borderRadius: 'var(--radius-lg)',
        position: 'relative',
        overflow: 'hidden',
        transition: 'all var(--transition-base)',
      }}
    >
      <div style={{
        position: 'absolute',
        top: 0,
        right: 0,
        width: '100px',
        height: '100px',
        background: `radial-gradient(circle, ${color}22 0%, transparent 70%)`,
        pointerEvents: 'none',
      }} />

      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: '16px',
      }}>
        <div>
          <div style={{
            fontSize: '13px',
            color: 'var(--text-tertiary)',
            marginBottom: '8px',
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '0.5px',
          }}>
            {title}
          </div>
          <div style={{
            fontSize: '32px',
            fontWeight: 800,
            color: 'var(--text-primary)',
            lineHeight: '1',
          }}>
            {value}
          </div>
        </div>
        <div style={{
          fontSize: '36px',
          opacity: 0.8,
        }}>
          {icon}
        </div>
      </div>

      {(subtitle || trend) && (
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
        }}>
          {trend && (
            <span style={{
              fontSize: '14px',
              color: trend === 'up' ? 'var(--accent-green)' : 'var(--accent-red)',
            }}>
              {trend === 'up' ? '↗' : '↘'}
            </span>
          )}
          {subtitle && (
            <span style={{
              fontSize: '13px',
              color: 'var(--text-secondary)',
            }}>
              {subtitle}
            </span>
          )}
        </div>
      )}
    </motion.div>
  );
}
