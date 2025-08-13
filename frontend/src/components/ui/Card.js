import React from 'react';

const Card = ({ 
  children, 
  className = '', 
  hover = false, 
  padding = true,
  onClick,
  ...props 
}) => {
  const classes = [
    'card',
    hover && 'card-hover',
    !padding && 'p-0',
    className
  ].filter(Boolean).join(' ');

  return (
    <div 
      className={classes} 
      onClick={onClick}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;