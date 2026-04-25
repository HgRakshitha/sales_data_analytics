import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

const StatCard = ({ label, value, change, isPositive }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02 }}
      className="glass p-6 flex flex-col justify-between"
      style={{ padding: '1.5rem' }}
    >
      <div>
        <p style={{ color: 'var(--text-dim)', fontSize: '0.875rem', marginBottom: '0.5rem' }}>{label}</p>
        <h2 style={{ fontSize: '1.875rem', fontWeight: '700', color: 'var(--text-main)' }}>{value}</h2>
      </div>
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        marginTop: '1rem',
        color: isPositive ? 'var(--success)' : 'var(--accent)',
        fontSize: '0.875rem',
        fontWeight: '500'
      }}>
        {isPositive ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
        <span style={{ marginLeft: '4px' }}>{change}</span>
        <span style={{ color: 'var(--text-dim)', marginLeft: '8px', fontWeight: '400' }}>vs last month</span>
      </div>
    </motion.div>
  );
};

export default StatCard;
