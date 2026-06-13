const mongoose = require('mongoose');

const connectDB = async () => {
  let dbUrl = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/inventory_db';

  try {
    console.log(`Connecting to MongoDB at: ${dbUrl}...`);
    await mongoose.connect(dbUrl, {
      serverSelectionTimeoutMS: 2000
    });
    global.useMockDB = false;
    console.log('Connected to local/external MongoDB.');

    const Product = require('../models/Product');
    const productCount = await Product.countDocuments();
    if (productCount === 0) {
      console.log('No products found in MongoDB. Seeding sample products...');
      const sampleProducts = [
        { name: "MacBook Pro 16\"", category: "Electronics", price: 2499, quantity: 12, minStock: 5 },
        { name: "Logitech MX Master 3S", category: "Accessories", price: 99, quantity: 3, minStock: 5 },
        { name: "Dell UltraSharp 27\" Monitor", category: "Electronics", price: 349, quantity: 8, minStock: 3 },
        { name: "Ergonomic Office Chair", category: "Furniture", price: 299, quantity: 2, minStock: 2 },
        { name: "Mechanical Keyboard (Red Switches)", category: "Accessories", price: 129, quantity: 15, minStock: 5 },
        { name: "Type-C Hub Dongle", category: "Accessories", price: 49, quantity: 0, minStock: 5 },
        { name: "Standing Desk (Electric)", category: "Furniture", price: 499, quantity: 6, minStock: 2 }
      ];
      await Product.insertMany(sampleProducts);
      console.log('Successfully seeded local/external database.');
    }
  } catch (err) {
    console.log('Local MongoDB connection failed. Switching to In-Memory Mock Database mode.');
    global.useMockDB = true;
    console.log('Loaded mock database with 7 sample products.');
  }
};

module.exports = connectDB;
