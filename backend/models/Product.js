const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Product name is required'],
    trim: true
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    trim: true
  },
  price: {
    type: Number,
    required: [true, 'Price is required'],
    min: [0, 'Price cannot be negative']
  },
  quantity: {
    type: Number,
    required: [true, 'Quantity is required'],
    min: [0, 'Quantity cannot be negative'],
    validate: {
      validator: Number.isInteger,
      message: 'Quantity must be an integer'
    }
  },
  minStock: {
    type: Number,
    required: [true, 'Minimum stock level is required'],
    min: [0, 'Minimum stock level cannot be negative'],
    default: 5,
    validate: {
      validator: Number.isInteger,
      message: 'Minimum stock must be an integer'
    }
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

productSchema.virtual('id').get(function() {
  return this._id.toHexString();
});

productSchema.set('toJSON', {
  virtuals: true,
  versionKey: false,
  transform: function (doc, ret) {
    delete ret._id;
  }
});

const MongooseProduct = mongoose.model('Product', productSchema);

const ProductProxy = {
  find: (...args) => {
    return global.useMockDB 
      ? require('./Product.mock').find(...args) 
      : MongooseProduct.find(...args);
  },
  findById: (...args) => {
    return global.useMockDB 
      ? require('./Product.mock').findById(...args) 
      : MongooseProduct.findById(...args);
  },
  findByIdAndDelete: (...args) => {
    return global.useMockDB 
      ? require('./Product.mock').findByIdAndDelete(...args) 
      : MongooseProduct.findByIdAndDelete(...args);
  },
  countDocuments: (...args) => {
    return global.useMockDB 
      ? require('./Product.mock').countDocuments(...args) 
      : MongooseProduct.countDocuments(...args);
  },
  insertMany: (...args) => {
    return global.useMockDB 
      ? require('./Product.mock').insertMany(...args) 
      : MongooseProduct.insertMany(...args);
  },
  deleteMany: (...args) => {
    return global.useMockDB 
      ? require('./Product.mock').deleteMany(...args) 
      : MongooseProduct.deleteMany(...args);
  }
};

function ProductConstructor(data) {
  if (global.useMockDB) {
    const ProductMock = require('./Product.mock');
    return new ProductMock(data);
  } else {
    return new MongooseProduct(data);
  }
}

Object.assign(ProductConstructor, ProductProxy);

module.exports = ProductConstructor;
