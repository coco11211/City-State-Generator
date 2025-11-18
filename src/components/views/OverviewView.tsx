import { motion } from 'framer-motion';
import type { City } from '../../types';
import StatCard from '../ui/StatCard';
import SectionCard from '../ui/SectionCard';

interface OverviewViewProps {
  city: City;
}

export default function OverviewView({ city }: OverviewViewProps) {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div style={{ padding: '40px' }}>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ marginBottom: '32px' }}
      >
        <h1 style={{
          fontSize: '42px',
          fontWeight: 800,
          marginBottom: '8px',
          background: 'linear-gradient(135deg, var(--accent-blue), var(--accent-purple))',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
        }}>
          {city.name}
        </h1>
        <p style={{
          fontSize: '16px',
          color: 'var(--text-secondary)',
        }}>
          Founded in {city.founded} • {city.geography.terrain} terrain • {city.climate.type} climate
        </p>
      </motion.div>

      {/* Key Stats Grid */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '20px',
          marginBottom: '32px',
        }}
      >
        <motion.div variants={item}>
          <StatCard
            title="Population"
            value={city.population.toLocaleString()}
            icon="👥"
            trend={city.economy.gdpGrowth > 0 ? 'up' : 'down'}
            color="var(--accent-blue)"
          />
        </motion.div>
        <motion.div variants={item}>
          <StatCard
            title="GDP"
            value={`$${city.economy.gdp.toLocaleString()}M`}
            subtitle={`${(city.economy.gdpGrowth * 100).toFixed(1)}% growth`}
            icon="💰"
            trend={city.economy.gdpGrowth > 0 ? 'up' : 'down'}
            color="var(--accent-green)"
          />
        </motion.div>
        <motion.div variants={item}>
          <StatCard
            title="Crime Rate"
            value={`${city.crime.overallCrimeRate.toFixed(1)}/1000`}
            subtitle="per capita"
            icon="🚔"
            trend={city.crime.trends[0]?.change < 0 ? 'down' : 'up'}
            color="var(--accent-red)"
          />
        </motion.div>
        <motion.div variants={item}>
          <StatCard
            title="Approval Rating"
            value={`${(city.governance.approvalRating * 100).toFixed(0)}%`}
            subtitle={city.governance.leader.name}
            icon="⚖️"
            trend={city.governance.approvalRating > 0.5 ? 'up' : 'down'}
            color="var(--accent-purple)"
          />
        </motion.div>
      </motion.div>

      {/* Detailed Sections */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
        gap: '24px',
      }}>
        <SectionCard title="🏛️ Governance" delay={0.2}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <div style={{
                fontSize: '12px',
                color: 'var(--text-tertiary)',
                marginBottom: '4px',
              }}>
                Government Type
              </div>
              <div style={{
                fontSize: '16px',
                fontWeight: 600,
                textTransform: 'capitalize',
              }}>
                {city.governance.type}
              </div>
            </div>
            <div>
              <div style={{
                fontSize: '12px',
                color: 'var(--text-tertiary)',
                marginBottom: '4px',
              }}>
                Leader
              </div>
              <div style={{ fontSize: '16px', fontWeight: 600 }}>
                {city.governance.leader.name}
              </div>
              <div style={{
                fontSize: '13px',
                color: 'var(--text-secondary)',
                marginTop: '2px',
              }}>
                {city.governance.leader.role} • {city.governance.leader.yearsInOffice} years in office
              </div>
            </div>
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '12px',
              marginTop: '8px',
            }}>
              <div>
                <div style={{
                  fontSize: '11px',
                  color: 'var(--text-tertiary)',
                  marginBottom: '4px',
                }}>
                  Stability
                </div>
                <div style={{
                  height: '6px',
                  background: 'var(--bg-primary)',
                  borderRadius: '3px',
                  overflow: 'hidden',
                }}>
                  <div style={{
                    width: `${city.governance.stability * 100}%`,
                    height: '100%',
                    background: 'var(--accent-green)',
                    transition: 'width var(--transition-base)',
                  }} />
                </div>
              </div>
              <div>
                <div style={{
                  fontSize: '11px',
                  color: 'var(--text-tertiary)',
                  marginBottom: '4px',
                }}>
                  Corruption
                </div>
                <div style={{
                  height: '6px',
                  background: 'var(--bg-primary)',
                  borderRadius: '3px',
                  overflow: 'hidden',
                }}>
                  <div style={{
                    width: `${city.governance.corruption * 100}%`,
                    height: '100%',
                    background: 'var(--accent-red)',
                    transition: 'width var(--transition-base)',
                  }} />
                </div>
              </div>
            </div>
          </div>
        </SectionCard>

        <SectionCard title="💼 Economy" delay={0.3}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '16px',
            }}>
              <div>
                <div style={{
                  fontSize: '12px',
                  color: 'var(--text-tertiary)',
                  marginBottom: '4px',
                }}>
                  GDP per Capita
                </div>
                <div style={{
                  fontSize: '20px',
                  fontWeight: 700,
                  color: 'var(--accent-green)',
                }}>
                  ${city.economy.gdpPerCapita.toLocaleString()}
                </div>
              </div>
              <div>
                <div style={{
                  fontSize: '12px',
                  color: 'var(--text-tertiary)',
                  marginBottom: '4px',
                }}>
                  Unemployment
                </div>
                <div style={{
                  fontSize: '20px',
                  fontWeight: 700,
                  color: city.economy.unemployment > 0.08 ? 'var(--accent-red)' : 'var(--accent-green)',
                }}>
                  {(city.economy.unemployment * 100).toFixed(1)}%
                </div>
              </div>
            </div>
            <div>
              <div style={{
                fontSize: '12px',
                color: 'var(--text-tertiary)',
                marginBottom: '8px',
              }}>
                Main Industries
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {city.economy.mainIndustries.slice(0, 3).map((industry) => (
                  <div key={industry.name} style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}>
                    <span style={{ fontSize: '14px' }}>{industry.name}</span>
                    <span style={{
                      fontSize: '14px',
                      fontWeight: 600,
                      color: 'var(--text-secondary)',
                    }}>
                      {(industry.contribution * 100).toFixed(0)}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </SectionCard>

        <SectionCard title="🗺️ Geography" delay={0.4}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '16px',
            }}>
              <div>
                <div style={{
                  fontSize: '12px',
                  color: 'var(--text-tertiary)',
                  marginBottom: '4px',
                }}>
                  Terrain
                </div>
                <div style={{
                  fontSize: '16px',
                  fontWeight: 600,
                  textTransform: 'capitalize',
                }}>
                  {city.geography.terrain}
                </div>
              </div>
              <div>
                <div style={{
                  fontSize: '12px',
                  color: 'var(--text-tertiary)',
                  marginBottom: '4px',
                }}>
                  Area
                </div>
                <div style={{ fontSize: '16px', fontWeight: 600 }}>
                  {city.area.toLocaleString()} km²
                </div>
              </div>
            </div>
            <div>
              <div style={{
                fontSize: '12px',
                color: 'var(--text-tertiary)',
                marginBottom: '8px',
              }}>
                Natural Resources
              </div>
              <div style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '8px',
              }}>
                {city.geography.naturalResources.map((resource) => (
                  <span key={resource} style={{
                    padding: '6px 12px',
                    background: 'var(--bg-primary)',
                    borderRadius: 'var(--radius-sm)',
                    fontSize: '13px',
                    color: 'var(--text-secondary)',
                  }}>
                    {resource}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </SectionCard>

        <SectionCard title="🌤️ Climate" delay={0.5}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '16px',
            }}>
              <div>
                <div style={{
                  fontSize: '12px',
                  color: 'var(--text-tertiary)',
                  marginBottom: '4px',
                }}>
                  Climate Type
                </div>
                <div style={{
                  fontSize: '16px',
                  fontWeight: 600,
                  textTransform: 'capitalize',
                }}>
                  {city.climate.type}
                </div>
              </div>
              <div>
                <div style={{
                  fontSize: '12px',
                  color: 'var(--text-tertiary)',
                  marginBottom: '4px',
                }}>
                  Avg Temperature
                </div>
                <div style={{ fontSize: '16px', fontWeight: 600 }}>
                  {city.climate.averageTemp}°C
                </div>
              </div>
            </div>
            <div>
              <div style={{
                fontSize: '12px',
                color: 'var(--text-tertiary)',
                marginBottom: '4px',
              }}>
                Annual Rainfall
              </div>
              <div style={{ fontSize: '16px', fontWeight: 600 }}>
                {city.climate.rainfall} mm
              </div>
            </div>
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
