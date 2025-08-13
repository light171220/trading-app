import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

const HomePage = () => {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--background-primary)' }}>
      <header style={{
        backgroundColor: 'var(--background-secondary)',
        borderBottom: '1px solid var(--border-color)',
        padding: '1rem 0'
      }}>
        <div className="container" style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div style={{
            fontSize: '1.5rem',
            fontWeight: 'bold',
            color: 'var(--primary)'
          }}>
            TradeApp
          </div>
          <Link to="/auth">
            <Button variant="primary">Get Started</Button>
          </Link>
        </div>
      </header>

      <section style={{
        padding: '4rem 0',
        textAlign: 'center',
        background: 'linear-gradient(135deg, var(--primary-light), var(--success-light))'
      }}>
        <div className="container">
          <h1 style={{
            fontSize: '3rem',
            fontWeight: 'bold',
            color: 'var(--text-primary)',
            marginBottom: '1.5rem',
            lineHeight: '1.2'
          }}>
            Professional Trading Platform
          </h1>
          <p style={{
            fontSize: '1.25rem',
            color: 'var(--text-secondary)',
            marginBottom: '2rem',
            maxWidth: '600px',
            margin: '0 auto 2rem'
          }}>
            Trade stocks with confidence using our advanced platform. 
            Real-time market data, professional tools, and seamless execution.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/auth">
              <Button variant="primary" size="large">Start Trading</Button>
            </Link>
            <Button variant="outline" size="large">Learn More</Button>
          </div>
        </div>
      </section>

      <section style={{ padding: '4rem 0' }}>
        <div className="container">
          <h2 style={{
            fontSize: '2.5rem',
            fontWeight: 'bold',
            textAlign: 'center',
            marginBottom: '3rem',
            color: 'var(--text-primary)'
          }}>
            Why Choose TradeApp?
          </h2>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem',
            marginBottom: '4rem'
          }}>
            <Card>
              <div style={{
                width: '60px',
                height: '60px',
                borderRadius: '50%',
                backgroundColor: 'var(--primary-light)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1.5rem'
              }}>
                <span style={{ fontSize: '1.5rem' }}>📈</span>
              </div>
              <h3 style={{
                fontSize: '1.25rem',
                fontWeight: '600',
                marginBottom: '1rem',
                color: 'var(--text-primary)'
              }}>
                Real-time Market Data
              </h3>
              <p style={{
                color: 'var(--text-secondary)',
                lineHeight: '1.6'
              }}>
                Access live stock prices, charts, and market analytics to make informed trading decisions.
              </p>
            </Card>

            <Card>
              <div style={{
                width: '60px',
                height: '60px',
                borderRadius: '50%',
                backgroundColor: 'var(--success-light)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1.5rem'
              }}>
                <span style={{ fontSize: '1.5rem' }}>🔐</span>
              </div>
              <h3 style={{
                fontSize: '1.25rem',
                fontWeight: '600',
                marginBottom: '1rem',
                color: 'var(--text-primary)'
              }}>
                Secure Trading
              </h3>
              <p style={{
                color: 'var(--text-secondary)',
                lineHeight: '1.6'
              }}>
                Bank-level security with encryption and multi-factor authentication to protect your investments.
              </p>
            </Card>

            <Card>
              <div style={{
                width: '60px',
                height: '60px',
                borderRadius: '50%',
                backgroundColor: 'var(--warning-light)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1.5rem'
              }}>
                <span style={{ fontSize: '1.5rem' }}>⚡</span>
              </div>
              <h3 style={{
                fontSize: '1.25rem',
                fontWeight: '600',
                marginBottom: '1rem',
                color: 'var(--text-primary)'
              }}>
                Lightning Fast
              </h3>
              <p style={{
                color: 'var(--text-secondary)',
                lineHeight: '1.6'
              }}>
                Execute trades instantly with our high-performance platform and optimized infrastructure.
              </p>
            </Card>
          </div>

          <div style={{
            textAlign: 'center',
            padding: '3rem',
            backgroundColor: 'var(--background-secondary)',
            borderRadius: 'var(--border-radius-lg)',
            border: '1px solid var(--border-color)'
          }}>
            <h3 style={{
              fontSize: '2rem',
              fontWeight: 'bold',
              marginBottom: '1rem',
              color: 'var(--text-primary)'
            }}>
              Ready to Start Trading?
            </h3>
            <p style={{
              fontSize: '1.125rem',
              color: 'var(--text-secondary)',
              marginBottom: '2rem'
            }}>
              Join thousands of traders who trust TradeApp for their investment needs.
            </p>
            <Link to="/auth">
              <Button variant="primary" size="large">Create Account</Button>
            </Link>
          </div>
        </div>
      </section>

      <footer style={{
        backgroundColor: 'var(--background-secondary)',
        borderTop: '1px solid var(--border-color)',
        padding: '2rem 0',
        textAlign: 'center'
      }}>
        <div className="container">
          <p style={{ color: 'var(--text-muted)' }}>
            © 2024 TradeApp. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;