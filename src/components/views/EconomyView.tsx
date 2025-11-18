import { motion } from 'framer-motion';
import type { Economy } from '../../types';
import SectionCard from '../ui/SectionCard';

interface EconomyViewProps {
  economy: Economy;
  population: number;
}

export default function EconomyView({ economy, population }: EconomyViewProps) {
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
        💰 Economy
      </motion.h2>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '24px',
      }}>
        <SectionCard title="Economic Overview">
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '20px',
          }}>
            <div>
              <div style={{
                fontSize: '12px',
                color: 'var(--text-tertiary)',
                marginBottom: '6px',
              }}>
                Total GDP
              </div>
              <div style={{
                fontSize: '28px',
                fontWeight: 800,
                color: 'var(--accent-green)',
              }}>
                ${economy.gdp.toLocaleString()}M
              </div>
            </div>
            <div>
              <div style={{
                fontSize: '12px',
                color: 'var(--text-tertiary)',
                marginBottom: '6px',
              }}>
                GDP per Capita
              </div>
              <div style={{
                fontSize: '28px',
                fontWeight: 800,
                color: 'var(--accent-blue)',
              }}>
                ${economy.gdpPerCapita.toLocaleString()}
              </div>
            </div>
            <div>
              <div style={{
                fontSize: '12px',
                color: 'var(--text-tertiary)',
                marginBottom: '6px',
              }}>
                GDP Growth
              </div>
              <div style={{
                fontSize: '24px',
                fontWeight: 700,
                color: economy.gdpGrowth > 0 ? 'var(--accent-green)' : 'var(--accent-red)',
              }}>
                {economy.gdpGrowth > 0 ? '+' : ''}{(economy.gdpGrowth * 100).toFixed(2)}%
              </div>
            </div>
            <div>
              <div style={{
                fontSize: '12px',
                color: 'var(--text-tertiary)',
                marginBottom: '6px',
              }}>
                Inflation Rate
              </div>
              <div style={{
                fontSize: '24px',
                fontWeight: 700,
                color: economy.inflation > 0.05 ? 'var(--accent-red)' : 'var(--accent-green)',
              }}>
                {(economy.inflation * 100).toFixed(2)}%
              </div>
            </div>
          </div>
        </SectionCard>

        <SectionCard title="Labor Market">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: '10px',
              }}>
                <span style={{
                  fontSize: '12px',
                  color: 'var(--text-tertiary)',
                }}>
                  Unemployment Rate
                </span>
                <span style={{
                  fontSize: '20px',
                  fontWeight: 700,
                  color: economy.unemployment > 0.08 ? 'var(--accent-red)' : 'var(--accent-green)',
                }}>
                  {(economy.unemployment * 100).toFixed(1)}%
                </span>
              </div>
              <div style={{
                height: '10px',
                background: 'var(--bg-primary)',
                borderRadius: '5px',
                overflow: 'hidden',
              }}>
                <div style={{
                  width: `${economy.unemployment * 100}%`,
                  height: '100%',
                  background: economy.unemployment > 0.08 ? 'var(--accent-red)' : 'var(--accent-green)',
                }} />
              </div>
            </div>
            <div>
              <div style={{
                fontSize: '12px',
                color: 'var(--text-tertiary)',
                marginBottom: '8px',
              }}>
                Employed Population
              </div>
              <div style={{
                fontSize: '24px',
                fontWeight: 700,
              }}>
                {Math.floor(population * (1 - economy.unemployment)).toLocaleString()}
              </div>
            </div>
            <div>
              <div style={{
                fontSize: '12px',
                color: 'var(--text-tertiary)',
                marginBottom: '8px',
              }}>
                Total Businesses
              </div>
              <div style={{
                fontSize: '24px',
                fontWeight: 700,
              }}>
                {economy.businesses.length.toLocaleString()}
              </div>
            </div>
          </div>
        </SectionCard>

        <SectionCard title="Industries">
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
          }}>
            {economy.mainIndustries.map((industry, index) => (
              <div key={industry.name}>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: '8px',
                }}>
                  <div>
                    <div style={{
                      fontSize: '15px',
                      fontWeight: 600,
                      marginBottom: '4px',
                    }}>
                      {industry.name}
                    </div>
                    <div style={{
                      fontSize: '11px',
                      color: 'var(--text-tertiary)',
                      textTransform: 'capitalize',
                    }}>
                      {industry.sector} sector
                    </div>
                  </div>
                  <div style={{
                    textAlign: 'right',
                  }}>
                    <div style={{
                      fontSize: '18px',
                      fontWeight: 700,
                      color: 'var(--accent-blue)',
                    }}>
                      {(industry.contribution * 100).toFixed(1)}%
                    </div>
                    <div style={{
                      fontSize: '11px',
                      color: industry.growth > 0 ? 'var(--accent-green)' : 'var(--accent-red)',
                    }}>
                      {industry.growth > 0 ? '↗' : '↘'} {(industry.growth * 100).toFixed(1)}%
                    </div>
                  </div>
                </div>
                <div style={{
                  height: '8px',
                  background: 'var(--bg-primary)',
                  borderRadius: '4px',
                  overflow: 'hidden',
                }}>
                  <div style={{
                    width: `${industry.contribution * 100}%`,
                    height: '100%',
                    background: `hsl(${index * 60}, 70%, 60%)`,
                    transition: 'width var(--transition-base)',
                  }} />
                </div>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Wealth Distribution">
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
          }}>
            <div>
              <div style={{
                fontSize: '12px',
                color: 'var(--text-tertiary)',
                marginBottom: '10px',
              }}>
                Gini Coefficient
              </div>
              <div style={{
                fontSize: '32px',
                fontWeight: 800,
                color: economy.wealthDistribution.giniCoefficient > 0.5 ? 'var(--accent-red)' : 'var(--accent-green)',
              }}>
                {economy.wealthDistribution.giniCoefficient.toFixed(2)}
              </div>
              <div style={{
                fontSize: '12px',
                color: 'var(--text-tertiary)',
                marginTop: '4px',
              }}>
                {economy.wealthDistribution.giniCoefficient > 0.5 ? 'High inequality' : 'Moderate inequality'}
              </div>
            </div>

            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '14px',
            }}>
              <div>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: '6px',
                }}>
                  <span style={{ fontSize: '13px' }}>Top 1%</span>
                  <span style={{ fontSize: '14px', fontWeight: 600 }}>
                    {(economy.wealthDistribution.top1Percent * 100).toFixed(1)}%
                  </span>
                </div>
                <div style={{
                  height: '6px',
                  background: 'var(--bg-primary)',
                  borderRadius: '3px',
                  overflow: 'hidden',
                }}>
                  <div style={{
                    width: `${economy.wealthDistribution.top1Percent * 100}%`,
                    height: '100%',
                    background: 'var(--accent-purple)',
                  }} />
                </div>
              </div>

              <div>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: '6px',
                }}>
                  <span style={{ fontSize: '13px' }}>Top 10%</span>
                  <span style={{ fontSize: '14px', fontWeight: 600 }}>
                    {(economy.wealthDistribution.top10Percent * 100).toFixed(1)}%
                  </span>
                </div>
                <div style={{
                  height: '6px',
                  background: 'var(--bg-primary)',
                  borderRadius: '3px',
                  overflow: 'hidden',
                }}>
                  <div style={{
                    width: `${economy.wealthDistribution.top10Percent * 100}%`,
                    height: '100%',
                    background: 'var(--accent-blue)',
                  }} />
                </div>
              </div>

              <div>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: '6px',
                }}>
                  <span style={{ fontSize: '13px' }}>Middle 40%</span>
                  <span style={{ fontSize: '14px', fontWeight: 600 }}>
                    {(economy.wealthDistribution.middle40Percent * 100).toFixed(1)}%
                  </span>
                </div>
                <div style={{
                  height: '6px',
                  background: 'var(--bg-primary)',
                  borderRadius: '3px',
                  overflow: 'hidden',
                }}>
                  <div style={{
                    width: `${economy.wealthDistribution.middle40Percent * 100}%`,
                    height: '100%',
                    background: 'var(--accent-green)',
                  }} />
                </div>
              </div>

              <div>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: '6px',
                }}>
                  <span style={{ fontSize: '13px' }}>Bottom 50%</span>
                  <span style={{ fontSize: '14px', fontWeight: 600 }}>
                    {(economy.wealthDistribution.bottom50Percent * 100).toFixed(1)}%
                  </span>
                </div>
                <div style={{
                  height: '6px',
                  background: 'var(--bg-primary)',
                  borderRadius: '3px',
                  overflow: 'hidden',
                }}>
                  <div style={{
                    width: `${economy.wealthDistribution.bottom50Percent * 100}%`,
                    height: '100%',
                    background: 'var(--accent-yellow)',
                  }} />
                </div>
              </div>
            </div>
          </div>
        </SectionCard>

        <SectionCard title="Public Budget">
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
          }}>
            <div>
              <div style={{
                fontSize: '12px',
                color: 'var(--text-tertiary)',
                marginBottom: '6px',
              }}>
                Total Budget
              </div>
              <div style={{
                fontSize: '28px',
                fontWeight: 800,
                color: 'var(--accent-cyan)',
              }}>
                ${economy.publicBudget.total.toLocaleString()}M
              </div>
              <div style={{
                fontSize: '12px',
                color: 'var(--text-tertiary)',
                marginTop: '4px',
              }}>
                Tax Rate: {(economy.taxRate * 100).toFixed(1)}%
              </div>
            </div>

            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
            }}>
              {[
                { name: 'Education', value: economy.publicBudget.education, color: 'var(--accent-blue)' },
                { name: 'Healthcare', value: economy.publicBudget.healthcare, color: 'var(--accent-green)' },
                { name: 'Infrastructure', value: economy.publicBudget.infrastructure, color: 'var(--accent-yellow)' },
                { name: 'Security', value: economy.publicBudget.security, color: 'var(--accent-red)' },
                { name: 'Welfare', value: economy.publicBudget.welfare, color: 'var(--accent-purple)' },
                { name: 'Administration', value: economy.publicBudget.administration, color: 'var(--accent-cyan)' },
              ].map((item) => (
                <div key={item.name}>
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginBottom: '6px',
                  }}>
                    <span style={{ fontSize: '13px' }}>{item.name}</span>
                    <span style={{ fontSize: '14px', fontWeight: 600 }}>
                      ${item.value.toLocaleString()}M ({((item.value / economy.publicBudget.total) * 100).toFixed(1)}%)
                    </span>
                  </div>
                  <div style={{
                    height: '6px',
                    background: 'var(--bg-primary)',
                    borderRadius: '3px',
                    overflow: 'hidden',
                  }}>
                    <div style={{
                      width: `${(item.value / economy.publicBudget.total) * 100}%`,
                      height: '100%',
                      background: item.color,
                    }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </SectionCard>

        <SectionCard title="Top Businesses">
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            maxHeight: '500px',
            overflowY: 'auto',
          }}>
            {economy.businesses
              .sort((a, b) => b.revenue - a.revenue)
              .slice(0, 15)
              .map((business) => (
                <div key={business.id} style={{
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
                      {business.name}
                    </div>
                    <span style={{
                      padding: '4px 8px',
                      background: 'var(--bg-primary)',
                      borderRadius: 'var(--radius-sm)',
                      fontSize: '11px',
                      color: 'var(--text-secondary)',
                    }}>
                      {business.type}
                    </span>
                  </div>
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: '12px',
                    color: 'var(--text-tertiary)',
                  }}>
                    <span>{business.employees.toLocaleString()} employees</span>
                    <span style={{
                      color: 'var(--accent-green)',
                      fontWeight: 600,
                    }}>
                      ${(business.revenue / 1000000).toFixed(1)}M
                    </span>
                  </div>
                </div>
              ))}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
