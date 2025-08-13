import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { useTheme } from '../../context/ThemeContext';
import { formatCurrency } from '../../utils/formatters';
import Button from '../ui/Button';

const Header = () => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const [showUserMenu, setShowUserMenu] = useState(false);

  const isActive = (path) => location.pathname === path;

  const handleLogout = () => {
    logout();
    setShowUserMenu(false);
  };

  return (
    <header style={{
      backgroundColor: 'var(--background-secondary)',
      borderBottom: '1px solid var(--border-color)',
      padding: '0 20px',
      position: 'sticky',
      top: 0,
      zIndex: 100
    }}>
      <div className="container" style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: '64px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
          <Link to="/dashboard" style={{
            fontSize: '1.5rem',
            fontWeight: 'bold',
            color: 'var(--primary)',
            textDecoration: 'none'
          }}>
            TradeApp
          </Link>
          
          <nav style={{ display: 'flex', gap: '1.5rem' }}>
            <Link 
              to="/dashboard" 
              style={{
                textDecoration: 'none',
                color: isActive('/dashboard') ? 'var(--primary)' : 'var(--text-secondary)',
                fontWeight: isActive('/dashboard') ? '600' : '400',
                transition: 'color 0.2s'
              }}
            >
              Dashboard
            </Link>
            <Link 
              to="/portfolio" 
              style={{
                textDecoration: 'none',
                color: isActive('/portfolio') ? 'var(--primary)' : 'var(--text-secondary)',
                fontWeight: isActive('/portfolio') ? '600' : '400',
                transition: 'color 0.2s'
              }}
            >
              Portfolio
            </Link>
          </nav>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <button
            onClick={toggleTheme}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--text-secondary)',
              cursor: 'pointer',
              padding: '0.5rem',
              borderRadius: 'var(--border-radius)'
            }}
          >
            {theme === 'light' ? '🌙' : '☀️'}
          </button>

          {user && (
            <>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.5rem 1rem',
                backgroundColor: 'var(--background-tertiary)',
                borderRadius: 'var(--border-radius)',
                fontSize: '0.875rem'
              }}>
                <span style={{ color: 'var(--text-muted)' }}>Balance:</span>
                <span style={{ fontWeight: '600', color: 'var(--success)' }}>
                  {formatCurrency(user.balance)}
                </span>
              </div>

              <div style={{ position: 'relative' }}>
                <button
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    padding: '0.5rem',
                    borderRadius: 'var(--border-radius)'
                  }}
                >
                  <div style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--primary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontWeight: '600',
                    fontSize: '0.875rem'
                  }}>
                    {user.name?.charAt(0).toUpperCase()}
                  </div>
                  <span style={{ color: 'var(--text-primary)', fontSize: '0.875rem' }}>
                    {user.name}
                  </span>
                  <span style={{ color: 'var(--text-muted)' }}>▼</span>
                </button>

                {showUserMenu && (
                  <>
                    <div 
                      style={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        zIndex: 10
                      }}
                      onClick={() => setShowUserMenu(false)}
                    />
                    <div style={{
                      position: 'absolute',
                      top: '100%',
                      right: 0,
                      marginTop: '0.5rem',
                      backgroundColor: 'var(--background-secondary)',
                      border: '1px solid var(--border-color)',
                      borderRadius: 'var(--border-radius-lg)',
                      boxShadow: 'var(--shadow-lg)',
                      minWidth: '200px',
                      zIndex: 20
                    }}>
                      <div style={{ padding: '1rem', borderBottom: '1px solid var(--border-color)' }}>
                        <div style={{ fontWeight: '600', color: 'var(--text-primary)' }}>
                          {user.name}
                        </div>
                        <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                          {user.email}
                        </div>
                      </div>
                      <div style={{ padding: '0.5rem' }}>
                        <Button 
                          variant="ghost" 
                          onClick={handleLogout}
                          style={{ width: '100%', justifyContent: 'flex-start' }}
                        >
                          Logout
                        </Button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;