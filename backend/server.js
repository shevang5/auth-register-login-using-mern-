const express = require("express");
const cors = require("cors");
const userRoutes = require("./src/routes/user.routes");
const connectDB = require("./src/db/db");

const app = express();

// middlewares
app.use(express.json());
app.use(cors({
  origin: "http://localhost:5173", // your frontend
}));

connectDB();
// routes
app.use("/", userRoutes);

app.listen(5000, () => console.log("✅ Server running on port 5000"));
