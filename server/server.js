import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import orderRoutes from "./routes/orderRoutes.js";
import authRoutes from "./routes/authRoutes.js"; 

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

const MONGO_URI = process.env.MONGO_URI;

// MongoDB Connection
async function connectDB() {
  try {
    await mongoose.connect(MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log(
      "---------------------------MongoDB connected successfully------------------------"
    );
  } catch (error) {
    console.error(
      "----------------------------MongoDB connection failed:------------------------",
      error.message
    );
  }
}

//Routes
app.use("/api/orders", orderRoutes);
app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
  res.send("Gain Grub Backend Running 🚀");
});

connectDB();
app.listen(3000, () =>
  console.log(
    `--------------------------Server running on port http://localhost:3000----------------`
  )
);
