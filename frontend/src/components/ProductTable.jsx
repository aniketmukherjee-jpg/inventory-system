import React from 'react';
import { Edit2, Trash2, AlertCircle, Sparkles } from 'lucide-react';

const ProductTable = ({ products, onEdit, onDeleteClick }) => {

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(amount);
  };

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  if (products.length === 0) {
    return (
      <div className="table-container">
        <div className="empty-state">
          <Sparkles className="empty-state-icon" />
          <p>No products found. Start by adding one or clearing search filters!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="table-container">
      <div className="table-wrapper">
        <table className="product-table">
          <thead>
            <tr>
              <th>Product Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Quantity</th>
              <th>Min Stock</th>
              <th>Status</th>
              <th>Created Date</th>
              <th style={{ textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => {
              const isLowStock = product.quantity <= product.minStock;
              const isOutOfStock = product.quantity === 0;

              let rowClass = '';
              if (isOutOfStock) {
                rowClass = 'out-of-stock-row';
              } else if (isLowStock) {
                rowClass = 'low-stock-row';
              }

              return (
                <tr key={product.id} className={rowClass}>
                  <td>
                    <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
                      {product.name}
                    </span>
                  </td>
                  <td>
                    <span className="category-tag">{product.category}</span>
                  </td>
                  <td>{formatCurrency(product.price)}</td>
                  <td>
                    <span style={{ fontWeight: 600 }}>{product.quantity}</span>
                  </td>
                  <td>{product.minStock}</td>
                  <td>
                    {isOutOfStock ? (
                      <span className="badge badge-danger">
                        <AlertCircle size={12} /> Out of Stock
                      </span>
                    ) : isLowStock ? (
                      <span className="badge badge-warning">
                        <AlertCircle size={12} /> Low Stock
                      </span>
                    ) : (
                      <span className="badge badge-normal">Healthy</span>
                    )}
                  </td>
                  <td>{formatDate(product.createdAt)}</td>
                  <td style={{ textAlign: 'right' }}>
                    <div className="action-buttons" style={{ justifyContent: 'flex-end' }}>
                      <button
                        className="btn-icon edit"
                        onClick={() => onEdit(product)}
                        title="Edit Product"
                        aria-label={`Edit ${product.name}`}
                      >
                        <Edit2 size={16} />
                      </button>
                      <button
                        className="btn-icon delete"
                        onClick={() => onDeleteClick(product)}
                        title="Delete Product"
                        aria-label={`Delete ${product.name}`}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProductTable;
