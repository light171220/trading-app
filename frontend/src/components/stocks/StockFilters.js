import React from 'react';
import { SECTORS } from '../../utils/constants';
import Input from '../ui/Input';

const StockFilters = ({ 
  searchTerm, 
  selectedSector, 
  sortBy, 
  onSearchChange, 
  onSectorChange, 
  onSortChange 
}) => {
  return (
    <div style={{
      display: 'flex',
      gap: '1rem',
      marginBottom: '2rem',
      flexWrap: 'wrap',
      alignItems: 'end'
    }}>
      <div style={{ flex: '1', minWidth: '250px' }}>
        <Input
          type="text"
          placeholder="Search stocks by name or symbol..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          style={{
            margin: 0
          }}
        />
      </div>

      <div style={{ minWidth: '150px' }}>
        <label style={{
          display: 'block',
          fontSize: '0.875rem',
          fontWeight: '500',
          color: 'var(--text-secondary)',
          marginBottom: '0.5rem'
        }}>
          Sector
        </label>
        <select
          value={selectedSector}
          onChange={(e) => onSectorChange(e.target.value)}
          style={{
            width: '100%',
            padding: '0.75rem',
            border: '1px solid var(--border-color)',
            borderRadius: 'var(--border-radius)',
            backgroundColor: 'var(--background-secondary)',
            color: 'var(--text-primary)',
            fontSize: '0.875rem'
          }}
        >
          <option value="">All Sectors</option>
          {SECTORS.map(sector => (
            <option key={sector} value={sector}>{sector}</option>
          ))}
        </select>
      </div>

      <div style={{ minWidth: '150px' }}>
        <label style={{
          display: 'block',
          fontSize: '0.875rem',
          fontWeight: '500',
          color: 'var(--text-secondary)',
          marginBottom: '0.5rem'
        }}>
          Sort By
        </label>
        <select
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
          style={{
            width: '100%',
            padding: '0.75rem',
            border: '1px solid var(--border-color)',
            borderRadius: 'var(--border-radius)',
            backgroundColor: 'var(--background-secondary)',
            color: 'var(--text-primary)',
            fontSize: '0.875rem'
          }}
        >
          <option value="name">Name</option>
          <option value="price">Price</option>
          <option value="change">% Change</option>
          <option value="sector">Sector</option>
        </select>
      </div>
    </div>
  );
};

export default StockFilters;