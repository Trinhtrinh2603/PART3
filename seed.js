// seed.js
const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const Supplier = require('./models/Supplier');
const Product = require('./models/Product');

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ Connected to MongoDB");

    // Xóa dữ liệu cũ
    await Supplier.deleteMany({});
    await Product.deleteMany({});

    // Thêm suppliers mẫu
    const suppliers = await Supplier.insertMany([
      { name: "Công ty A", address: "Hà Nội", phone: "0901111111" },
      { name: "Công ty B", address: "TP. Hồ Chí Minh", phone: "0902222222" },
      { name: "Công ty C", address: "Đà Nẵng", phone: "0903333333" },
    ]);

    console.log("✅ Suppliers seeded");

    // Thêm products mẫu
    await Product.insertMany([
      { name: "Laptop Dell", price: 15000000, quantity: 10, supplierId: suppliers[0]._id },
      { name: "Chuột Logitech", price: 500000, quantity: 50, supplierId: suppliers[0]._id },
      { name: "iPhone 14", price: 25000000, quantity: 5, supplierId: suppliers[1]._id },
      { name: "AirPods Pro", price: 5000000, quantity: 20, supplierId: suppliers[1]._id },
      { name: "Tivi Samsung", price: 12000000, quantity: 8, supplierId: suppliers[2]._id },
    ]);

    console.log("✅ Products seeded");

    mongoose.connection.close();
    console.log("🌱 Seeding done, DB closed");
  } catch (err) {
    console.error("❌ Error seeding data:", err);
    mongoose.connection.close();
  }
}

seed();
