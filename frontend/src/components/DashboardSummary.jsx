import React from 'react';
import { Package, Layers, AlertTriangle } from 'lucide-react';

const DashboardSummary = ({ products, lowStockCount }) => {

  const totalProducts = products.length;

  const uniqueCategories = [...new Set(products.map(p => p.category))].filter(Boolean);
  const totalCategories = uniqueCategories.length;

  return (
    <section className="stats-grid" aria-label="Inventory Statistics">
      {}
      <div className="stat-card">
        <div className="stat-icon products">
          <Package size={24} />
        </div>
        <div className="stat-info">
          <span className="stat-label">Total Products</span>
          <span className="stat-value">{totalProducts}</span>
        </div>
      </div>

      {}
      <div className="stat-card">
        <div className="stat-icon categories">
          <Layers size={24} />
        </div>
        <div className="stat-info">
          <span className="stat-label">Categories</span>
          <span className="stat-value">{totalCategories}</span>
        </div>
      </div>

      {}
      <div className="stat-card">
        <div className="stat-icon low-stock">
          <AlertTriangle size={24} />
        </div>
        <div className="stat-info">
          <span className="stat-label">Low Stock Items</span>
          <span className="stat-value">{lowStockCount}</span>
        </div>
      </div>
    </section>
  );
};

export default DashboardSummary;
