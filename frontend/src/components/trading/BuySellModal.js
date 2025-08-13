import React, { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import Modal from '../ui/Modal';
import TradeForm from './TradeForm';
import OrderSummary from './OrderSummary';

const BuySellModal = ({ isOpen, stock, type, onClose, onSuccess }) => {
  const { user } = useAuth();
  const [orderData, setOrderData] = useState(null);

  if (!stock) return null;

  const title = `${type === 'BUY' ? 'Buy' : 'Sell'} ${stock.symbol}`;

  return (
    <Modal 
      isOpen={isOpen} 
      onClose={onClose} 
      title={title}
      className="trade-modal"
    >
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '1.5rem'
      }}>
        <div style={{
          padding: '1rem',
          backgroundColor: 'var(--background-tertiary)',
          borderRadius: 'var(--border-radius)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div>
            <div style={{
              fontSize: '1.125rem',
              fontWeight: '600',
              color: 'var(--text-primary)',
              marginBottom: '0.25rem'
            }}>
              {stock.name}
            </div>
            <div style={{
              fontSize: '0.875rem',
              color: 'var(--text-secondary)'
            }}>
              {stock.symbol} • {stock.sector}
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{
              fontSize: '1.25rem',
              fontWeight: 'bold',
              color: 'var(--text-primary)'
            }}>
              ${stock.price}
            </div>
            <div style={{
              fontSize: '0.875rem',
              color: stock.changePercent >= 0 ? 'var(--success)' : 'var(--danger)'
            }}>
              {stock.changePercent >= 0 ? '+' : ''}{stock.changePercent?.toFixed(2)}%
            </div>
          </div>
        </div>

        <TradeForm
          stock={stock}
          type={type}
          user={user}
          onOrderUpdate={setOrderData}
          onSuccess={onSuccess}
          onCancel={onClose}
        />

        {orderData && (
          <OrderSummary 
            order={orderData}
            type={type}
          />
        )}
      </div>
    </Modal>
  );
};

export default BuySellModal;