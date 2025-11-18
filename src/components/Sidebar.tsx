import { motion } from 'framer-motion';
import { useStore } from '../store';

interface SidebarProps {
  onGenerateNew: () => void;
  onSave: () => void;
  isGenerating: boolean;
}

const tabs = [
  { id: 'overview', label: 'Overview', icon: '🏙️' },
  { id: 'governance', label: 'Governance', icon: '⚖️' },
  { id: 'economy', label: 'Economy', icon: '💰' },
  { id: 'crime', label: 'Crime', icon: '🚔' },
  { id: 'laws', label: 'Laws', icon: '📜' },
  { id: 'districts', label: 'Districts', icon: '🗺️' },
];

export default function Sidebar({ onGenerateNew, onSave, isGenerating }: SidebarProps) {
  const { currentCity, activeTab, setActiveTab, savedCities, setCurrentCity } = useStore();

  return (
    <motion.aside
      initial={{ x: -280 }}
      animate={{ x: 0 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      style={{
        width: '280px',
        background: 'var(--bg-secondary)',
        borderRight: '1px solid var(--border-subtle)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
      }}
    >
      {/* Logo & Actions */}
      <div style={{
        padding: '24px 20px',
        borderBottom: '1px solid var(--border-subtle)',
      }}>
        <h1 style={{
          fontSize: '20px',
          fontWeight: 700,
          background: 'linear-gradient(135deg, var(--accent-blue), var(--accent-purple))',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          marginBottom: '20px',
        }}>
          City Generator
        </h1>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <button
            onClick={onGenerateNew}
            disabled={isGenerating}
            style={{
              padding: '12px 16px',
              background: isGenerating ? 'var(--bg-elevated)' : 'var(--accent-blue)',
              color: 'white',
              border: 'none',
              borderRadius: 'var(--radius-md)',
              fontSize: '14px',
              fontWeight: 600,
              cursor: isGenerating ? 'not-allowed' : 'pointer',
              transition: 'all var(--transition-fast)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
            }}
            onMouseEnter={(e) => {
              if (!isGenerating) {
                e.currentTarget.style.background = 'var(--accent-blue-hover)';
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = 'var(--shadow-lg)';
              }
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = isGenerating ? 'var(--bg-elevated)' : 'var(--accent-blue)';
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            {isGenerating ? (
              <>
                <span style={{
                  width: '16px',
                  height: '16px',
                  border: '2px solid white',
                  borderTopColor: 'transparent',
                  borderRadius: '50%',
                  animation: 'spin 0.6s linear infinite',
                }} />
                Generating...
              </>
            ) : (
              <>✨ Generate New City</>
            )}
          </button>

          {currentCity && (
            <button
              onClick={onSave}
              style={{
                padding: '10px 16px',
                background: 'var(--bg-elevated)',
                color: 'var(--text-primary)',
                border: '1px solid var(--border-default)',
                borderRadius: 'var(--radius-md)',
                fontSize: '13px',
                fontWeight: 500,
                cursor: 'pointer',
                transition: 'all var(--transition-fast)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'var(--bg-hover)';
                e.currentTarget.style.borderColor = 'var(--border-strong)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'var(--bg-elevated)';
                e.currentTarget.style.borderColor = 'var(--border-default)';
              }}
            >
              💾 Save City
            </button>
          )}
        </div>
      </div>

      {/* Navigation Tabs */}
      {currentCity && (
        <div style={{
          padding: '16px 12px',
          borderBottom: '1px solid var(--border-subtle)',
        }}>
          <div style={{
            fontSize: '11px',
            fontWeight: 600,
            color: 'var(--text-tertiary)',
            textTransform: 'uppercase',
            letterSpacing: '0.5px',
            marginBottom: '8px',
            padding: '0 8px',
          }}>
            Explore
          </div>
          {tabs.map((tab) => (
            <motion.button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              whileHover={{ x: 4 }}
              whileTap={{ scale: 0.98 }}
              style={{
                width: '100%',
                padding: '12px 16px',
                background: activeTab === tab.id ? 'var(--bg-elevated)' : 'transparent',
                color: activeTab === tab.id ? 'var(--text-primary)' : 'var(--text-secondary)',
                border: 'none',
                borderRadius: 'var(--radius-md)',
                fontSize: '14px',
                fontWeight: activeTab === tab.id ? 600 : 500,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                marginBottom: '4px',
                transition: 'all var(--transition-fast)',
                borderLeft: activeTab === tab.id ? '3px solid var(--accent-blue)' : '3px solid transparent',
              }}
            >
              <span style={{ fontSize: '18px' }}>{tab.icon}</span>
              {tab.label}
            </motion.button>
          ))}
        </div>
      )}

      {/* Saved Cities */}
      {savedCities.length > 0 && (
        <div style={{
          flex: 1,
          overflow: 'auto',
          padding: '16px 12px',
        }}>
          <div style={{
            fontSize: '11px',
            fontWeight: 600,
            color: 'var(--text-tertiary)',
            textTransform: 'uppercase',
            letterSpacing: '0.5px',
            marginBottom: '8px',
            padding: '0 8px',
          }}>
            Saved Cities
          </div>
          {savedCities.map((city) => (
            <motion.button
              key={city.id}
              onClick={() => setCurrentCity(city)}
              whileHover={{ x: 4 }}
              style={{
                width: '100%',
                padding: '12px 16px',
                background: currentCity?.id === city.id ? 'var(--bg-elevated)' : 'transparent',
                color: 'var(--text-primary)',
                border: 'none',
                borderRadius: 'var(--radius-md)',
                fontSize: '13px',
                cursor: 'pointer',
                marginBottom: '4px',
                textAlign: 'left',
                transition: 'all var(--transition-fast)',
              }}
              onMouseEnter={(e) => {
                if (currentCity?.id !== city.id) {
                  e.currentTarget.style.background = 'var(--bg-hover)';
                }
              }}
              onMouseLeave={(e) => {
                if (currentCity?.id !== city.id) {
                  e.currentTarget.style.background = 'transparent';
                }
              }}
            >
              <div style={{ fontWeight: 600, marginBottom: '4px' }}>{city.name}</div>
              <div style={{
                fontSize: '11px',
                color: 'var(--text-tertiary)',
              }}>
                Pop: {(city.population / 1000000).toFixed(1)}M
              </div>
            </motion.button>
          ))}
        </div>
      )}

      <style>
        {`
          @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
        `}
      </style>
    </motion.aside>
  );
}
