import React from 'react';
import { formatCurrency, formatPercentage } from '../../utils/formatters';
import { calculateReturns } from '../../utils/calculations';
import Card from '../ui/Card';
import Button from '../ui/Button';

const PortfolioSummary = ({ summary, loading, error, onAddFunds }) => {
  if (loading) {
    return (
      <div>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '1.5rem'
        }}>
          <h2 style={{
            fontSize: '1.5rem',
            fontWeight: '600',
            color: 'var(--text-primary)'
          }}>
            Portfolio Overview
          </h2>
        </div>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '1.5rem'
        }}>
          {[1, 2, 3, 4].map(i => (
            <Card key={i}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '1rem'
              }}>
                <div style={{
                  width: '2rem',
                  height: '2rem',
                  backgroundColor: 'var(--background-tertiary)',
                  borderRadius: '50%'
                }} />
              </div>
              <div style={{
                backgroundColor: 'var(--background-tertiary)',
                height: '1rem',
                borderRadius: 'var(--border-radius)',
                marginBottom: '0.5rem'
              }} />
              <div style={{
                backgroundColor: 'var(--background-tertiary)',
                height: '2rem',
                borderRadius: 'var(--border-radius)'
              }} />
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div>
        <h2 style={{
          fontSize: '1.5rem',
          fontWeight: '600',
          color: 'var(--text-primary)',
          marginBottom: '1.5rem'
        }}>
          Portfolio Overview
        </h2>
        <Card>
          <div style={{
            textAlign: 'center',
            padding: '2rem',
            color: 'var(--text-secondary)'
          }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>⚠️</div>
            <h3 style={{ marginBottom: '0.5rem' }}>Failed to load portfolio</h3>
            <p>Please try refreshing the page</p>
          </div>
        </Card>
      </div>
    );
  }

  const { returns, returnsPercent } = calculateReturns(
    summary?.portfolioValue || 0,
    summary?.totalInvested || 0
  );

  const summaryCards = [
    {
      title: 'Portfolio Value',
      value: formatCurrency(summary?.portfolioValue || 0),
      icon: '💼',
      color: 'var(--primary)'
    },
    {
      title: 'Total Returns',
      value: formatCurrency(returns),
      subtitle: formatPercentage(returnsPercent),
      icon: returns >= 0 ? '📈' : '📉',
      color: returns >= 0 ? 'var(--success)' : 'var(--danger)'
    },
    {
      title: 'Available Balance',
      value: formatCurrency(summary?.availableBalance || 0),
      icon: '💰',
      color: 'var(--warning)',
      action: onAddFunds ? { label: 'Add Funds', onClick: onAddFunds } : null
    },
    {
      title: 'Total Invested',
      value: formatCurrency(summary?.totalInvested || 0),
      icon: '🎯',
      color: 'var(--text-secondary)'
    }
  ];

  return (
    <div>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '1.5rem'
      }}>
        <h2 style={{
          fontSize: '1.5rem',
          fontWeight: '600',
          color: 'var(--text-primary)'
        }}>
          Portfolio Overview
        </h2>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '1.5rem'
      }}>
        {summaryCards.map((card, index) => (
          <Card key={index}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '1rem'
            }}>
              <div style={{
                fontSize: '2rem'
              }}>
                {card.icon}
              </div>
              {card.action && (
                <Button 
                  variant="outline" 
                  size="small" 
                  onClick={card.action.onClick}
                >
                  {card.action.label}
                </Button>
              )}
            </div>

            <div>
              <div style={{
                fontSize: '0.875rem',
                color: 'var(--text-secondary)',
                marginBottom: '0.5rem'
              }}>
                {card.title}
              </div>
              
              <div style={{
                fontSize: '1.75rem',
                fontWeight: 'bold',
                color: card.color,
                marginBottom: '0.25rem'
              }}>
                {card.value}
              </div>
              
              {card.subtitle && (
                <div style={{
                  fontSize: '0.875rem',
                  color: card.color,
                  fontWeight: '500'
                }}>
                  {card.subtitle}
                </div>
              )}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default PortfolioSummary;