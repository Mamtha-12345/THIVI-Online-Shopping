const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

connectDB();
const app = express();
app.use(express.json());
app.use(cors());
app.use(express.static("../frontend"));

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/products", require("./routes/productRoutes"));
app.use("/api/cart", require("./routes/cartRoutes"));
app.use("/api/wishlist", require("./routes/wishlistRoutes"));
app.use("/api/orders", require("./routes/orderRoutes"));
app.use("/api/admin", require("./routes/adminRoutes"));

app.listen(5000, () => console.log("🚀 Server running on port 5000"));