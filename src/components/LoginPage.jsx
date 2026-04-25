import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Lock, Mail } from 'lucide-react';

const LoginPage = ({ onLogin }) => {
  return (
    <div style={{ 
      height: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      background: 'radial-gradient(circle at top right, rgba(99, 102, 241, 0.15), transparent), radial-gradient(circle at bottom left, rgba(139, 92, 246, 0.15), transparent)'
    }}>
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass"
        style={{ padding: '3rem', width: '100%', maxWidth: '400px' }}
      >
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{ 
            width: '64px', 
            height: '64px', 
            background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
            borderRadius: '16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            margin: '0 auto 1.5rem'
          }}>
            <TrendingUp size={32} />
          </div>
          <h1 style={{ fontSize: '1.75rem', fontWeight: '700', marginBottom: '0.5rem' }}>SalesPulse</h1>
          <p style={{ color: 'var(--text-dim)' }}>Sign in to access your analytics</p>
        </div>

        <div style={{ marginBottom: '1.5rem' }}>
          <label style={{ display: 'block', fontSize: '0.875rem', color: 'var(--text-dim)', marginBottom: '0.5rem' }}>Email Address</label>
          <div style={{ position: 'relative' }}>
            <Mail size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)' }} />
            <input 
              type="email" 
              defaultValue="demo@salespulse.ai"
              style={{ 
                width: '100%', 
                padding: '0.75rem 1rem 0.75rem 2.5rem', 
                backgroundColor: 'rgba(255,255,255,0.05)', 
                border: '1px solid var(--border)', 
                borderRadius: '10px',
                color: 'white',
                outline: 'none'
              }} 
            />
          </div>
        </div>

        <div style={{ marginBottom: '2rem' }}>
          <label style={{ display: 'block', fontSize: '0.875rem', color: 'var(--text-dim)', marginBottom: '0.5rem' }}>Password</label>
          <div style={{ position: 'relative' }}>
            <Lock size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)' }} />
            <input 
              type="password" 
              defaultValue="••••••••"
              style={{ 
                width: '100%', 
                padding: '0.75rem 1rem 0.75rem 2.5rem', 
                backgroundColor: 'rgba(255,255,255,0.05)', 
                border: '1px solid var(--border)', 
                borderRadius: '10px',
                color: 'white',
                outline: 'none'
              }} 
            />
          </div>
        </div>

        <button 
          onClick={onLogin}
          style={{ 
            width: '100%', 
            padding: '1rem', 
            backgroundColor: 'var(--primary)', 
            color: 'white', 
            border: 'none', 
            borderRadius: '12px', 
            fontWeight: '600', 
            fontSize: '1rem',
            cursor: 'pointer',
            boxShadow: '0 4px 14px 0 rgba(99, 102, 241, 0.39)'
          }}
        >
          Sign In
        </button>

        <p style={{ textAlign: 'center', marginTop: '2rem', fontSize: '0.875rem', color: 'var(--text-dim)' }}>
          Don't have an account? <span style={{ color: 'var(--primary)', cursor: 'pointer' }}>Request Access</span>
        </p>
      </motion.div>
    </div>
  );
};

export default LoginPage;
