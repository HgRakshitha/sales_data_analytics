import React, { useState } from 'react';
import { Search, ChevronRight, ChevronLeft } from 'lucide-react';

const DataTable = ({ data }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  // Simulate raw data for the table based on the filtered segment
  const rawOrders = data.flatMap(d => [
    { id: `ORD-${Math.round(Math.random() * 9000 + 1000)}`, date: '2024-05-12', customer: 'Demo Corp', revenue: d.revenue / 10, profit: d.profit / 10 },
    { id: `ORD-${Math.round(Math.random() * 9000 + 1000)}`, date: '2024-05-15', customer: 'Nexus systems', revenue: d.revenue / 8, profit: d.profit / 8 },
  ]);

  const filteredOrders = rawOrders.filter(order => 
    order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    order.customer.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filteredOrders.length / itemsPerPage);
  const currentOrders = filteredOrders.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <div className="glass" style={{ marginTop: '2rem', padding: '1.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: '600' }}>Recent Transactions</h3>
        <div style={{ position: 'relative', width: '300px' }}>
          <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)' }} />
          <input 
            type="text" 
            placeholder="Search Order ID or Customer..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ 
              width: '100%', 
              padding: '0.6rem 1rem 0.6rem 2.5rem', 
              backgroundColor: 'rgba(255,255,255,0.05)', 
              border: '1px solid var(--border)', 
              borderRadius: '10px',
              color: 'white',
              outline: 'none'
            }} 
          />
        </div>
      </div>

      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border)', color: 'var(--text-dim)', fontSize: '0.85rem' }}>
              <th style={{ padding: '1rem' }}>ORDER ID</th>
              <th style={{ padding: '1rem' }}>DATE</th>
              <th style={{ padding: '1rem' }}>CUSTOMER</th>
              <th style={{ padding: '1rem' }}>REVENUE</th>
              <th style={{ padding: '1rem' }}>PROFIT</th>
              <th style={{ padding: '1rem' }}>STATUS</th>
            </tr>
          </thead>
          <tbody>
            {currentOrders.map((order, idx) => (
              <tr key={idx} style={{ borderBottom: '1px solid var(--border)', fontSize: '0.9rem' }}>
                <td style={{ padding: '1rem', fontWeight: '600' }}>{order.id}</td>
                <td style={{ padding: '1rem', color: 'var(--text-dim)' }}>{order.date}</td>
                <td style={{ padding: '1rem' }}>{order.customer}</td>
                <td style={{ padding: '1rem' }}>${order.revenue.toFixed(2)}</td>
                <td style={{ padding: '1rem', color: 'var(--success)' }}>${order.profit.toFixed(2)}</td>
                <td style={{ padding: '1rem' }}>
                  <span style={{ 
                    padding: '4px 10px', 
                    borderRadius: '20px', 
                    backgroundColor: 'rgba(34, 197, 94, 0.1)', 
                    color: 'var(--success)', 
                    fontSize: '0.75rem' 
                  }}>
                    Completed
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1.5rem' }}>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-dim)' }}>
          Showing {(currentPage-1)*itemsPerPage + 1} to {Math.min(currentPage*itemsPerPage, filteredOrders.length)} of {filteredOrders.length} entries
        </p>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button 
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(prev => prev - 1)}
            style={{ padding: '0.5rem', backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid var(--border)', borderRadius: '8px', cursor: 'pointer', color: 'white' }}
          >
            <ChevronLeft size={18} />
          </button>
          <button 
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(prev => prev + 1)}
            style={{ padding: '0.5rem', backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid var(--border)', borderRadius: '8px', cursor: 'pointer', color: 'white' }}
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default DataTable;
