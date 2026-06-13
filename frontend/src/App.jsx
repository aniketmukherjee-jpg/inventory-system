import React, { useState, useEffect } from 'react';
import { Plus, Package, Trash2, AlertCircle } from 'lucide-react';
import api from './services/api';
import DashboardSummary from './components/DashboardSummary';
import Filters from './components/Filters';
import ProductTable from './components/ProductTable';
import ProductForm from './components/ProductForm';

function App() {
  const [products, setProducts] = useState([]);
  const [lowStockCount, setLowStockCount] = useState(0);
  const [categories, setCategories] = useState([]);

  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  const [deletingProduct, setDeletingProduct] = useState(null);

  const [toasts, setToasts] = useState([]);

  useEffect(() => {

    const loadCategories = async () => {
      try {
        const allProducts = await api.fetchProducts('', 'All');
        const uniqueCategories = [...new Set(allProducts.map(p => p.category))].filter(Boolean);
        setCategories(uniqueCategories);
      } catch (err) {
        console.error('Error fetching categories:', err);
      }
    };
    loadCategories();
  }, [products]);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const data = await api.fetchProducts(search, selectedCategory);
      setProducts(data);
      setError(null);
    } catch (err) {
      setError(err || 'Failed to load products');
      addToast(err || 'Failed to load products', 'error');
    } finally {
      setLoading(false);
    }
  };

  const loadLowStockCount = async () => {
    try {
      const data = await api.fetchLowStock();
      setLowStockCount(data.length);
    } catch (err) {
      console.error('Failed to load low stock count:', err);
    }
  };

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      loadProducts();
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [search, selectedCategory]);

  useEffect(() => {
    loadLowStockCount();
  }, []);

  const addToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);

    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const handleFormSubmit = async (productData) => {
    try {
      if (editingProduct) {

        const updated = await api.updateProduct(editingProduct.id, productData);
        setProducts(prev => prev.map(p => p.id === updated.id ? updated : p));
        addToast(`Product "${updated.name}" updated successfully!`, 'success');
      } else {

        const created = await api.createProduct(productData);
        setProducts(prev => [created, ...prev]);
        addToast(`Product "${created.name}" added successfully!`, 'success');
      }
      setIsFormOpen(false);
      setEditingProduct(null);
      loadLowStockCount();
    } catch (err) {
      addToast(err || 'Failed to save product', 'error');
    }
  };

  const handleConfirmDelete = async () => {
    if (!deletingProduct) return;
    try {
      await api.deleteProduct(deletingProduct.id);
      setProducts(prev => prev.filter(p => p.id !== deletingProduct.id));
      addToast(`Product "${deletingProduct.name}" deleted successfully!`, 'success');
      setDeletingProduct(null);
      loadLowStockCount();
    } catch (err) {
      addToast(err || 'Failed to delete product', 'error');
    }
  };

  const handleAddClick = () => {
    setEditingProduct(null);
    setIsFormOpen(true);
  };

  const handleEditClick = (product) => {
    setEditingProduct(product);
    setIsFormOpen(true);
  };

  return (
    <div className="app-container">
      {}
      <header className="app-header">
        <div className="brand">
          <Package className="brand-icon" size={24} />
          <h1>Inventory Management System</h1>
        </div>
        <button className="btn btn-primary" onClick={handleAddClick}>
          <Plus size={18} /> Add Product
        </button>
      </header>

      {}
      <main className="app-main">
        {}
        <DashboardSummary products={products} lowStockCount={lowStockCount} />

        {}
        <Filters
          search={search}
          setSearch={setSearch}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          categories={categories}
        />

        {}
        {error && (
          <div style={{
            backgroundColor: 'var(--danger-light)',
            color: 'var(--danger)',
            padding: '1rem',
            borderRadius: 'var(--radius-sm)',
            fontWeight: 500,
            border: '1px solid rgba(239, 68, 68, 0.2)'
          }}>
            {error}
          </div>
        )}

        {}
        {loading && products.length === 0 ? (
          <div className="loading-container">
            <div className="spinner"></div>
            <p style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>Loading inventory items...</p>
          </div>
        ) : (
          <ProductTable
            products={products}
            onEdit={handleEditClick}
            onDeleteClick={setDeletingProduct}
          />
        )}
      </main>

      {}
      <ProductForm
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setEditingProduct(null);
        }}
        onSubmit={handleFormSubmit}
        editingProduct={editingProduct}
      />

      {}
      {deletingProduct && (
        <div className="modal-overlay" onClick={() => setDeletingProduct(null)}>
          <div className="modal-content dialog-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--danger)' }}>
                <AlertCircle size={20} /> Delete Product
              </h3>
            </div>
            <div className="modal-body">
              <p style={{ color: 'var(--text-secondary)' }}>
                Are you sure you want to delete <strong>{deletingProduct.name}</strong>?
              </p>
              <p style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
                This action cannot be undone. It will be permanently removed from the database.
              </p>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setDeletingProduct(null)}>
                Cancel
              </button>
              <button className="btn btn-danger" onClick={handleConfirmDelete}>
                Delete Product
              </button>
            </div>
          </div>
        </div>
      )}

      {}
      <div className="toast-container">
        {toasts.map((toast) => (
          <div key={toast.id} className={`toast ${toast.type}`}>
            <span className="toast-message">{toast.message}</span>
            <button className="toast-close" onClick={() => removeToast(toast.id)}>
              &times;
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
