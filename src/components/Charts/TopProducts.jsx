import React from 'react';
import { topProducts } from '../../data/mockData';
import { TrendingUp } from 'lucide-react';

const TopProducts = ({ data }) => {
  return (
    <div className="glass chart-card">
      <h3>Top Revenue Products</h3>
      <div style={{ 
        display: 'flex', 
        flexDirection: 'column', 
        gap: '0.75rem', 
        marginTop: '0.5rem',
        overflowY: 'auto',
        flex: 1,
        paddingRight: '4px'
      }}>
        {data.map((product, index) => (
          <div key={index} style={{ 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'space-between',
            padding: '0.75rem',
            backgroundColor: 'rgba(255,255,255,0.03)',
            borderRadius: '12px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ 
                width: '32px', 
                height: '32px', 
                backgroundColor: 'rgba(99, 102, 241, 0.1)',
                color: 'var(--primary)',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.8rem',
                fontWeight: '700'
              }}>
                {index + 1}
              </div>
              <span style={{ fontSize: '0.9rem', fontWeight: '500' }}>{product.name}</span>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '0.9rem', fontWeight: '600' }}>${product.revenue.toLocaleString()}</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--success)', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '4px' }}>
                <TrendingUp size={12} />
                {product.growth}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TopProducts;
