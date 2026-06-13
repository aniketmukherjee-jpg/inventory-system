require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');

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

const seedDatabase = async () => {
  try {

    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Database connected for seeding...');

    await Product.deleteMany();
    console.log('Cleared existing products.');

    const insertedProducts = await Product.insertMany(sampleProducts);
    console.log(`Successfully seeded ${insertedProducts.length} products!`);

    await mongoose.connection.close();
    console.log('Database connection closed.');
    process.exit(0);
  } catch (error) {
    console.error('Seeding failed:', error);
    process.exit(1);
  }
};

seedDatabase();
