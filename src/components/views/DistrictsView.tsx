import { motion } from 'framer-motion';
import type { District } from '../../types';
import SectionCard from '../ui/SectionCard';

interface DistrictsViewProps {
  districts: District[];
}

export default function DistrictsView({ districts }: DistrictsViewProps) {
  const getDistrictColor = (type: string) => {
    switch (type) {
      case 'residential': return 'var(--accent-blue)';
      case 'commercial': return 'var(--accent-green)';
      case 'industrial': return 'var(--accent-yellow)';
      case 'government': return 'var(--accent-purple)';
      case 'recreational': return 'var(--accent-cyan)';
      default: return 'var(--accent-blue)';
    }
  };

  const sortedDistricts = [...districts].sort((a, b) => b.population - a.population);

  return (
    <div style={{ padding: '40px' }}>
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        style={{
          fontSize: '36px',
          fontWeight: 800,
          marginBottom: '32px',
        }}
      >
        🗺️ Districts
      </motion.h2>

      {/* District Map Visualization */}
      <SectionCard title="District Map">
        <div style={{
          position: 'relative',
          width: '100%',
          height: '400px',
          background: 'var(--bg-primary)',
          borderRadius: 'var(--radius-md)',
          overflow: 'hidden',
        }}>
          {districts.map((district, index) => (
            <motion.div
              key={district.id}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: index * 0.05 }}
              style={{
                position: 'absolute',
                left: `${district.x}%`,
                top: `${district.y}%`,
                transform: 'translate(-50%, -50%)',
                width: `${Math.sqrt(district.area) * 15}px`,
                height: `${Math.sqrt(district.area) * 15}px`,
                background: getDistrictColor(district.type),
                borderRadius: '50%',
                opacity: 0.7,
                cursor: 'pointer',
                transition: 'all var(--transition-base)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '10px',
                fontWeight: 600,
                color: 'white',
                textAlign: 'center',
                padding: '4px',
              }}
              whileHover={{
                scale: 1.2,
                opacity: 1,
                zIndex: 10,
              }}
              title={`${district.name}\nPopulation: ${district.population.toLocaleString()}`}
            >
              <div style={{
                textShadow: '0 2px 4px rgba(0,0,0,0.5)',
                lineHeight: '1.2',
              }}>
                {district.name.split(' ')[0]}
              </div>
            </motion.div>
          ))}
        </div>

        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '16px',
          marginTop: '20px',
          flexWrap: 'wrap',
        }}>
          {['residential', 'commercial', 'industrial', 'government', 'recreational'].map((type) => (
            <div key={type} style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}>
              <div style={{
                width: '12px',
                height: '12px',
                borderRadius: '50%',
                background: getDistrictColor(type),
              }} />
              <span style={{
                fontSize: '12px',
                textTransform: 'capitalize',
                color: 'var(--text-secondary)',
              }}>
                {type}
              </span>
            </div>
          ))}
        </div>
      </SectionCard>

      {/* District List */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
        gap: '24px',
        marginTop: '24px',
      }}>
        {sortedDistricts.map((district, index) => (
          <motion.div
            key={district.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <SectionCard title={district.name}>
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '16px',
              }}>
                {/* District Type Badge */}
                <div style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  width: 'fit-content',
                }}>
                  <div style={{
                    width: '12px',
                    height: '12px',
                    borderRadius: '50%',
                    background: getDistrictColor(district.type),
                  }} />
                  <span style={{
                    fontSize: '14px',
                    fontWeight: 600,
                    textTransform: 'capitalize',
                  }}>
                    {district.type} District
                  </span>
                </div>

                {/* Key Stats */}
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '16px',
                }}>
                  <div>
                    <div style={{
                      fontSize: '11px',
                      color: 'var(--text-tertiary)',
                      marginBottom: '4px',
                    }}>
                      Population
                    </div>
                    <div style={{
                      fontSize: '22px',
                      fontWeight: 700,
                      color: 'var(--accent-blue)',
                    }}>
                      {district.population.toLocaleString()}
                    </div>
                  </div>

                  <div>
                    <div style={{
                      fontSize: '11px',
                      color: 'var(--text-tertiary)',
                      marginBottom: '4px',
                    }}>
                      Area
                    </div>
                    <div style={{
                      fontSize: '22px',
                      fontWeight: 700,
                      color: 'var(--accent-green)',
                    }}>
                      {district.area.toFixed(1)} km²
                    </div>
                  </div>

                  <div>
                    <div style={{
                      fontSize: '11px',
                      color: 'var(--text-tertiary)',
                      marginBottom: '4px',
                    }}>
                      Avg Income
                    </div>
                    <div style={{
                      fontSize: '22px',
                      fontWeight: 700,
                      color: 'var(--accent-purple)',
                    }}>
                      ${(district.averageIncome / 1000).toFixed(0)}k
                    </div>
                  </div>

                  <div>
                    <div style={{
                      fontSize: '11px',
                      color: 'var(--text-tertiary)',
                      marginBottom: '4px',
                    }}>
                      Buildings
                    </div>
                    <div style={{
                      fontSize: '22px',
                      fontWeight: 700,
                      color: 'var(--accent-cyan)',
                    }}>
                      {district.buildings.length}
                    </div>
                  </div>
                </div>

                {/* Quality Metrics */}
                <div>
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginBottom: '8px',
                  }}>
                    <span style={{ fontSize: '12px', color: 'var(--text-tertiary)' }}>
                      Infrastructure Quality
                    </span>
                    <span style={{ fontSize: '13px', fontWeight: 600 }}>
                      {(district.infrastructureQuality * 100).toFixed(0)}%
                    </span>
                  </div>
                  <div style={{
                    height: '6px',
                    background: 'var(--bg-primary)',
                    borderRadius: '3px',
                    overflow: 'hidden',
                  }}>
                    <div style={{
                      width: `${district.infrastructureQuality * 100}%`,
                      height: '100%',
                      background: district.infrastructureQuality > 0.7 ? 'var(--accent-green)' : 'var(--accent-yellow)',
                    }} />
                  </div>
                </div>

                <div>
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginBottom: '8px',
                  }}>
                    <span style={{ fontSize: '12px', color: 'var(--text-tertiary)' }}>
                      Crime Rate
                    </span>
                    <span style={{
                      fontSize: '13px',
                      fontWeight: 600,
                      color: district.crimeRate > 30 ? 'var(--accent-red)' : 'var(--accent-green)',
                    }}>
                      {district.crimeRate.toFixed(1)}/1000
                    </span>
                  </div>
                  <div style={{
                    height: '6px',
                    background: 'var(--bg-primary)',
                    borderRadius: '3px',
                    overflow: 'hidden',
                  }}>
                    <div style={{
                      width: `${Math.min(100, district.crimeRate)}%`,
                      height: '100%',
                      background: district.crimeRate > 30 ? 'var(--accent-red)' : 'var(--accent-green)',
                    }} />
                  </div>
                </div>

                {/* Top Buildings */}
                <div>
                  <div style={{
                    fontSize: '12px',
                    color: 'var(--text-tertiary)',
                    marginBottom: '10px',
                  }}>
                    Notable Buildings
                  </div>
                  <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px',
                    maxHeight: '200px',
                    overflowY: 'auto',
                  }}>
                    {district.buildings
                      .sort((a, b) => b.value - a.value)
                      .slice(0, 5)
                      .map((building) => (
                        <div key={building.id} style={{
                          padding: '10px 12px',
                          background: 'var(--bg-tertiary)',
                          borderRadius: 'var(--radius-sm)',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                        }}>
                          <div>
                            <div style={{
                              fontSize: '13px',
                              fontWeight: 600,
                              marginBottom: '2px',
                            }}>
                              {building.name}
                            </div>
                            <div style={{
                              fontSize: '11px',
                              color: 'var(--text-tertiary)',
                            }}>
                              {building.floors} floors • Built {building.yearBuilt}
                            </div>
                          </div>
                          <div style={{
                            fontSize: '12px',
                            color: 'var(--accent-green)',
                            fontWeight: 600,
                          }}>
                            ${(building.value / 1000000).toFixed(1)}M
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              </div>
            </SectionCard>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
