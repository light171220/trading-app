import React from 'react';

const LoadingSpinner = ({ size = 'medium', message = 'Loading...', fullScreen = false }) => {
  const sizeClasses = {
    small: { width: '20px', height: '20px' },
    medium: { width: '40px', height: '40px' },
    large: { width: '60px', height: '60px' }
  };

  const containerStyle = fullScreen ? {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'var(--background-primary)',
    zIndex: 9999
  } : {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '200px',
    padding: '2rem'
  };

  return (
    <div style={containerStyle}>
      <div 
        className="spinner" 
        style={sizeClasses[size]}
      />
      {message && (
        <p style={{ 
          marginTop: '1rem', 
          color: 'var(--text-muted)',
          fontSize: '0.875rem'
        }}>
          {message}
        </p>
      )}
    </div>
  );
};

export default LoadingSpinner;