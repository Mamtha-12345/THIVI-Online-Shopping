const mongoose = require("mongoose");
const Product = require("./models/Product");

mongoose.connect("mongodb://127.0.0.1:27017/thivishop");

const productData = [
  { name: "Dell Inspiron Laptop", category: "electronics", colors: ["black", "silver"], image: "https://images.pexels.com/photos/1229861/pexels-photo-1229861.jpeg?auto=compress&cs=tinysrgb&w=300" },
  { name: "iPhone 15 Pro", category: "electronics", colors: ["black", "white", "blue"], image: "https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg?auto=compress&cs=tinysrgb&w=300" },
  { name: "Samsung Galaxy S24", category: "electronics", colors: ["black", "purple"], image: "https://images.pexels.com/photos/47261/pexels-photo-47261.jpeg?auto=compress&cs=tinysrgb&w=300" },
  { name: "MacBook Air M3", category: "electronics", colors: ["silver", "gray"], image: "https://images.pexels.com/photos/205421/pexels-photo-205421.jpeg?auto=compress&cs=tinysrgb&w=300" },
  { name: "Sony WH-1000XM5 Headphones", category: "electronics", colors: ["black", "silver"], image: "https://images.pexels.com/photos/1649771/pexels-photo-1649771.jpeg?auto=compress&cs=tinysrgb&w=300" },
  { name: "Nike Air Max Sneakers", category: "fashion", colors: ["white", "black", "red"], image: "https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=300" },
  { name: "Adidas Ultraboost Shoes", category: "fashion", colors: ["black", "white"], image: "https://images.pexels.com/photos/19090/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=300" },
  { name: "Levi's Jeans", category: "fashion", colors: ["blue", "black"], image: "https://images.pexels.com/photos/1598507/pexels-photo-1598507.jpeg?auto=compress&cs=tinysrgb&w=300" },
  { name: "H&M T-Shirt", category: "fashion", colors: ["white", "gray", "black"], image: "https://images.pexels.com/photos/1561011/pexels-photo-1561011.jpeg?auto=compress&cs=tinysrgb&w=300" },
  { name: "Zara Dress", category: "fashion", colors: ["red", "blue", "black"], image: "https://images.pexels.com/photos/985635/pexels-photo-985635.jpeg?auto=compress&cs=tinysrgb&w=300" },
  { name: "First Aid Kit", category: "medical", colors: ["white", "green"], image: "https://images.pexels.com/photos/3987254/pexels-photo-3987254.jpeg?auto=compress&cs=tinysrgb&w=300" },
  { name: "Blood Pressure Monitor", category: "medical", colors: ["white"], image: "https://images.pexels.com/photos/4226219/pexels-photo-4226219.jpeg?auto=compress&cs=tinysrgb&w=300" },
  { name: "Thermometer", category: "medical", colors: ["white"], image: "https://images.pexels.com/photos/3683056/pexels-photo-3683056.jpeg?auto=compress&cs=tinysrgb&w=300" },
  { name: "Stethoscope", category: "medical", colors: ["black"], image: "https://images.pexels.com/photos/4386515/pexels-photo-4386515.jpeg?auto=compress&cs=tinysrgb&w=300" },
  { name: "Bandages Pack", category: "medical", colors: ["white"], image: "https://images.pexels.com/photos/3987255/pexels-photo-3987255.jpeg?auto=compress&cs=tinysrgb&w=300" },
  { name: "Hammer Set", category: "tools", colors: ["black", "red"], image: "https://images.pexels.com/photos/162553/pexels-photo-162553.jpeg?auto=compress&cs=tinysrgb&w=300" },
  { name: "Screwdriver Kit", category: "tools", colors: ["black"], image: "https://images.pexels.com/photos/280621/pexels-photo-280621.jpeg?auto=compress&cs=tinysrgb&w=300" },
  { name: "Drill Machine", category: "tools", colors: ["yellow", "black"], image: "https://images.pexels.com/photos/162553/pexels-photo-162553.jpeg?auto=compress&cs=tinysrgb&w=300" },
  { name: "Wrench Set", category: "tools", colors: ["silver"], image: "https://images.pexels.com/photos/280621/pexels-photo-280621.jpeg?auto=compress&cs=tinysrgb&w=300" },
  { name: "Pliers", category: "tools", colors: ["red", "black"], image: "https://images.pexels.com/photos/162553/pexels-photo-162553.jpeg?auto=compress&cs=tinysrgb&w=300" },
  { name: "Organic Apples", category: "food", colors: ["red", "green"], image: "https://images.pexels.com/photos/102104/pexels-photo-102104.jpeg?auto=compress&cs=tinysrgb&w=300" },
  { name: "Whole Wheat Bread", category: "food", colors: ["brown"], image: "https://images.pexels.com/photos/2434/bread-food-healthy-breakfast.jpg?auto=compress&cs=tinysrgb&w=300" },
  { name: "Almond Milk", category: "food", colors: ["white"], image: "https://images.pexels.com/photos/594683/pexels-photo-594683.jpeg?auto=compress&cs=tinysrgb&w=300" },
  { name: "Greek Yogurt", category: "food", colors: ["white"], image: "https://images.pexels.com/photos/594683/pexels-photo-594683.jpeg?auto=compress&cs=tinysrgb&w=300" },
  { name: "Dark Chocolate", category: "food", colors: ["brown"], image: "https://images.pexels.com/photos/102104/pexels-photo-102104.jpeg?auto=compress&cs=tinysrgb&w=300" },
  { name: "Ray-Ban Sunglasses", category: "accessories", colors: ["black", "brown"], image: "https://images.pexels.com/photos/1719648/pexels-photo-1719648.jpeg?auto=compress&cs=tinysrgb&w=300" },
  { name: "Leather Wallet", category: "accessories", colors: ["black", "brown"], image: "https://images.pexels.com/photos/1697214/pexels-photo-1697214.jpeg?auto=compress&cs=tinysrgb&w=300" },
  { name: "Smartwatch Band", category: "accessories", colors: ["black", "white"], image: "https://images.pexels.com/photos/277390/pexels-photo-277390.jpeg?auto=compress&cs=tinysrgb&w=300" },
  { name: "Necklace", category: "accessories", colors: ["gold", "silver"], image: "https://images.pexels.com/photos/1697214/pexels-photo-1697214.jpeg?auto=compress&cs=tinysrgb&w=300" },
  { name: "Backpack", category: "accessories", colors: ["black", "blue"], image: "https://images.pexels.com/photos/1697214/pexels-photo-1697214.jpeg?auto=compress&cs=tinysrgb&w=300" },
  // Add more to reach 120, but for brevity, I'll repeat or add variations
];

const categories = ["electronics","fashion","medical","tools","food","accessories"];
const colorsList = [["red","blue","black"],["green","white"],["yellow","pink"],["black"],["brown"],["silver","gray"]];

function randomItem(arr){ return arr[Math.floor(Math.random()*arr.length)]; }

const products = [];

for(let i=0; i<120; i++){
  const prod = productData[i % productData.length];
  const name = i > 0 ? `${prod.name} ${Math.floor(i / productData.length) + 1}` : prod.name;
  products.push({
    name: name,
    category: prod.category,
    price: Math.floor(Math.random()*5000)+199,
    description: `High quality ${name} from THIVI Shopping with premium build and long durability.`,
    images: [prod.image],
    colors: prod.colors,
    rating: (Math.random()*5).toFixed(1),
    reviews: [
      { user:"Arun", rating:4, comment:"Very good product!" },
      { user:"Divya", rating:5, comment:"Loved it!" }
    ]
  });
}

async function seed(){
  await Product.deleteMany();
  await Product.insertMany(products);
  console.log("✅ 120 Products Inserted");
  mongoose.connection.close();
}

seed();