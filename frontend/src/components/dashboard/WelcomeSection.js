import React from 'react';
import { formatDate } from '../../utils/formatters';
import Card from '../ui/Card';

const WelcomeSection = ({ user }) => {
  const currentTime = new Date();
  const hour = currentTime.getHours();
  
  const getGreeting = () => {
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <Card style={{
      background: 'linear-gradient(135deg, var(--primary), var(--success))',
      color: 'white',
      border: 'none'
    }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '1rem'
      }}>
        <div>
          <h1 style={{
            fontSize: '2rem',
            fontWeight: 'bold',
            marginBottom: '0.5rem',
            color: 'white'
          }}>
            {getGreeting()}, {user?.name}!
          </h1>
          <p style={{
            fontSize: '1.125rem',
            opacity: 0.9,
            marginBottom: '0.5rem'
          }}>
            Welcome back to your trading dashboard
          </p>
          <p style={{
            fontSize: '0.875rem',
            opacity: 0.8
          }}>
            {formatDate(currentTime, { 
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            })}
          </p>
        </div>

        <div style={{
          display: 'flex',
          gap: '2rem',
          textAlign: 'center'
        }}>
          <div>
            <div style={{
              fontSize: '2rem',
              fontWeight: 'bold',
              color: 'white'
            }}>
              📈
            </div>
            <div style={{
              fontSize: '0.875rem',
              opacity: 0.8,
              marginTop: '0.5rem'
            }}>
              Markets Open
            </div>
          </div>
          
          <div>
            <div style={{
              fontSize: '2rem',
              fontWeight: 'bold',
              color: 'white'
            }}>
              🚀
            </div>
            <div style={{
              fontSize: '0.875rem',
              opacity: 0.8,
              marginTop: '0.5rem'
            }}>
              Ready to Trade
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default WelcomeSection;