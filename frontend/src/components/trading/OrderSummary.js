import React from 'react';
import { formatCurrency } from '../../utils/formatters';

const OrderSummary = ({ order, type }) => {
  if (!order) return null;

  const isBuy = type === 'BUY';

  return (
    <div style={{
      padding: '1.5rem',
      backgroundColor: 'var(--background-tertiary)',
      borderRadius: 'var(--border-radius-lg)',
      border: '1px solid var(--border-color)'
    }}>
      <h3 style={{
        fontSize: '1.125rem',
        fontWeight: '600',
        color: 'var(--text-primary)',
        marginBottom: '1rem'
      }}>
        Order Summary
      </h3>

      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '0.75rem'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <span style={{ color: 'var(--text-secondary)' }}>
            Stock:
          </span>
          <span style={{ fontWeight: '500' }}>
            {order.stock.symbol}
          </span>
        </div>

        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <span style={{ color: 'var(--text-secondary)' }}>
            Quantity:
          </span>
          <span style={{ fontWeight: '500' }}>
            {order.quantity} shares
          </span>
        </div>

        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <span style={{ color: 'var(--text-secondary)' }}>
            Price per share:
          </span>
          <span style={{ fontWeight: '500' }}>
            {formatCurrency(order.price)}
          </span>
        </div>

        <div style={{
          height: '1px',
          backgroundColor: 'var(--border-color)',
          margin: '0.5rem 0'
        }} />

        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <span style={{ color: 'var(--text-secondary)' }}>
            Order Type:
          </span>
          <span style={{ fontWeight: '500' }}>
            {isBuy ? 'Buy' : 'Sell'} Order
          </span>
        </div>

        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: '1.125rem',
          fontWeight: '600',
          color: isBuy ? 'var(--success)' : 'var(--danger)',
          paddingTop: '0.5rem',
          borderTop: '2px solid var(--border-color)'
        }}>
          <span>Total Amount:</span>
          <span>{formatCurrency(order.total)}</span>
        </div>
      </div>

      <div style={{
        marginTop: '1rem',
        padding: '0.75rem',
        backgroundColor: 'var(--background-secondary)',
        borderRadius: 'var(--border-radius)',
        fontSize: '0.75rem',
        color: 'var(--text-muted)',
        lineHeight: '1.4'
      }}>
        <strong>Note:</strong> This is a market order and will be executed at the current market price. 
        The actual execution price may vary slightly from the displayed price.
      </div>
    </div>
  );
};

export default OrderSummary;