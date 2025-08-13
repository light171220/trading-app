import React, { useState } from 'react';
import { formatCurrency, formatPercentage } from '../../utils/formatters';
import { calculatePositionReturns } from '../../utils/calculations';
import Button from '../ui/Button';
import BuySellModal from '../trading/BuySellModal';

const HoldingsList = ({ holdings, onRefresh }) => {
  const [selectedStock, setSelectedStock] = useState(null);
  const [tradeType, setTradeType] = useState('BUY');
  const [showTradeModal, setShowTradeModal] = useState(false);

  const handleTrade = (holding, type) => {
    setSelectedStock({
      id: holding.stockId,
      symbol: holding.symbol,
      name: holding.name,
      price: holding.currentPrice,
      sector: holding.sector,
      changePercent: holding.dayChangePercent
    });
    setTradeType(type);
    setShowTradeModal(true);
  };

  const handleTradeSuccess = () => {
    setShowTradeModal(false);
    onRefresh();
  };

  if (!holdings || holdings.length === 0) {
    return (
      <div style={{
        textAlign: 'center',
        padding: '3rem',
        color: 'var(--text-secondary)'
      }}>
        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📊</div>
        <h3 style={{ marginBottom: '0.5rem' }}>No holdings yet</h3>
        <p>Start trading to build your portfolio</p>
      </div>
    );
  }

  return (
    <>
      <div style={{ overflowX: 'auto' }}>
        <table className="table">
          <thead>
            <tr>
              <th>Stock</th>
              <th>Quantity</th>
              <th>Avg Price</th>
              <th>Current Price</th>
              <th>Market Value</th>
              <th>Returns</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {holdings.map(holding => {
              const { returns, returnsPercent } = calculatePositionReturns(
                holding.quantity,
                holding.avgPrice,
                holding.currentPrice
              );
              const marketValue = holding.quantity * holding.currentPrice;

              return (
                <tr key={holding.id}>
                  <td>
                    <div>
                      <div style={{ fontWeight: '600', color: 'var(--text-primary)' }}>
                        {holding.symbol}
                      </div>
                      <div style={{ 
                        fontSize: '0.875rem', 
                        color: 'var(--text-secondary)' 
                      }}>
                        {holding.name}
                      </div>
                    </div>
                  </td>
                  <td style={{ fontWeight: '500' }}>
                    {holding.quantity}
                  </td>
                  <td>
                    {formatCurrency(holding.avgPrice)}
                  </td>
                  <td>
                    <div>
                      <div style={{ fontWeight: '500' }}>
                        {formatCurrency(holding.currentPrice)}
                      </div>
                      <div style={{
                        fontSize: '0.875rem',
                        color: (holding.dayChangePercent || 0) >= 0 ? 'var(--success)' : 'var(--danger)'
                      }}>
                        {formatPercentage(holding.dayChangePercent || 0)}
                      </div>
                    </div>
                  </td>
                  <td style={{ fontWeight: '500' }}>
                    {formatCurrency(marketValue)}
                  </td>
                  <td>
                    <div>
                      <div style={{
                        fontWeight: '500',
                        color: returns >= 0 ? 'var(--success)' : 'var(--danger)'
                      }}>
                        {formatCurrency(returns)}
                      </div>
                      <div style={{
                        fontSize: '0.875rem',
                        color: returns >= 0 ? 'var(--success)' : 'var(--danger)'
                      }}>
                        {formatPercentage(returnsPercent)}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <Button
                        variant="success"
                        size="small"
                        onClick={() => handleTrade(holding, 'BUY')}
                      >
                        Buy
                      </Button>
                      <Button
                        variant="danger"
                        size="small"
                        onClick={() => handleTrade(holding, 'SELL')}
                      >
                        Sell
                      </Button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {showTradeModal && (
        <BuySellModal
          isOpen={showTradeModal}
          stock={selectedStock}
          type={tradeType}
          onClose={() => setShowTradeModal(false)}
          onSuccess={handleTradeSuccess}
        />
      )}
    </>
  );
};

export default HoldingsList;