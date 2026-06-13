import React from 'react';
import { Search } from 'lucide-react';

const Filters = ({ search, setSearch, selectedCategory, setSelectedCategory, categories }) => {
  return (
    <div className="controls-container">
      <div className="search-filter-group">
        {}
        <div className="search-input-wrapper">
          <Search size={18} className="search-icon" />
          <input
            type="text"
            placeholder="Search products by name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-field"
            aria-label="Search products"
          />
        </div>

        {}
        <div className="select-wrapper">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="input-field select-field"
            aria-label="Filter by category"
          >
            <option value="All">All Categories</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};

export default Filters;
