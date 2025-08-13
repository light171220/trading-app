import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { stockService } from '../../services/stockService';
import { portfolioService } from '../../services/portfolioService';
import WelcomeSection from './WelcomeSection';
import PortfolioSummary from './PortfolioSummary';
import StockList from './StockList';
import LoadingSpinner from '../common/LoadingSpinner';
import BuySellModal from '../trading/BuySellModal';

const Dashboard = () => {
  const { user } = useAuth();
  const [selectedStock, setSelectedStock] = useState(null);
  const [tradeType, setTradeType] = useState('BUY');
  const [showTradeModal, setShowTradeModal] = useState(false);
  
  const [stocks, setStocks] = useState([]);
  const [portfolioSummary, setPortfolioSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadData = useCallback(async () => {
    if (!user) return;
    
    try {
      setLoading(true);
      setError(null);
      
      const [stocksData, summaryData] = await Promise.all([
        stockService.getAllStocks(),
        portfolioService.getPortfolioSummary()
      ]);
      
      setStocks(stocksData || []);
      setPortfolioSummary(summaryData);
    } catch (error) {
      console.error('Error loading dashboard data:', error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleStockAction = useCallback((stock, type) => {
    setSelectedStock(stock);
    setTradeType(type);
    setShowTradeModal(true);
  }, []);

  const handleTradeSuccess = useCallback(async () => {
    setShowTradeModal(false);
    setSelectedStock(null);
    
    try {
      const summaryData = await portfolioService.getPortfolioSummary();
      setPortfolioSummary(summaryData);
    } catch (error) {
      console.error('Error refreshing portfolio:', error);
    }
  }, []);

  const handleModalClose = useCallback(() => {
    setShowTradeModal(false);
    setSelectedStock(null);
  }, []);

  if (loading) {
    return <LoadingSpinner message="Loading dashboard..." />;
  }

  if (error) {
    return (
      <div style={{
        padding: '2rem',
        textAlign: 'center',
        backgroundColor: 'var(--background-secondary)',
        borderRadius: 'var(--border-radius-lg)',
        border: '1px solid var(--border-color)'
      }}>
        <h3 style={{ color: 'var(--danger)', marginBottom: '1rem' }}>
          Failed to load dashboard
        </h3>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
          {error}
        </p>
        <button 
          onClick={loadData}
          style={{
            backgroundColor: 'var(--primary)',
            color: 'white',
            border: 'none',
            padding: '0.75rem 1.5rem',
            borderRadius: 'var(--border-radius)',
            cursor: 'pointer'
          }}
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <WelcomeSection user={user} />
      
      <PortfolioSummary 
        summary={portfolioSummary} 
        loading={false}
        error={null}
      />
      
      <StockList 
        stocks={stocks} 
        loading={false}
        error={null}
        onBuy={(stock) => handleStockAction(stock, 'BUY')}
        onSell={(stock) => handleStockAction(stock, 'SELL')}
      />

      {showTradeModal && selectedStock && (
        <BuySellModal
          isOpen={showTradeModal}
          stock={selectedStock}
          type={tradeType}
          onClose={handleModalClose}
          onSuccess={handleTradeSuccess}
        />
      )}
    </div>
  );
};

export default Dashboard;