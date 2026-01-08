// backend/seedProducts.js
const mongoose = require("mongoose");
const Product = require("./models/Products");

const MONGO_URI = "mongodb+srv://hassanzkhan27_db_user:zohaibkhan123@myfrirstmaddb.xc4lxbk.mongodb.net/ecommerce?retryWrites=true&w=majority&appName=myfrirstMADdb";

mongoose
  .connect(MONGO_URI)
  .then(async () => {
    console.log("✅ MongoDB connected, adding products...");

    await Product.deleteMany();

    await Product.insertMany([
      {
        name: "Wireless Headphones",
        price: 59.99,
        description: "Noise-cancelling wireless headphones with 20-hour battery life.",
        image: "https://m.media-amazon.com/images/I/61kFL7ywsZS._AC_SL1500_.jpg",
      },
      {
        name: "Smart Watch",
        price: 129.99,
        description: "Track fitness, heart rate, and notifications on your wrist.",
        image: "https://m.media-amazon.com/images/I/71O7YdQqVLL._AC_SL1500_.jpg",
      },
      {
        name: "Bluetooth Speaker",
        price: 39.99,
        description: "Compact portable speaker with deep bass and waterproof design.",
        image: "https://m.media-amazon.com/images/I/81QpkIctqPL._AC_SL1500_.jpg",
      },
      {
        name: "Gaming Laptop",
        price: 1299.99,
        description: "High-performance gaming laptop with RTX graphics and 16GB RAM.",
        image: "https://m.media-amazon.com/images/I/81Ne5qKmEUL._AC_SL1500_.jpg",
      },
      {
        name: "Smartphone",
        price: 899.99,
        description: "Flagship smartphone with OLED display and triple-lens camera.",
        image: "https://m.media-amazon.com/images/I/71yzJoE7WlL._AC_SL1500_.jpg",
      },
      {
        name: "Wireless Earbuds",
        price: 79.99,
        description: "True wireless earbuds with active noise cancellation and case.",
        image: "https://m.media-amazon.com/images/I/61PDbUd1VaL._AC_SL1500_.jpg",
      },
      {
        name: "4K Smart TV",
        price: 699.99,
        description: "Ultra HD Smart TV with HDR and built-in streaming apps.",
        image: "https://m.media-amazon.com/images/I/71d5fMDvq9L._AC_SL1500_.jpg",
      },
      {
        name: "Mechanical Keyboard",
        price: 89.99,
        description: "RGB backlit mechanical keyboard with tactile switches.",
        image: "https://m.media-amazon.com/images/I/71k+0XcD7yL._AC_SL1500_.jpg",
      },
      {
        name: "Wireless Mouse",
        price: 29.99,
        description: "Ergonomic wireless mouse with adjustable DPI settings.",
        image: "https://m.media-amazon.com/images/I/61LtuGzXeaL._AC_SL1500_.jpg",
      },
      {
        name: "DSLR Camera",
        price: 549.99,
        description: "Professional DSLR camera with 24MP sensor and 4K video recording.",
        image: "https://m.media-amazon.com/images/I/71HJ4K7KFmL._AC_SL1500_.jpg",
      },
      {
        name: "Smart Watch",
        price: 129.99,
        description: "Track fitness, heart rate, and notifications on your wrist.",
        image: "/images/sofa.jpg",
      },
    ]);

    console.log("🎉 Sample products added successfully!");
    process.exit(0);
  })
  .catch((err) => {
    console.error("❌ Error seeding data:", err);
    process.exit(1);
  });
