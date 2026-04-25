import React from 'react';
import { motion } from 'framer-motion';
import { Lightbulb, AlertCircle, TrendingUp } from 'lucide-react';
import { insights } from '../data/mockData';

const Insights = () => {
  const getIcon = (type) => {
    switch(type) {
      case 'positive': return <TrendingUp className="text-success" size={24} style={{ color: 'var(--success)' }} />;
      case 'warning': return <AlertCircle className="text-warning" size={24} style={{ color: 'var(--warning)' }} />;
      case 'info': return <Lightbulb className="text-primary" size={24} style={{ color: 'var(--primary)' }} />;
      default: return <Lightbulb size={24} />;
    }
  };

  return (
    <div className="insights-section">
      <h2 style={{ marginBottom: '1.5rem', fontSize: '1.5rem', fontWeight: '700' }}>AI Data Insights</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
        {insights.map((insight, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="glass"
            style={{ padding: '1.5rem', display: 'flex', gap: '1rem', alignItems: 'flex-start' }}
          >
            <div style={{ 
              padding: '10px', 
              borderRadius: '12px', 
              backgroundColor: 'rgba(255, 255, 255, 0.05)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              {getIcon(insight.type)}
            </div>
            <div>
              <h3 style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '0.5rem' }}>{insight.title}</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-dim)', lineHeight: '1.5' }}>{insight.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Insights;
