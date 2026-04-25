export const kpis = [
  { label: 'Total Revenue', value: '$245,600', change: '+12.5%', isPositive: true },
  { label: 'Total Profit', value: '$82,400', change: '+8.2%', isPositive: true },
  { label: 'Average Order', value: '$245.60', change: '-2.1%', isPositive: false },
  { label: 'Customer Growth', value: '1,240', change: '+15.3%', isPositive: true },
];

export const revenueData = [
  { month: 'Jan', revenue: 18000, profit: 5400 },
  { month: 'Feb', revenue: 21000, profit: 6300 },
  { month: 'Mar', revenue: 19500, profit: 5800 },
  { month: 'Apr', revenue: 23000, profit: 7100 },
  { month: 'May', revenue: 26000, profit: 8200 },
  { month: 'Jun', revenue: 24500, profit: 7500 },
  { month: 'Jul', revenue: 28000, profit: 9100 },
  { month: 'Aug', revenue: 31000, profit: 10200 },
  { month: 'Sep', revenue: 29000, profit: 9400 },
  { month: 'Oct', revenue: 33000, profit: 11500 },
  { month: 'Nov', revenue: 38000, profit: 13200 },
  { month: 'Dec', revenue: 42000, profit: 15400 },
];

export const categoryData = [
  { name: 'Electronics', value: 35, color: '#6366f1' },
  { name: 'Furniture', value: 25, color: '#8b5cf6' },
  { name: 'Clothing', value: 20, color: '#ec4899' },
  { name: 'Beauty', value: 12, color: '#f43f5e' },
  { name: 'Home Decor', value: 8, color: '#f59e0b' },
];

export const regionData = [
  { name: 'North', sales: 65000, target: 60000 },
  { name: 'South', sales: 48000, target: 50000 },
  { name: 'East', sales: 72000, target: 65000 },
  { name: 'West', sales: 55000, target: 58000 },
  { name: 'Central', sales: 42000, target: 40000 },
];

export const topProducts = [
  { name: 'MacBook Pro M3', revenue: 45000, growth: '+15%' },
  { name: 'Ergonomic Chair', revenue: 32000, growth: '+12%' },
  { name: 'Noise Cancelling Headphones', revenue: 28000, growth: '+8%' },
  { name: 'Smart Watch Series 9', revenue: 24000, growth: '+22%' },
  { name: 'Designer Floor Lamp', revenue: 18000, growth: '+5%' },
];

export const insights = [
  {
    title: 'Pareto Principle (80/20 Rule)',
    description: 'The top 20% of products (9 items) are currently generating 78% of the total revenue. Focus marketing efforts on these high-performers.',
    type: 'positive'
  },
  {
    title: 'Regional Underperformance',
    description: 'The South region is underperforming against target by 4.2%. Supply chain delays in the Atlanta warehouse are the primary bottleneck.',
    type: 'warning'
  },
  {
    title: 'Profitability Spike',
    description: 'Q4 profit margins increased by 3.5% due to a shift in sales mix towards high-margin electronics and optimized logistics costs.',
    type: 'info'
  }
];
