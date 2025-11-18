import { motion } from 'framer-motion';
import type { LawSystem } from '../../types';
import SectionCard from '../ui/SectionCard';

interface LawsViewProps {
  laws: LawSystem;
}

export default function LawsView({ laws }: LawsViewProps) {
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
        📜 Legal System
      </motion.h2>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
        gap: '24px',
      }}>
        <SectionCard title="Constitution">
          <div style={{
            padding: '16px',
            background: 'var(--bg-tertiary)',
            borderRadius: 'var(--radius-md)',
            borderLeft: '4px solid var(--accent-blue)',
            fontStyle: 'italic',
            fontSize: '14px',
            lineHeight: '1.6',
            color: 'var(--text-secondary)',
          }}>
            "{laws.constitution}"
          </div>
        </SectionCard>

        <SectionCard title="Legal Code">
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
          }}>
            <div>
              <div style={{
                fontSize: '12px',
                color: 'var(--text-tertiary)',
                marginBottom: '6px',
              }}>
                Legal System Type
              </div>
              <div style={{
                fontSize: '20px',
                fontWeight: 700,
                textTransform: 'capitalize',
              }}>
                {laws.legalCode.type} Law
              </div>
            </div>

            <div>
              <div style={{
                fontSize: '12px',
                color: 'var(--text-tertiary)',
                marginBottom: '10px',
              }}>
                Core Principles
              </div>
              <div style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '8px',
              }}>
                {laws.legalCode.principles.map((principle) => (
                  <span key={principle} style={{
                    padding: '8px 12px',
                    background: 'var(--bg-tertiary)',
                    border: '1px solid var(--border-default)',
                    borderRadius: 'var(--radius-sm)',
                    fontSize: '13px',
                  }}>
                    {principle}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <div style={{
                fontSize: '12px',
                color: 'var(--text-tertiary)',
                marginBottom: '10px',
              }}>
                Protected Freedoms
              </div>
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
              }}>
                {laws.legalCode.freedoms.map((freedom) => (
                  <div key={freedom} style={{
                    padding: '10px 12px',
                    background: 'rgba(16, 185, 129, 0.1)',
                    borderLeft: '3px solid var(--accent-green)',
                    borderRadius: 'var(--radius-sm)',
                    fontSize: '13px',
                  }}>
                    ✓ {freedom}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div style={{
                fontSize: '12px',
                color: 'var(--text-tertiary)',
                marginBottom: '10px',
              }}>
                Legal Restrictions
              </div>
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
              }}>
                {laws.legalCode.restrictions.map((restriction) => (
                  <div key={restriction} style={{
                    padding: '10px 12px',
                    background: 'rgba(239, 68, 68, 0.1)',
                    borderLeft: '3px solid var(--accent-red)',
                    borderRadius: 'var(--radius-sm)',
                    fontSize: '13px',
                  }}>
                    ✗ {restriction}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </SectionCard>

        <SectionCard title="Law Enforcement">
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '16px',
          }}>
            <div style={{
              padding: '16px',
              background: 'var(--bg-tertiary)',
              borderRadius: 'var(--radius-md)',
              textAlign: 'center',
            }}>
              <div style={{
                fontSize: '32px',
                fontWeight: 800,
                color: 'var(--accent-blue)',
                marginBottom: '8px',
              }}>
                {laws.lawEnforcement.policeForce.toLocaleString()}
              </div>
              <div style={{
                fontSize: '12px',
                color: 'var(--text-tertiary)',
              }}>
                Police Officers
              </div>
            </div>

            <div style={{
              padding: '16px',
              background: 'var(--bg-tertiary)',
              borderRadius: 'var(--radius-md)',
              textAlign: 'center',
            }}>
              <div style={{
                fontSize: '32px',
                fontWeight: 800,
                color: 'var(--accent-purple)',
                marginBottom: '8px',
              }}>
                {laws.lawEnforcement.prisons}
              </div>
              <div style={{
                fontSize: '12px',
                color: 'var(--text-tertiary)',
              }}>
                Prison Facilities
              </div>
            </div>

            <div style={{
              padding: '16px',
              background: 'var(--bg-tertiary)',
              borderRadius: 'var(--radius-md)',
              textAlign: 'center',
            }}>
              <div style={{
                fontSize: '32px',
                fontWeight: 800,
                color: 'var(--accent-red)',
                marginBottom: '8px',
              }}>
                {laws.lawEnforcement.prisonPopulation.toLocaleString()}
              </div>
              <div style={{
                fontSize: '12px',
                color: 'var(--text-tertiary)',
              }}>
                Inmates
              </div>
            </div>

            <div style={{
              padding: '16px',
              background: 'var(--bg-tertiary)',
              borderRadius: 'var(--radius-md)',
              textAlign: 'center',
            }}>
              <div style={{
                fontSize: '32px',
                fontWeight: 800,
                color: 'var(--accent-green)',
                marginBottom: '8px',
              }}>
                ${(laws.lawEnforcement.funding / 1000000).toFixed(0)}M
              </div>
              <div style={{
                fontSize: '12px',
                color: 'var(--text-tertiary)',
              }}>
                Annual Funding
              </div>
            </div>
          </div>

          <div style={{
            marginTop: '20px',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
          }}>
            <div>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: '8px',
              }}>
                <span style={{ fontSize: '13px' }}>Effectiveness</span>
                <span style={{
                  fontSize: '14px',
                  fontWeight: 600,
                  color: laws.lawEnforcement.effectiveness > 0.7 ? 'var(--accent-green)' : 'var(--accent-yellow)',
                }}>
                  {(laws.lawEnforcement.effectiveness * 100).toFixed(0)}%
                </span>
              </div>
              <div style={{
                height: '8px',
                background: 'var(--bg-primary)',
                borderRadius: '4px',
                overflow: 'hidden',
              }}>
                <div style={{
                  width: `${laws.lawEnforcement.effectiveness * 100}%`,
                  height: '100%',
                  background: laws.lawEnforcement.effectiveness > 0.7 ? 'var(--accent-green)' : 'var(--accent-yellow)',
                }} />
              </div>
            </div>

            <div>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: '8px',
              }}>
                <span style={{ fontSize: '13px' }}>Brutality Index</span>
                <span style={{
                  fontSize: '14px',
                  fontWeight: 600,
                  color: laws.lawEnforcement.brutality > 0.5 ? 'var(--accent-red)' : 'var(--accent-green)',
                }}>
                  {(laws.lawEnforcement.brutality * 100).toFixed(0)}%
                </span>
              </div>
              <div style={{
                height: '8px',
                background: 'var(--bg-primary)',
                borderRadius: '4px',
                overflow: 'hidden',
              }}>
                <div style={{
                  width: `${laws.lawEnforcement.brutality * 100}%`,
                  height: '100%',
                  background: laws.lawEnforcement.brutality > 0.5 ? 'var(--accent-red)' : 'var(--accent-green)',
                }} />
              </div>
            </div>
          </div>
        </SectionCard>

        <SectionCard title="Judicial System">
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '16px',
            marginBottom: '20px',
          }}>
            <div style={{
              padding: '14px',
              background: 'var(--bg-tertiary)',
              borderRadius: 'var(--radius-md)',
              textAlign: 'center',
            }}>
              <div style={{
                fontSize: '28px',
                fontWeight: 800,
                color: 'var(--accent-blue)',
                marginBottom: '6px',
              }}>
                {laws.judicialSystem.courts}
              </div>
              <div style={{
                fontSize: '12px',
                color: 'var(--text-tertiary)',
              }}>
                Courts
              </div>
            </div>

            <div style={{
              padding: '14px',
              background: 'var(--bg-tertiary)',
              borderRadius: 'var(--radius-md)',
              textAlign: 'center',
            }}>
              <div style={{
                fontSize: '28px',
                fontWeight: 800,
                color: 'var(--accent-purple)',
                marginBottom: '6px',
              }}>
                {laws.judicialSystem.judges}
              </div>
              <div style={{
                fontSize: '12px',
                color: 'var(--text-tertiary)',
              }}>
                Judges
              </div>
            </div>

            <div style={{
              padding: '14px',
              background: 'var(--bg-tertiary)',
              borderRadius: 'var(--radius-md)',
              textAlign: 'center',
            }}>
              <div style={{
                fontSize: '28px',
                fontWeight: 800,
                color: 'var(--accent-yellow)',
                marginBottom: '6px',
              }}>
                {laws.judicialSystem.caseBacklog.toLocaleString()}
              </div>
              <div style={{
                fontSize: '12px',
                color: 'var(--text-tertiary)',
              }}>
                Case Backlog
              </div>
            </div>

            <div style={{
              padding: '14px',
              background: 'var(--bg-tertiary)',
              borderRadius: 'var(--radius-md)',
              textAlign: 'center',
            }}>
              <div style={{
                fontSize: '28px',
                fontWeight: 800,
                color: 'var(--accent-green)',
                marginBottom: '6px',
              }}>
                {(laws.judicialSystem.convictionRate * 100).toFixed(0)}%
              </div>
              <div style={{
                fontSize: '12px',
                color: 'var(--text-tertiary)',
              }}>
                Conviction Rate
              </div>
            </div>
          </div>

          <div>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginBottom: '8px',
            }}>
              <span style={{ fontSize: '13px' }}>Judicial Fairness</span>
              <span style={{
                fontSize: '14px',
                fontWeight: 600,
                color: laws.judicialSystem.fairness > 0.7 ? 'var(--accent-green)' : 'var(--accent-yellow)',
              }}>
                {(laws.judicialSystem.fairness * 100).toFixed(0)}%
              </span>
            </div>
            <div style={{
              height: '10px',
              background: 'var(--bg-primary)',
              borderRadius: '5px',
              overflow: 'hidden',
            }}>
              <div style={{
                width: `${laws.judicialSystem.fairness * 100}%`,
                height: '100%',
                background: laws.judicialSystem.fairness > 0.7 ? 'var(--accent-green)' : 'var(--accent-yellow)',
              }} />
            </div>
          </div>
        </SectionCard>

        <SectionCard title={`Active Laws (${laws.activeLaws.length})`}>
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            maxHeight: '600px',
            overflowY: 'auto',
          }}>
            {laws.activeLaws.map((law) => (
              <div key={law.id} style={{
                padding: '16px',
                background: 'var(--bg-tertiary)',
                borderRadius: 'var(--radius-md)',
              }}>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: '10px',
                }}>
                  <div style={{
                    flex: 1,
                  }}>
                    <div style={{
                      fontSize: '15px',
                      fontWeight: 600,
                      marginBottom: '6px',
                    }}>
                      {law.name}
                    </div>
                    <span style={{
                      padding: '4px 8px',
                      background: 'var(--bg-primary)',
                      borderRadius: 'var(--radius-sm)',
                      fontSize: '11px',
                      textTransform: 'capitalize',
                      color: 'var(--text-secondary)',
                    }}>
                      {law.category}
                    </span>
                  </div>
                </div>

                <div style={{
                  fontSize: '13px',
                  color: 'var(--text-secondary)',
                  marginBottom: '12px',
                }}>
                  {law.description}
                </div>

                <div style={{
                  padding: '10px 12px',
                  background: 'var(--bg-primary)',
                  borderRadius: 'var(--radius-sm)',
                  marginBottom: '12px',
                }}>
                  <div style={{
                    fontSize: '11px',
                    color: 'var(--text-tertiary)',
                    marginBottom: '4px',
                  }}>
                    Penalty
                  </div>
                  <div style={{
                    fontSize: '13px',
                    fontWeight: 600,
                  }}>
                    {law.penalty}
                  </div>
                </div>

                <div style={{
                  display: 'flex',
                  gap: '16px',
                  fontSize: '12px',
                }}>
                  <div style={{ flex: 1 }}>
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      marginBottom: '6px',
                    }}>
                      <span style={{ color: 'var(--text-tertiary)' }}>Enforcement</span>
                      <span style={{ fontWeight: 600 }}>{(law.enforcement * 100).toFixed(0)}%</span>
                    </div>
                    <div style={{
                      height: '4px',
                      background: 'var(--bg-primary)',
                      borderRadius: '2px',
                      overflow: 'hidden',
                    }}>
                      <div style={{
                        width: `${law.enforcement * 100}%`,
                        height: '100%',
                        background: 'var(--accent-blue)',
                      }} />
                    </div>
                  </div>

                  <div style={{ flex: 1 }}>
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      marginBottom: '6px',
                    }}>
                      <span style={{ color: 'var(--text-tertiary)' }}>Popularity</span>
                      <span style={{ fontWeight: 600 }}>{(law.popularity * 100).toFixed(0)}%</span>
                    </div>
                    <div style={{
                      height: '4px',
                      background: 'var(--bg-primary)',
                      borderRadius: '2px',
                      overflow: 'hidden',
                    }}>
                      <div style={{
                        width: `${law.popularity * 100}%`,
                        height: '100%',
                        background: law.popularity > 0.6 ? 'var(--accent-green)' : 'var(--accent-yellow)',
                      }} />
                    </div>
                  </div>
                </div>

                <div style={{
                  marginTop: '10px',
                  fontSize: '11px',
                  color: 'var(--text-tertiary)',
                }}>
                  Enacted in {law.enactedYear}
                </div>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title={`Recent Legal Cases (${laws.recentCases.length})`}>
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            maxHeight: '600px',
            overflowY: 'auto',
          }}>
            {laws.recentCases.map((legalCase) => (
              <div key={legalCase.id} style={{
                padding: '14px',
                background: 'var(--bg-tertiary)',
                borderRadius: 'var(--radius-md)',
                borderLeft: `4px solid ${
                  legalCase.status === 'resolved' ? 'var(--accent-green)' :
                  legalCase.status === 'ongoing' ? 'var(--accent-blue)' :
                  'var(--accent-yellow)'
                }`,
              }}>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: '8px',
                }}>
                  <div style={{
                    fontSize: '15px',
                    fontWeight: 600,
                  }}>
                    {legalCase.type}
                  </div>
                  <span style={{
                    padding: '4px 10px',
                    background: 'var(--bg-primary)',
                    borderRadius: 'var(--radius-sm)',
                    fontSize: '11px',
                    textTransform: 'capitalize',
                    color: legalCase.status === 'resolved' ? 'var(--accent-green)' : 'var(--text-secondary)',
                  }}>
                    {legalCase.status}
                  </span>
                </div>

                {legalCase.verdict && (
                  <div style={{
                    fontSize: '13px',
                    color: 'var(--text-secondary)',
                    marginBottom: '8px',
                  }}>
                    Verdict: <span style={{ fontWeight: 600 }}>{legalCase.verdict}</span>
                  </div>
                )}

                <div style={{
                  fontSize: '11px',
                  color: 'var(--text-tertiary)',
                }}>
                  Year: {legalCase.year}
                </div>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
