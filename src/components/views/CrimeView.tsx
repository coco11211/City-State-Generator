import { motion } from 'framer-motion';
import type { CrimeSystem, District } from '../../types';
import SectionCard from '../ui/SectionCard';

interface CrimeViewProps {
  crime: CrimeSystem;
  districts: District[];
}

export default function CrimeView({ crime, districts }: CrimeViewProps) {
  const getCrimeColor = (rate: number) => {
    if (rate < 20) return 'var(--accent-green)';
    if (rate < 50) return 'var(--accent-yellow)';
    return 'var(--accent-red)';
  };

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
        🚔 Crime & Security
      </motion.h2>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
        gap: '24px',
      }}>
        <SectionCard title="Crime Overview">
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
          }}>
            <div>
              <div style={{
                fontSize: '12px',
                color: 'var(--text-tertiary)',
                marginBottom: '8px',
              }}>
                Overall Crime Rate
              </div>
              <div style={{
                fontSize: '36px',
                fontWeight: 800,
                color: getCrimeColor(crime.overallCrimeRate),
              }}>
                {crime.overallCrimeRate.toFixed(1)}
              </div>
              <div style={{
                fontSize: '13px',
                color: 'var(--text-tertiary)',
              }}>
                per 1,000 people
              </div>
            </div>

            <div style={{
              height: '1px',
              background: 'var(--border-subtle)',
            }} />

            <div>
              <div style={{
                fontSize: '12px',
                color: 'var(--text-tertiary)',
                marginBottom: '12px',
              }}>
                Crime Categories
              </div>
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
              }}>
                {Object.entries(crime.crimesByType).map(([type, rate]) => (
                  <div key={type}>
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      marginBottom: '6px',
                    }}>
                      <span style={{
                        fontSize: '13px',
                        textTransform: 'capitalize',
                      }}>
                        {type.replace(/([A-Z])/g, ' $1').trim()}
                      </span>
                      <span style={{
                        fontSize: '14px',
                        fontWeight: 600,
                        color: getCrimeColor(rate),
                      }}>
                        {rate.toFixed(1)}
                      </span>
                    </div>
                    <div style={{
                      height: '6px',
                      background: 'var(--bg-primary)',
                      borderRadius: '3px',
                      overflow: 'hidden',
                    }}>
                      <div style={{
                        width: `${(rate / crime.overallCrimeRate) * 100}%`,
                        height: '100%',
                        background: getCrimeColor(rate),
                      }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </SectionCard>

        <SectionCard title={`Criminal Organizations (${crime.criminalOrganizations.length})`}>
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
            maxHeight: '600px',
            overflowY: 'auto',
          }}>
            {crime.criminalOrganizations
              .sort((a, b) => b.threat - a.threat)
              .map((org) => (
                <div key={org.id} style={{
                  padding: '16px',
                  background: 'var(--bg-tertiary)',
                  borderRadius: 'var(--radius-md)',
                  borderLeft: `4px solid ${
                    org.threat > 0.7 ? 'var(--accent-red)' :
                    org.threat > 0.4 ? 'var(--accent-yellow)' :
                    'var(--accent-green)'
                  }`,
                }}>
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginBottom: '10px',
                  }}>
                    <div>
                      <div style={{
                        fontSize: '16px',
                        fontWeight: 700,
                        marginBottom: '4px',
                      }}>
                        {org.name}
                      </div>
                      <div style={{
                        fontSize: '12px',
                        color: 'var(--text-tertiary)',
                        textTransform: 'capitalize',
                      }}>
                        {org.type} • {org.members.toLocaleString()} members
                      </div>
                    </div>
                    <div style={{
                      padding: '6px 12px',
                      background: org.threat > 0.7 ? 'rgba(239, 68, 68, 0.2)' : 'rgba(245, 158, 11, 0.2)',
                      borderRadius: 'var(--radius-sm)',
                      fontSize: '12px',
                      fontWeight: 600,
                      color: org.threat > 0.7 ? 'var(--accent-red)' : 'var(--accent-yellow)',
                      height: 'fit-content',
                    }}>
                      Threat: {(org.threat * 100).toFixed(0)}%
                    </div>
                  </div>

                  <div style={{
                    marginBottom: '12px',
                  }}>
                    <div style={{
                      fontSize: '11px',
                      color: 'var(--text-tertiary)',
                      marginBottom: '4px',
                    }}>
                      Leader
                    </div>
                    <div style={{
                      fontSize: '14px',
                      fontWeight: 600,
                    }}>
                      {org.leader}
                    </div>
                  </div>

                  <div style={{
                    marginBottom: '12px',
                  }}>
                    <div style={{
                      fontSize: '11px',
                      color: 'var(--text-tertiary)',
                      marginBottom: '6px',
                    }}>
                      Activities
                    </div>
                    <div style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: '6px',
                    }}>
                      {org.activities.map((activity) => (
                        <span key={activity} style={{
                          padding: '4px 8px',
                          background: 'var(--bg-primary)',
                          borderRadius: 'var(--radius-sm)',
                          fontSize: '11px',
                          color: 'var(--text-secondary)',
                        }}>
                          {activity}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div style={{
                      fontSize: '11px',
                      color: 'var(--text-tertiary)',
                      marginBottom: '6px',
                    }}>
                      Influence
                    </div>
                    <div style={{
                      height: '8px',
                      background: 'var(--bg-primary)',
                      borderRadius: '4px',
                      overflow: 'hidden',
                    }}>
                      <div style={{
                        width: `${org.influence * 100}%`,
                        height: '100%',
                        background: 'var(--accent-red)',
                      }} />
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </SectionCard>

        <SectionCard title={`Active Investigations (${crime.investigations.length})`}>
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            maxHeight: '600px',
            overflowY: 'auto',
          }}>
            {crime.investigations.map((investigation) => (
              <div key={investigation.id} style={{
                padding: '14px',
                background: 'var(--bg-tertiary)',
                borderRadius: 'var(--radius-md)',
              }}>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: '10px',
                }}>
                  <div style={{
                    fontSize: '15px',
                    fontWeight: 600,
                  }}>
                    {investigation.type}
                  </div>
                  <div style={{
                    display: 'flex',
                    gap: '8px',
                  }}>
                    <span style={{
                      padding: '4px 8px',
                      background: 'var(--bg-primary)',
                      borderRadius: 'var(--radius-sm)',
                      fontSize: '11px',
                      textTransform: 'capitalize',
                      color: investigation.status === 'solved' ? 'var(--accent-green)' : 'var(--text-secondary)',
                    }}>
                      {investigation.status}
                    </span>
                    <span style={{
                      padding: '4px 8px',
                      background: investigation.priority === 'critical' ? 'rgba(239, 68, 68, 0.2)' :
                                   investigation.priority === 'high' ? 'rgba(245, 158, 11, 0.2)' :
                                   'var(--bg-primary)',
                      borderRadius: 'var(--radius-sm)',
                      fontSize: '11px',
                      textTransform: 'capitalize',
                      color: investigation.priority === 'critical' ? 'var(--accent-red)' :
                              investigation.priority === 'high' ? 'var(--accent-yellow)' :
                              'var(--text-secondary)',
                    }}>
                      {investigation.priority}
                    </span>
                  </div>
                </div>

                {investigation.suspects > 0 && (
                  <div style={{
                    fontSize: '12px',
                    color: 'var(--text-tertiary)',
                    marginBottom: '10px',
                  }}>
                    {investigation.suspects} suspect{investigation.suspects !== 1 ? 's' : ''}
                  </div>
                )}

                <div>
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginBottom: '6px',
                    fontSize: '11px',
                    color: 'var(--text-tertiary)',
                  }}>
                    <span>Progress</span>
                    <span>{(investigation.progress * 100).toFixed(0)}%</span>
                  </div>
                  <div style={{
                    height: '6px',
                    background: 'var(--bg-primary)',
                    borderRadius: '3px',
                    overflow: 'hidden',
                  }}>
                    <div style={{
                      width: `${investigation.progress * 100}%`,
                      height: '100%',
                      background: investigation.status === 'solved' ? 'var(--accent-green)' : 'var(--accent-blue)',
                    }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Crime Trends">
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
          }}>
            {crime.trends.map((trend) => (
              <div key={trend.type} style={{
                padding: '14px',
                background: 'var(--bg-tertiary)',
                borderRadius: 'var(--radius-md)',
              }}>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}>
                  <div>
                    <div style={{
                      fontSize: '15px',
                      fontWeight: 600,
                      marginBottom: '4px',
                    }}>
                      {trend.type}
                    </div>
                    <div style={{
                      fontSize: '12px',
                      color: 'var(--text-tertiary)',
                    }}>
                      {trend.period}
                    </div>
                  </div>
                  <div style={{
                    fontSize: '24px',
                    fontWeight: 700,
                    color: trend.change < 0 ? 'var(--accent-green)' : 'var(--accent-red)',
                  }}>
                    {trend.change > 0 ? '+' : ''}{(trend.change * 100).toFixed(1)}%
                  </div>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Crime Hotspots">
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
          }}>
            {crime.hotspots.map((districtId) => {
              const district = districts.find(d => d.id === districtId);
              if (!district) return null;

              return (
                <div key={districtId} style={{
                  padding: '16px',
                  background: 'var(--bg-tertiary)',
                  borderRadius: 'var(--radius-md)',
                  borderLeft: `4px solid ${getCrimeColor(district.crimeRate)}`,
                }}>
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginBottom: '10px',
                  }}>
                    <div>
                      <div style={{
                        fontSize: '16px',
                        fontWeight: 700,
                        marginBottom: '4px',
                      }}>
                        {district.name}
                      </div>
                      <div style={{
                        fontSize: '12px',
                        color: 'var(--text-tertiary)',
                        textTransform: 'capitalize',
                      }}>
                        {district.type} district
                      </div>
                    </div>
                    <div style={{
                      fontSize: '24px',
                      fontWeight: 700,
                      color: getCrimeColor(district.crimeRate),
                    }}>
                      {district.crimeRate.toFixed(1)}
                    </div>
                  </div>
                  <div>
                    <div style={{
                      fontSize: '11px',
                      color: 'var(--text-tertiary)',
                      marginBottom: '6px',
                    }}>
                      Crime Rate
                    </div>
                    <div style={{
                      height: '8px',
                      background: 'var(--bg-primary)',
                      borderRadius: '4px',
                      overflow: 'hidden',
                    }}>
                      <div style={{
                        width: `${Math.min(100, district.crimeRate)}%`,
                        height: '100%',
                        background: getCrimeColor(district.crimeRate),
                      }} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
