import React, { useState, useMemo } from 'react';
import { useDebounce } from '../../hooks/useDebounce';
import StockCard from '../stocks/StockCard';
import StockFilters from '../stocks/StockFilters';
import Card from '../ui/Card';

const StockList = ({ stocks, loading, error, onBuy, onSell }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSector, setSelectedSector] = useState('');
  const [sortBy, setSortBy] = useState('name');
  
  const debouncedSearchTerm = useDebounce(searchTerm, 300);

  const filteredAndSortedStocks = useMemo(() => {
    if (!stocks || stocks.length === 0) return [];

    let filtered = stocks.filter(stock => {
      const matchesSearch = stock.name?.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) ||
                           stock.symbol?.toLowerCase().includes(debouncedSearchTerm.toLowerCase());
      const matchesSector = !selectedSector || stock.sector === selectedSector;
      
      return matchesSearch && matchesSector;
    });

    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return (a.name || '').localeCompare(b.name || '');
        case 'price':
          return (b.price || 0) - (a.price || 0);
        case 'change':
          return (b.changePercent || 0) - (a.changePercent || 0);
        case 'sector':
          return (a.sector || '').localeCompare(b.sector || '');
        default:
          return 0;
      }
    });

    return filtered;
  }, [stocks, debouncedSearchTerm, selectedSector, sortBy]);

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
            Market Stocks
          </h2>
          <div style={{
            width: '100px',
            height: '20px',
            backgroundColor: 'var(--background-tertiary)',
            borderRadius: 'var(--border-radius)'
          }} />
        </div>

        <div style={{
          display: 'flex',
          gap: '1rem',
          marginBottom: '2rem',
          flexWrap: 'wrap'
        }}>
          {[1, 2, 3].map(i => (
            <div key={i} style={{
              flex: i === 1 ? '1' : 'none',
              minWidth: i === 1 ? '250px' : '150px',
              height: '40px',
              backgroundColor: 'var(--background-tertiary)',
              borderRadius: 'var(--border-radius)'
            }} />
          ))}
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
          gap: '1.5rem'
        }}>
          {[1, 2, 3, 4, 5, 6].map(i => (
            <Card key={i}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                marginBottom: '1rem'
              }}>
                <div style={{ flex: 1 }}>
                  <div style={{
                    backgroundColor: 'var(--background-tertiary)',
                    height: '1.5rem',
                    borderRadius: 'var(--border-radius)',
                    marginBottom: '0.5rem',
                    width: '60%'
                  }} />
                  <div style={{
                    backgroundColor: 'var(--background-tertiary)',
                    height: '1rem',
                    borderRadius: 'var(--border-radius)',
                    marginBottom: '0.5rem',
                    width: '80%'
                  }} />
                  <div style={{
                    backgroundColor: 'var(--background-tertiary)',
                    height: '1rem',
                    borderRadius: 'var(--border-radius)',
                    width: '40%'
                  }} />
                </div>
                <div>
                  <div style={{
                    backgroundColor: 'var(--background-tertiary)',
                    height: '2rem',
                    borderRadius: 'var(--border-radius)',
                    width: '80px',
                    marginBottom: '0.5rem'
                  }} />
                  <div style={{
                    backgroundColor: 'var(--background-tertiary)',
                    height: '1rem',
                    borderRadius: 'var(--border-radius)',
                    width: '60px'
                  }} />
                </div>
              </div>
              <div style={{
                backgroundColor: 'var(--background-tertiary)',
                height: '60px',
                borderRadius: 'var(--border-radius)',
                marginBottom: '1rem'
              }} />
              <div style={{
                display: 'flex',
                gap: '0.5rem'
              }}>
                <div style={{
                  backgroundColor: 'var(--background-tertiary)',
                  height: '36px',
                  borderRadius: 'var(--border-radius)',
                  flex: 1
                }} />
                <div style={{
                  backgroundColor: 'var(--background-tertiary)',
                  height: '36px',
                  borderRadius: 'var(--border-radius)',
                  flex: 1
                }} />
              </div>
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
          Market Stocks
        </h2>
        <Card>
          <div style={{
            textAlign: 'center',
            padding: '3rem',
            color: 'var(--text-secondary)'
          }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>⚠️</div>
            <h3 style={{ marginBottom: '0.5rem' }}>Failed to load stocks</h3>
            <p>Please try refreshing the page</p>
          </div>
        </Card>
      </div>
    );
  }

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
          Market Stocks
        </h2>
        
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          color: 'var(--text-secondary)',
          fontSize: '0.875rem'
        }}>
          <span style={{
            width: '8px',
            height: '8px',
            borderRadius: '50%',
            backgroundColor: 'var(--success)',
            display: 'inline-block'
          }} />
          Market Open
        </div>
      </div>

      <StockFilters
        searchTerm={searchTerm}
        selectedSector={selectedSector}
        sortBy={sortBy}
        onSearchChange={setSearchTerm}
        onSectorChange={setSelectedSector}
        onSortChange={setSortBy}
      />

      {filteredAndSortedStocks.length === 0 ? (
        <div style={{
          textAlign: 'center',
          padding: '3rem',
          color: 'var(--text-secondary)'
        }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📊</div>
          <h3 style={{ marginBottom: '0.5rem' }}>No stocks found</h3>
          <p>Try adjusting your search or filter criteria</p>
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
          gap: '1.5rem'
        }}>
          {filteredAndSortedStocks.map(stock => (
            <StockCard
              key={stock.id || stock.symbol}
              stock={stock}
              onBuy={() => onBuy(stock)}
              onSell={() => onSell(stock)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default StockList;