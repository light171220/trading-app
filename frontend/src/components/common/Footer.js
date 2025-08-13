import React from 'react';

const Footer = () => {
  return (
    <footer style={{
      backgroundColor: 'var(--background-secondary)',
      borderTop: '1px solid var(--border-color)',
      padding: '2rem 0',
      marginTop: 'auto'
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '2rem',
          marginBottom: '2rem'
        }}>
          <div>
            <h3 style={{
              fontSize: '1.125rem',
              fontWeight: '600',
              color: 'var(--text-primary)',
              marginBottom: '1rem'
            }}>
              TradeApp
            </h3>
            <p style={{
              color: 'var(--text-secondary)',
              fontSize: '0.875rem',
              lineHeight: '1.5'
            }}>
              Professional trading platform for stocks and investments. 
              Trade with confidence using our advanced tools and real-time market data.
            </p>
          </div>

          <div>
            <h4 style={{
              fontSize: '1rem',
              fontWeight: '600',
              color: 'var(--text-primary)',
              marginBottom: '1rem'
            }}>
              Platform
            </h4>
            <ul style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '0.5rem'
            }}>
              <li>
                <a href="/dashboard" style={{
                  color: 'var(--text-secondary)',
                  fontSize: '0.875rem',
                  textDecoration: 'none',
                  transition: 'color 0.2s'
                }}>
                  Dashboard
                </a>
              </li>
              <li>
                <a href="/portfolio" style={{
                  color: 'var(--text-secondary)',
                  fontSize: '0.875rem',
                  textDecoration: 'none',
                  transition: 'color 0.2s'
                }}>
                  Portfolio
                </a>
              </li>
              <li>
                <a href="/markets" style={{
                  color: 'var(--text-secondary)',
                  fontSize: '0.875rem',
                  textDecoration: 'none',
                  transition: 'color 0.2s'
                }}>
                  Markets
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 style={{
              fontSize: '1rem',
              fontWeight: '600',
              color: 'var(--text-primary)',
              marginBottom: '1rem'
            }}>
              Support
            </h4>
            <ul style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '0.5rem'
            }}>
              <li>
                <a href="/help" style={{
                  color: 'var(--text-secondary)',
                  fontSize: '0.875rem',
                  textDecoration: 'none',
                  transition: 'color 0.2s'
                }}>
                  Help Center
                </a>
              </li>
              <li>
                <a href="/contact" style={{
                  color: 'var(--text-secondary)',
                  fontSize: '0.875rem',
                  textDecoration: 'none',
                  transition: 'color 0.2s'
                }}>
                  Contact Us
                </a>
              </li>
              <li>
                <a href="/api-docs" style={{
                  color: 'var(--text-secondary)',
                  fontSize: '0.875rem',
                  textDecoration: 'none',
                  transition: 'color 0.2s'
                }}>
                  API Documentation
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 style={{
              fontSize: '1rem',
              fontWeight: '600',
              color: 'var(--text-primary)',
              marginBottom: '1rem'
            }}>
              Legal
            </h4>
            <ul style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '0.5rem'
            }}>
              <li>
                <a href="/privacy" style={{
                  color: 'var(--text-secondary)',
                  fontSize: '0.875rem',
                  textDecoration: 'none',
                  transition: 'color 0.2s'
                }}>
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="/terms" style={{
                  color: 'var(--text-secondary)',
                  fontSize: '0.875rem',
                  textDecoration: 'none',
                  transition: 'color 0.2s'
                }}>
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="/risk" style={{
                  color: 'var(--text-secondary)',
                  fontSize: '0.875rem',
                  textDecoration: 'none',
                  transition: 'color 0.2s'
                }}>
                  Risk Disclosure
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div style={{
          paddingTop: '2rem',
          borderTop: '1px solid var(--border-color)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          <p style={{
            color: 'var(--text-muted)',
            fontSize: '0.875rem'
          }}>
            © 2024 TradeApp. All rights reserved.
          </p>
          
          <div style={{
            display: 'flex',
            gap: '1rem'
          }}>
            <a href="/security" style={{
              color: 'var(--text-muted)',
              fontSize: '0.875rem',
              textDecoration: 'none'
            }}>
              Security
            </a>
            <a href="/status" style={{
              color: 'var(--text-muted)',
              fontSize: '0.875rem',
              textDecoration: 'none'
            }}>
              Status
            </a>
            <a href="/disclaimer" style={{
              color: 'var(--text-muted)',
              fontSize: '0.875rem',
              textDecoration: 'none'
            }}>
              Disclaimer
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;