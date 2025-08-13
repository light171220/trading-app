import React from 'react';
import { Link } from 'react-router-dom';
import AuthTabs from '../components/auth/AuthTabs';

const AuthPage = () => {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      backgroundColor: 'var(--background-primary)'
    }}>
      <div style={{
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem'
      }}>
        <div style={{
          width: '100%',
          maxWidth: '400px'
        }}>
          <div style={{
            textAlign: 'center',
            marginBottom: '2rem'
          }}>
            <Link to="/" style={{
              fontSize: '2rem',
              fontWeight: 'bold',
              color: 'var(--primary)',
              textDecoration: 'none'
            }}>
              TradeApp
            </Link>
            <p style={{
              color: 'var(--text-secondary)',
              marginTop: '0.5rem'
            }}>
              Professional Trading Platform
            </p>
          </div>
          
          <AuthTabs />
          
          <div style={{
            textAlign: 'center',
            marginTop: '2rem',
            padding: '1.5rem',
            backgroundColor: 'var(--background-secondary)',
            borderRadius: 'var(--border-radius-lg)',
            border: '1px solid var(--border-color)'
          }}>
            <h3 style={{
              fontSize: '1.125rem',
              fontWeight: '600',
              marginBottom: '0.5rem',
              color: 'var(--text-primary)'
            }}>
              Start with $50,000
            </h3>
            <p style={{
              color: 'var(--text-secondary)',
              fontSize: '0.875rem'
            }}>
              New users get $50,000 virtual money to start trading immediately
            </p>
          </div>
        </div>
      </div>

      <div style={{
        flex: 1,
        background: 'linear-gradient(135deg, var(--primary), var(--success))',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
        padding: '2rem'
      }}>
        <div style={{ textAlign: 'center', maxWidth: '400px' }}>
          <h2 style={{
            fontSize: '2.5rem',
            fontWeight: 'bold',
            marginBottom: '1.5rem',
            lineHeight: '1.2'
          }}>
            Trade with Confidence
          </h2>
          <p style={{
            fontSize: '1.125rem',
            opacity: 0.9,
            lineHeight: '1.6',
            marginBottom: '2rem'
          }}>
            Access real-time market data, advanced charting tools, and execute trades with lightning speed on our professional platform.
          </p>
          
          <div style={{
            display: 'grid',
            gap: '1.5rem',
            textAlign: 'left'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                backgroundColor: 'rgba(255, 255, 255, 0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                ✓
              </div>
              <div>
                <h4 style={{ fontWeight: '600', marginBottom: '0.25rem' }}>
                  Real-time Data
                </h4>
                <p style={{ opacity: 0.8, fontSize: '0.875rem' }}>
                  Live market prices and charts
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                backgroundColor: 'rgba(255, 255, 255, 0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                ✓
              </div>
              <div>
                <h4 style={{ fontWeight: '600', marginBottom: '0.25rem' }}>
                  Secure Trading
                </h4>
                <p style={{ opacity: 0.8, fontSize: '0.875rem' }}>
                  Bank-level security protection
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                backgroundColor: 'rgba(255, 255, 255, 0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                ✓
              </div>
              <div>
                <h4 style={{ fontWeight: '600', marginBottom: '0.25rem' }}>
                  Portfolio Management
                </h4>
                <p style={{ opacity: 0.8, fontSize: '0.875rem' }}>
                  Track performance and analytics
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;