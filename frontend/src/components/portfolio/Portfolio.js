import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { portfolioService } from '../../services/portfolioService';
import { PORTFOLIO_TABS } from '../../utils/constants';
import PerformanceCards from './PerformanceCards';
import HoldingsList from './HoldingsList';
import PortfolioChart from './PortfolioChart';
import LoadingSpinner from '../common/LoadingSpinner';

const Portfolio = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('holdings');
  const [portfolio, setPortfolio] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadPortfolioData = useCallback(async () => {
    if (!user) return;
    
    try {
      setLoading(true);
      setError(null);
      
      const [portfolioData, transactionsData] = await Promise.all([
        portfolioService.getPortfolio(),
        portfolioService.getTransactions()
      ]);
      
      setPortfolio(portfolioData);
      setTransactions(transactionsData || []);
    } catch (error) {
      console.error('Error loading portfolio:', error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    loadPortfolioData();
  }, [loadPortfolioData]);

  const handleRefresh = useCallback(() => {
    loadPortfolioData();
  }, [loadPortfolioData]);

  if (loading) {
    return <LoadingSpinner message="Loading portfolio..." />;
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
          Failed to load portfolio
        </h3>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
          {error}
        </p>
        <button 
          onClick={handleRefresh}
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

  const renderTabContent = () => {
    switch (activeTab) {
      case 'holdings':
        return (
          <HoldingsList 
            holdings={portfolio?.holdings || []} 
            onRefresh={handleRefresh}
          />
        );
      case 'transactions':
        return (
          <TransactionsList transactions={transactions} />
        );
      case 'performance':
        return (
          <div>
            <PortfolioChart data={portfolio?.performanceHistory || []} />
            <div style={{ marginTop: '2rem' }}>
              <PerformanceCards summary={portfolio?.summary} />
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <h1 style={{
          fontSize: '2rem',
          fontWeight: 'bold',
          color: 'var(--text-primary)'
        }}>
          Portfolio
        </h1>
      </div>

      <PerformanceCards summary={portfolio?.summary} />

      <div style={{
        backgroundColor: 'var(--background-secondary)',
        borderRadius: 'var(--border-radius-lg)',
        border: '1px solid var(--border-color)',
        overflow: 'hidden'
      }}>
        <div className="tabs">
          {PORTFOLIO_TABS.map(tab => (
            <button
              key={tab.id}
              className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div style={{ padding: '2rem' }}>
          {renderTabContent()}
        </div>
      </div>
    </div>
  );
};

const TransactionsList = ({ transactions }) => {
  if (!transactions || transactions.length === 0) {
    return (
      <div style={{
        textAlign: 'center',
        padding: '3rem',
        color: 'var(--text-secondary)'
      }}>
        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📊</div>
        <h3 style={{ marginBottom: '0.5rem' }}>No transactions yet</h3>
        <p>Your transaction history will appear here</p>
      </div>
    );
  }

  return (
    <div style={{ overflowX: 'auto' }}>
      <table className="table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Stock</th>
            <th>Type</th>
            <th>Quantity</th>
            <th>Price</th>
            <th>Total</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map(transaction => (
            <tr key={transaction.id}>
              <td>
                {new Date(transaction.transactionDate).toLocaleDateString()}
              </td>
              <td>
                <div>
                  <div style={{ fontWeight: '500' }}>
                    {transaction.stockSymbol}
                  </div>
                  <div style={{ 
                    fontSize: '0.875rem', 
                    color: 'var(--text-secondary)' 
                  }}>
                    {transaction.stockName}
                  </div>
                </div>
              </td>
              <td>
                <span className={`badge badge-${transaction.type === 'BUY' ? 'success' : 'danger'}`}>
                  {transaction.type}
                </span>
              </td>
              <td>{transaction.quantity}</td>
              <td>${transaction.price}</td>
              <td style={{ fontWeight: '500' }}>
                ${transaction.totalAmount}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Portfolio;