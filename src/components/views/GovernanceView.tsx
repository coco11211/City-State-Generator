import { motion } from 'framer-motion';
import type { Governance } from '../../types';
import SectionCard from '../ui/SectionCard';

interface GovernanceViewProps {
  governance: Governance;
}

export default function GovernanceView({ governance }: GovernanceViewProps) {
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
        ⚖️ Governance
      </motion.h2>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
        gap: '24px',
      }}>
        <SectionCard title="Government Structure">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div>
              <div style={{
                fontSize: '12px',
                color: 'var(--text-tertiary)',
                marginBottom: '6px',
              }}>
                Type
              </div>
              <div style={{
                fontSize: '22px',
                fontWeight: 700,
                textTransform: 'capitalize',
              }}>
                {governance.type}
              </div>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr 1fr',
              gap: '16px',
            }}>
              <div>
                <div style={{
                  fontSize: '11px',
                  color: 'var(--text-tertiary)',
                  marginBottom: '6px',
                }}>
                  Approval
                </div>
                <div style={{
                  fontSize: '24px',
                  fontWeight: 700,
                  color: governance.approvalRating > 0.5 ? 'var(--accent-green)' : 'var(--accent-red)',
                }}>
                  {(governance.approvalRating * 100).toFixed(0)}%
                </div>
              </div>
              <div>
                <div style={{
                  fontSize: '11px',
                  color: 'var(--text-tertiary)',
                  marginBottom: '6px',
                }}>
                  Stability
                </div>
                <div style={{
                  fontSize: '24px',
                  fontWeight: 700,
                  color: 'var(--accent-blue)',
                }}>
                  {(governance.stability * 100).toFixed(0)}%
                </div>
              </div>
              <div>
                <div style={{
                  fontSize: '11px',
                  color: 'var(--text-tertiary)',
                  marginBottom: '6px',
                }}>
                  Corruption
                </div>
                <div style={{
                  fontSize: '24px',
                  fontWeight: 700,
                  color: 'var(--accent-yellow)',
                }}>
                  {(governance.corruption * 100).toFixed(0)}%
                </div>
              </div>
            </div>
          </div>
        </SectionCard>

        <SectionCard title="Leadership">
          <div>
            <div style={{
              padding: '16px',
              background: 'var(--bg-tertiary)',
              borderRadius: 'var(--radius-md)',
              marginBottom: '16px',
            }}>
              <div style={{
                fontSize: '20px',
                fontWeight: 700,
                marginBottom: '8px',
              }}>
                {governance.leader.name}
              </div>
              <div style={{
                fontSize: '14px',
                color: 'var(--text-secondary)',
                marginBottom: '12px',
              }}>
                {governance.leader.role} • Age {governance.leader.age}
              </div>
              <div style={{
                fontSize: '13px',
                color: 'var(--text-tertiary)',
                marginBottom: '12px',
              }}>
                {governance.leader.background}
              </div>
              <div style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '6px',
              }}>
                {governance.leader.traits.map((trait) => (
                  <span key={trait} style={{
                    padding: '4px 10px',
                    background: 'var(--bg-primary)',
                    borderRadius: 'var(--radius-sm)',
                    fontSize: '12px',
                    color: 'var(--text-secondary)',
                  }}>
                    {trait}
                  </span>
                ))}
              </div>
            </div>

            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              padding: '12px 16px',
              background: 'var(--bg-primary)',
              borderRadius: 'var(--radius-md)',
            }}>
              <span style={{
                fontSize: '13px',
                color: 'var(--text-tertiary)',
              }}>
                Years in Office
              </span>
              <span style={{
                fontSize: '14px',
                fontWeight: 600,
              }}>
                {governance.leader.yearsInOffice}
              </span>
            </div>
          </div>
        </SectionCard>

        <SectionCard title={`Council Members (${governance.councilMembers.length})`}>
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            maxHeight: '400px',
            overflowY: 'auto',
          }}>
            {governance.councilMembers.map((member) => (
              <div key={member.id} style={{
                padding: '14px',
                background: 'var(--bg-tertiary)',
                borderRadius: 'var(--radius-md)',
                borderLeft: `3px solid ${
                  member.approvalRating > 0.6 ? 'var(--accent-green)' :
                  member.approvalRating > 0.4 ? 'var(--accent-yellow)' :
                  'var(--accent-red)'
                }`,
              }}>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: '6px',
                }}>
                  <div style={{
                    fontSize: '15px',
                    fontWeight: 600,
                  }}>
                    {member.name}
                  </div>
                  <div style={{
                    fontSize: '13px',
                    color: 'var(--text-secondary)',
                  }}>
                    {(member.approvalRating * 100).toFixed(0)}%
                  </div>
                </div>
                <div style={{
                  fontSize: '12px',
                  color: 'var(--text-tertiary)',
                }}>
                  Age {member.age} • {member.yearsInOffice} years
                </div>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title={`Political Factions (${governance.factions.length})`}>
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
          }}>
            {governance.factions.map((faction) => (
              <div key={faction.id} style={{
                padding: '16px',
                background: 'var(--bg-tertiary)',
                borderRadius: 'var(--radius-md)',
                borderLeft: `4px solid ${faction.color}`,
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
                      {faction.name}
                    </div>
                    <div style={{
                      fontSize: '12px',
                      color: 'var(--text-tertiary)',
                    }}>
                      {faction.members.toLocaleString()} members
                    </div>
                  </div>
                  <div style={{
                    fontSize: '20px',
                    fontWeight: 700,
                    color: faction.color,
                  }}>
                    {(faction.influence * 100).toFixed(0)}%
                  </div>
                </div>
                <div style={{
                  height: '4px',
                  background: 'var(--bg-primary)',
                  borderRadius: '2px',
                  overflow: 'hidden',
                  marginBottom: '12px',
                }}>
                  <div style={{
                    width: `${faction.influence * 100}%`,
                    height: '100%',
                    background: faction.color,
                  }} />
                </div>
                <div style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '6px',
                }}>
                  {faction.goals.slice(0, 3).map((goal) => (
                    <span key={goal} style={{
                      padding: '4px 8px',
                      background: 'var(--bg-primary)',
                      borderRadius: 'var(--radius-sm)',
                      fontSize: '11px',
                      color: 'var(--text-secondary)',
                    }}>
                      {goal}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title={`Active Policies (${governance.policies.length})`}>
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            maxHeight: '500px',
            overflowY: 'auto',
          }}>
            {governance.policies.map((policy) => (
              <div key={policy.id} style={{
                padding: '14px',
                background: 'var(--bg-tertiary)',
                borderRadius: 'var(--radius-md)',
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
                    {policy.name}
                  </div>
                  <span style={{
                    padding: '4px 8px',
                    background: 'var(--bg-primary)',
                    borderRadius: 'var(--radius-sm)',
                    fontSize: '11px',
                    textTransform: 'capitalize',
                    color: 'var(--text-secondary)',
                  }}>
                    {policy.category}
                  </span>
                </div>
                <div style={{
                  fontSize: '12px',
                  color: 'var(--text-secondary)',
                  marginBottom: '10px',
                }}>
                  {policy.description}
                </div>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}>
                  <div style={{
                    fontSize: '11px',
                    color: 'var(--text-tertiary)',
                  }}>
                    Enacted {policy.enactedYear}
                  </div>
                  <div style={{
                    fontSize: '13px',
                    fontWeight: 600,
                    color: policy.supportLevel > 0.6 ? 'var(--accent-green)' : 'var(--accent-yellow)',
                  }}>
                    {(policy.supportLevel * 100).toFixed(0)}% support
                  </div>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
