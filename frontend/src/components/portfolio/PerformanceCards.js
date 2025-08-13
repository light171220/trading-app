import React from 'react';
import { formatCurrency, formatPercentage } from '../../utils/formatters';
import { calculateReturns } from '../../utils/calculations';
import Card from '../ui/Card';

const PerformanceCards = ({ summary }) => {
  if (!summary) {
    return (
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '1.5rem'
      }}>
        {[1, 2, 3, 4].map(i => (
          <Card key={i} style={{ height: '100px' }}>
            <div style={{
              backgroundColor: 'var(--background-tertiary)',
              height: '20px',
              borderRadius: 'var(--border-radius)',
              marginBottom: '0.5rem'
            }} />
            <div style={{
              backgroundColor: 'var(--background-tertiary)',
              height: '24px',
              borderRadius: 'var(--border-radius)'
            }} />
          </Card>
        ))}
      </div>
    );
  }

  const { returns, returnsPercent } = calculateReturns(
    summary.currentValue || 0,
    summary.totalInvested || 0
  );

  const performanceCards = [
    {
      title: 'Current Value',
      value: formatCurrency(summary.currentValue || 0),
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
      title: 'Day\'s Change',
      value: formatCurrency(summary.dayChange || 0),
      subtitle: formatPercentage(summary.dayChangePercent || 0),
      icon: (summary.dayChange || 0) >= 0 ? '⬆️' : '⬇️',
      color: (summary.dayChange || 0) >= 0 ? 'var(--success)' : 'var(--danger)'
    },
    {
      title: 'Total Invested',
      value: formatCurrency(summary.totalInvested || 0),
      icon: '🎯',
      color: 'var(--warning)'
    }
  ];

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '1.5rem'
    }}>
      {performanceCards.map((card, index) => (
        <Card key={index}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            marginBottom: '0.75rem'
          }}>
            <span style={{ fontSize: '1.5rem' }}>
              {card.icon}
            </span>
            <span style={{
              fontSize: '0.875rem',
              color: 'var(--text-secondary)',
              fontWeight: '500'
            }}>
              {card.title}
            </span>
          </div>

          <div style={{
            fontSize: '1.5rem',
            fontWeight: 'bold',
            color: card.color,
            marginBottom: card.subtitle ? '0.25rem' : 0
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
        </Card>
      ))}
    </div>
  );
};

export default PerformanceCards;