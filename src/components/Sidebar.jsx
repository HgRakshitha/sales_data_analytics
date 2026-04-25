import React from 'react';
import { 
  LayoutDashboard, 
  BarChart3, 
  PieChart, 
  Users, 
  Settings, 
  Database,
  TrendingUp,
  LogOut
} from 'lucide-react';

const Sidebar = ({ activeCategory, onCategoryChange, onLogout }) => {
  const categories = ['All', 'Electronics', 'Furniture', 'Clothing', 'Beauty', 'Home Decor'];

  return (
    <aside className="sidebar" style={{ 
      borderRight: '1px solid var(--border)',
      padding: '2rem 1.5rem',
      display: 'flex',
      flexDirection: 'column'
    }}>
      <div style={{ marginBottom: '3rem', display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{ 
          width: '40px', 
          height: '40px', 
          background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
          borderRadius: '12px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white'
        }}>
          <TrendingUp size={24} />
        </div>
        <h1 style={{ fontSize: '1.25rem', fontWeight: '700', letterSpacing: '-0.02em' }}>SalesPulse</h1>
      </div>

      <nav style={{ flex: 1 }}>
        <p style={{ fontSize: '0.75rem', color: 'var(--text-dim)', marginBottom: '1rem', paddingLeft: '1rem' }}>PRODUCT CATEGORIES</p>
        <ul style={{ listStyle: 'none' }}>
          {categories.map((cat, index) => (
            <li key={index} style={{ marginBottom: '0.5rem' }}>
              <button 
                onClick={() => onCategoryChange(cat)}
                style={{ 
                  width: '100%',
                  textAlign: 'left',
                  border: 'none',
                  background: 'none',
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '12px', 
                  padding: '0.75rem 1rem',
                  borderRadius: '12px',
                  color: activeCategory === cat ? 'var(--text-main)' : 'var(--text-dim)',
                  backgroundColor: activeCategory === cat ? 'rgba(99, 102, 241, 0.1)' : 'transparent',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  fontWeight: activeCategory === cat ? '600' : '400'
                }}>
                <LayoutDashboard size={20} style={{ color: activeCategory === cat ? 'var(--primary)' : 'inherit' }} />
                {cat}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div style={{ marginTop: 'auto', paddingTop: '2rem' }}>
        <div className="glass" style={{ padding: '1rem', marginBottom: '1.5rem' }}>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-dim)', marginBottom: '0.5rem' }}>DATABASE STATUS</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--success)' }}></div>
            <span style={{ fontSize: '0.85rem' }}>SQLite Connected</span>
          </div>
        </div>
        
        <button 
          onClick={onLogout}
          style={{ 
            width: '100%',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            display: 'flex', 
            alignItems: 'center', 
            gap: '12px', 
            padding: '0.75rem 1rem',
            color: 'var(--text-dim)',
            transition: 'color 0.2s ease'
          }}
          onMouseEnter={(e) => e.currentTarget.style.color = 'var(--accent)'}
          onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-dim)'}
        >
          <LogOut size={20} />
          Sign Out
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
