import React from 'react';
import { formatCurrency, formatPercentage } from '../../utils/formatters';
import Card from '../ui/Card';
import Button from '../ui/Button';
import StockChart from './StockChart';

const StockCard = ({ stock, onBuy, onSell }) => {
  if (!stock) {
    return null;
  }

  const isPositive = (stock.changePercent || 0) >= 0;
  const changeColor = isPositive ? 'var(--success)' : 'var(--danger)';

  return (
    <Card hover>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: '1rem'
      }}>
        <div>
          <h3 style={{
            fontSize: '1.125rem',
            fontWeight: '600',
            color: 'var(--text-primary)',
            marginBottom: '0.25rem'
          }}>
            {stock.symbol || 'N/A'}
          </h3>
          <p style={{
            fontSize: '0.875rem',
            color: 'var(--text-secondary)',
            marginBottom: '0.5rem'
          }}>
            {stock.name || 'Unknown Stock'}
          </p>
          <span style={{
            fontSize: '0.75rem',
            padding: '0.25rem 0.5rem',
            backgroundColor: 'var(--background-tertiary)',
            borderRadius: 'var(--border-radius)',
            color: 'var(--text-secondary)'
          }}>
            {stock.sector || 'Unknown'}
          </span>
        </div>

        <div style={{ textAlign: 'right' }}>
          <div style={{
            fontSize: '1.5rem',
            fontWeight: 'bold',
            color: 'var(--text-primary)',
            marginBottom: '0.25rem'
          }}>
            {formatCurrency(stock.price || 0)}
          </div>
          <div style={{
            fontSize: '0.875rem',
            color: changeColor,
            fontWeight: '500'
          }}>
            {isPositive ? '+' : ''}{formatCurrency(stock.change || 0)}
          </div>
          <div style={{
            fontSize: '0.875rem',
            color: changeColor,
            fontWeight: '500'
          }}>
            ({formatPercentage(stock.changePercent || 0)})
          </div>
        </div>
      </div>

      <div style={{
        height: '60px',
        marginBottom: '1rem'
      }}>
        <StockChart data={stock.priceHistory || []} />
      </div>

      <div style={{
        display: 'flex',
        gap: '0.5rem'
      }}>
        <Button
          variant="success"
          size="small"
          onClick={onBuy}
          style={{ flex: 1 }}
        >
          Buy
        </Button>
        <Button
          variant="danger"
          size="small"
          onClick={onSell}
          style={{ flex: 1 }}
        >
          Sell
        </Button>
      </div>
    </Card>
  );
};

export default StockCard;