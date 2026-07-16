require("dotenv").config();

const express = require("express");
const cors = require("cors");
const path = require("path");

const connectDB = require("./config/db");

const profileRoutes =
  require("./routes/profileRoutes");

const app = express();

connectDB();

app.use(cors());

app.use(express.json());

app.use(
  express.static(
    path.join(__dirname, "public")
  )
);
const { clerkMiddleware } = require("@clerk/express");

app.use(clerkMiddleware());

app.use("/api/profile", profileRoutes);

app.get("/", (req, res) => {
  res.sendFile(
    path.join(__dirname, "public", "index.html")
  );
});

app.get("/test", (req, res) => {
  res.json({
    success: true,
    message: "Server Working"
  });
});

const PORT =
  process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(
    `Server running on port ${PORT}`
  );
});