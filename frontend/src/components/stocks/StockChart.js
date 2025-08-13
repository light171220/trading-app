import React from 'react';
import { LineChart, Line, ResponsiveContainer } from 'recharts';

const StockChart = ({ data }) => {
  if (!data || data.length === 0) {
    return (
      <div style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'var(--background-tertiary)',
        borderRadius: 'var(--border-radius)',
        color: 'var(--text-muted)',
        fontSize: '0.75rem'
      }}>
        No chart data
      </div>
    );
  }

  const firstPrice = data[0]?.price || 0;
  const lastPrice = data[data.length - 1]?.price || 0;
  const isPositive = lastPrice >= firstPrice;
  const lineColor = isPositive ? '#00d09c' : '#eb5757';

  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data}>
        <Line 
          type="monotone" 
          dataKey="price" 
          stroke={lineColor}
          strokeWidth={2}
          dot={false}
          activeDot={{ r: 3, fill: lineColor }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
};

export default StockChart;