import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

const ProductForm = ({ isOpen, onClose, onSubmit, editingProduct }) => {
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    price: '',
    quantity: '',
    minStock: '5'
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingProduct) {
      setFormData({
        name: editingProduct.name || '',
        category: editingProduct.category || '',
        price: editingProduct.price !== undefined ? editingProduct.price.toString() : '',
        quantity: editingProduct.quantity !== undefined ? editingProduct.quantity.toString() : '',
        minStock: editingProduct.minStock !== undefined ? editingProduct.minStock.toString() : '5'
      });
    } else {
      setFormData({
        name: '',
        category: '',
        price: '',
        quantity: '',
        minStock: '5'
      });
    }
    setErrors({});
  }, [editingProduct, isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Product name is required';
    }

    if (!formData.category.trim()) {
      newErrors.category = 'Category is required';
    }

    const priceNum = parseFloat(formData.price);
    if (formData.price === '' || isNaN(priceNum)) {
      newErrors.price = 'Price is required';
    } else if (priceNum < 0) {
      newErrors.price = 'Price cannot be negative';
    }

    const qtyNum = parseInt(formData.quantity, 10);
    if (formData.quantity === '' || isNaN(qtyNum)) {
      newErrors.quantity = 'Quantity is required';
    } else if (qtyNum < 0) {
      newErrors.quantity = 'Quantity cannot be negative';
    } else if (!Number.isInteger(parseFloat(formData.quantity))) {
      newErrors.quantity = 'Quantity must be a whole number';
    }

    const minStockNum = parseInt(formData.minStock, 10);
    if (formData.minStock === '' || isNaN(minStockNum)) {
      newErrors.minStock = 'Minimum stock is required';
    } else if (minStockNum < 0) {
      newErrors.minStock = 'Minimum stock cannot be negative';
    } else if (!Number.isInteger(parseFloat(formData.minStock))) {
      newErrors.minStock = 'Minimum stock must be a whole number';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const submittedData = {
      name: formData.name.trim(),
      category: formData.category.trim(),
      price: parseFloat(formData.price),
      quantity: parseInt(formData.quantity, 10),
      minStock: parseInt(formData.minStock, 10)
    };

    onSubmit(submittedData);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>{editingProduct ? 'Edit Product' : 'Add New Product'}</h3>
          <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div className="form-grid">
              {}
              <div className="form-group">
                <label htmlFor="name">Product Name</label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g., Logitech MX Master 3S"
                  className="input-field"
                />
                {errors.name && <span style={{ color: 'var(--danger)', fontSize: '0.75rem', marginTop: '0.25rem' }}>{errors.name}</span>}
              </div>

              {}
              <div className="form-group">
                <label htmlFor="category">Category</label>
                <input
                  id="category"
                  type="text"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  placeholder="e.g., Accessories, Electronics"
                  className="input-field"
                />
                {errors.category && <span style={{ color: 'var(--danger)', fontSize: '0.75rem', marginTop: '0.25rem' }}>{errors.category}</span>}
              </div>

              {}
              <div className="form-group">
                <label htmlFor="price">Price (₹)</label>
                <input
                  id="price"
                  type="number"
                  name="price"
                  step="0.01"
                  min="0"
                  value={formData.price}
                  onChange={handleChange}
                  placeholder="0.00"
                  className="input-field"
                />
                {errors.price && <span style={{ color: 'var(--danger)', fontSize: '0.75rem', marginTop: '0.25rem' }}>{errors.price}</span>}
              </div>

              <div className="form-row">
                {}
                <div className="form-group">
                  <label htmlFor="quantity">Quantity</label>
                  <input
                    id="quantity"
                    type="number"
                    name="quantity"
                    min="0"
                    step="1"
                    value={formData.quantity}
                    onChange={handleChange}
                    placeholder="0"
                    className="input-field"
                  />
                  {errors.quantity && <span style={{ color: 'var(--danger)', fontSize: '0.75rem', marginTop: '0.25rem' }}>{errors.quantity}</span>}
                </div>

                {}
                <div className="form-group">
                  <label htmlFor="minStock">Min Stock Limit</label>
                  <input
                    id="minStock"
                    type="number"
                    name="minStock"
                    min="0"
                    step="1"
                    value={formData.minStock}
                    onChange={handleChange}
                    placeholder="5"
                    className="input-field"
                  />
                  {errors.minStock && <span style={{ color: 'var(--danger)', fontSize: '0.75rem', marginTop: '0.25rem' }}>{errors.minStock}</span>}
                </div>
              </div>
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              {editingProduct ? 'Save Changes' : 'Add Product'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProductForm;
