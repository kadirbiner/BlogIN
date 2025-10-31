require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

const postsRoute = require("./routes/posts");
const authRoute = require("./routes/auth");
const userRoutes = require("./routes/user");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Statik dosya servisi (resimlerin bulunduğu klasör)
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// API route'ları
app.use("/api/auth", authRoute);
app.use("/api/posts", postsRoute);
app.use("/api/user", userRoutes);

// MongoDB bağlantısı ve server başlatma
const PORT = process.env.PORT || 5000;
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB bağlantısı başarılı!");
    app.listen(PORT, () => console.log(`Server ${PORT} portunda çalışıyor.`));
  })
  .catch((err) => console.log("MongoDB bağlantı hatası:", err));
