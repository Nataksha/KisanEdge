const express = require("express");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./utils/db");
const Razorpay = require("razorpay");
const crypto = require("crypto");

// Routers
const Enrollrouter = require("./routes/enroll");
const callbackRouter = require("./routes/callbackRoutes");
const UserRouter = require("./routes/userRouter");
const productRouter = require("./routes/product");
const adminRoutes = require("./routes/auth");
const secureRoutes = require("./routes/user");
// const purchaseRouter = require("./routes/purchase");
const userRoutes = require("./routes/userRouter");
// const productRouter = require("./routes/product");

dotenv.config();
const app = express();

// CORS
app.use(
  cors({
    origin: ["http://localhost:5173", "http://localhost:5174"],
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// API Routes
app.use("/api/users", UserRouter);
app.use("/api/enroll", Enrollrouter);
app.use("/api/callback", callbackRouter);
app.use("/api/purchase", productRouter);
app.use("/api/admin/auth", adminRoutes);
app.use("/api/secure", secureRoutes);
// app.use("/api/purchases", purchaseRouter);
app.use("/api/users", userRoutes);

app.get("/", (req, res) => {
  res.send("API is running successfully...");
});

// Connect DB and start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, async () => {
  await connectDB();
  console.log(`Server running at http://localhost:${PORT}`);
});
