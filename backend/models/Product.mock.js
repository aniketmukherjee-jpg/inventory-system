const sampleProducts = [
  {
    name: "MacBook Pro 16\"",
    category: "Electronics",
    price: 2499,
    quantity: 12,
    minStock: 5
  },
  {
    name: "Logitech MX Master 3S",
    category: "Accessories",
    price: 99,
    quantity: 3,
    minStock: 5
  },
  {
    name: "Dell UltraSharp 27\" Monitor",
    category: "Electronics",
    price: 349,
    quantity: 8,
    minStock: 3
  },
  {
    name: "Ergonomic Office Chair",
    category: "Furniture",
    price: 299,
    quantity: 2,
    minStock: 2
  },
  {
    name: "Mechanical Keyboard (Red Switches)",
    category: "Accessories",
    price: 129,
    quantity: 15,
    minStock: 5
  },
  {
    name: "Type-C Hub Dongle",
    category: "Accessories",
    price: 49,
    quantity: 0,
    minStock: 5
  },
  {
    name: "Standing Desk (Electric)",
    category: "Furniture",
    price: 499,
    quantity: 6,
    minStock: 2
  }
];

if (!global.mockProducts) {
  global.mockProducts = sampleProducts.map((p, index) => ({
    id: `mock-id-${index + 1}`,
    name: p.name,
    category: p.category,
    price: p.price,
    quantity: p.quantity,
    minStock: p.minStock,
    createdAt: new Date(Date.now() - index * 3600000).toISOString()
  }));
}

class ProductMock {
  constructor(data) {
    this.id = data.id || `mock-id-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    this.name = data.name;
    this.category = data.category;
    this.price = Number(data.price);
    this.quantity = Number(data.quantity);
    this.minStock = data.minStock !== undefined ? Number(data.minStock) : 5;
    this.createdAt = data.createdAt || new Date().toISOString();
  }

  async save() {
    const existingIndex = global.mockProducts.findIndex(p => p.id === this.id);
    const productData = {
      id: this.id,
      name: this.name,
      category: this.category,
      price: this.price,
      quantity: this.quantity,
      minStock: this.minStock,
      createdAt: this.createdAt
    };

    if (existingIndex > -1) {
      global.mockProducts[existingIndex] = productData;
    } else {
      global.mockProducts.unshift(productData);
    }
    return this;
  }

  static find(query = {}) {
    let list = [...global.mockProducts];

    if (query.name && query.name.$regex) {
      const regex = new RegExp(query.name.$regex, query.name.$options || 'i');
      list = list.filter(p => regex.test(p.name));
    }

    if (query.category && query.category !== 'All') {
      list = list.filter(p => p.category === query.category);
    }

    if (query.$expr) {
      list = list.filter(p => p.quantity <= p.minStock);
    }

    return {
      sort: (sortCriteria) => {
        const sorted = [...list];
        if (sortCriteria.createdAt) {
          sorted.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        } else if (sortCriteria.quantity) {
          sorted.sort((a, b) => a.quantity - b.quantity);
        }
        return Promise.resolve(sorted);
      },
      then: (onResolve, onReject) => {
        return Promise.resolve(list).then(onResolve, onReject);
      }
    };
  }

  static async findById(id) {
    const found = global.mockProducts.find(p => p.id === id);
    if (!found) return null;
    return new ProductMock(found);
  }

  static async findByIdAndDelete(id) {
    const index = global.mockProducts.findIndex(p => p.id === id);
    if (index > -1) {
      const deleted = global.mockProducts.splice(index, 1);
      return deleted[0];
    }
    return null;
  }

  static async countDocuments() {
    return global.mockProducts.length;
  }

  static async insertMany(items) {
    const inserted = items.map((item, index) => {
      const newItem = new ProductMock({
        ...item,
        id: `mock-id-seed-${index + 1}`
      });
      global.mockProducts.push(newItem);
      return newItem;
    });
    return inserted;
  }

  static async deleteMany() {
    global.mockProducts = [];
    return { deletedCount: 0 };
  }
}

module.exports = ProductMock;
