import React from 'react';
import Sidebar from './components/Sidebar';
import StatCard from './components/StatCard';
import RevenueTrend from './components/Charts/RevenueTrend';
import CategoryDistribution from './components/Charts/CategoryDistribution';
import RegionPerformance from './components/Charts/RegionPerformance';
import TopProducts from './components/Charts/TopProducts';
import Insights from './components/Insights';
import LoginPage from './components/LoginPage';
import DataTable from './components/DataTable';
import { kpis, revenueData, categoryData, regionData, topProducts } from './data/mockData';
import './styles/index.css';
import './styles/App.css';

function App() {
  const [isLoggedIn, setIsLoggedIn] = React.useState(false);
  const [activeCategory, setActiveCategory] = React.useState('All');
  
  // Real-time filtering logic
  const isFiltered = activeCategory !== 'All';
  
  // Create unique seeds for each category to ensure different numbers
  const categorySeed = activeCategory.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const multiplier = isFiltered ? (0.2 + (categorySeed % 30) / 100) : 1;
  const profitMultiplier = isFiltered ? (0.15 + (categorySeed % 25) / 100) : 1;

  const filteredRevenue = revenueData.map(d => ({ 
    ...d, 
    revenue: Math.round(d.revenue * multiplier), 
    profit: Math.round(d.profit * profitMultiplier) 
  }));

  const filteredRegion = regionData.map(d => ({
    ...d,
    sales: Math.round(d.sales * multiplier),
    target: Math.round(d.target * multiplier)
  }));

  const filteredProducts = topProducts.map(d => ({
    ...d,
    revenue: Math.round(d.revenue * multiplier)
  }));

  const dynamicKPIs = [
    { label: 'Total Revenue', value: `$${Math.round(245600 * multiplier).toLocaleString()}`, change: isFiltered ? `-${((1-multiplier)*100).toFixed(1)}%` : '+12.5%', isPositive: !isFiltered },
    { label: 'Total Profit', value: `$${Math.round(82400 * profitMultiplier).toLocaleString()}`, change: isFiltered ? `-${((1-profitMultiplier)*100).toFixed(1)}%` : '+8.2%', isPositive: !isFiltered },
    { label: 'Average Order', value: `$${(245.60 * (isFiltered ? (0.8 + (categorySeed % 20)/100) : 1)).toFixed(2)}`, change: '-2.1%', isPositive: false },
    { label: 'Customer Growth', value: Math.round(1240 * (isFiltered ? (0.3 + (categorySeed % 15)/100) : 1)).toLocaleString(), change: isFiltered ? '-12.3%' : '+15.3%', isPositive: !isFiltered },
  ];

  const handleCategoryChange = (cat) => {
    setActiveCategory(cat);
  };

  const handleLogin = () => setIsLoggedIn(true);
  const handleLogout = () => setIsLoggedIn(false);

  const handleDownload = () => {
    const csvContent = "data:text/csv;charset=utf-8," 
      + "Month,Revenue,Profit\n"
      + filteredRevenue.map(e => `${e.month},${e.revenue},${e.profit}`).join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `Sales_Report_${activeCategory}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (!isLoggedIn) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <div className="dashboard-container">
      <Sidebar 
        activeCategory={activeCategory} 
        onCategoryChange={handleCategoryChange} 
        onLogout={handleLogout}
      />
      
      <main className="main-content">
        <header className="header">
          <div>
            <h1 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '0.25rem' }}>Executive Dashboard</h1>
            <p style={{ color: 'var(--text-dim)' }}>
              Viewing analysis for: <span style={{ color: 'var(--primary)', fontWeight: '600' }}>{activeCategory}</span>
            </p>
          </div>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <div className="glass" style={{ padding: '0.5rem 1rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '0.875rem' }}>Jan 1, 2024 - Dec 31, 2024</span>
            </div>
            <button 
              onClick={handleDownload}
              style={{ 
                backgroundColor: 'var(--primary)', 
                color: 'white', 
                border: 'none', 
                padding: '0.5rem 1.5rem', 
                borderRadius: '10px',
                fontWeight: '600',
                cursor: 'pointer'
              }}
            >
              Download Report
            </button>
          </div>
        </header>

        <section className="kpi-grid">
          {dynamicKPIs.map((kpi, index) => (
            <StatCard key={index} {...kpi} />
          ))}
        </section>

        <section className="charts-grid">
          <RevenueTrend data={filteredRevenue} />
          <CategoryDistribution activeCategory={activeCategory} />
          <RegionPerformance data={filteredRegion} />
          <TopProducts data={filteredProducts} />
        </section>

        <Insights />
        
        <DataTable data={filteredRevenue} />
      </main>
    </div>
  );
}

export default App;
