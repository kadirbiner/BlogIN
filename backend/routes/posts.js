const express = require("express");
const router = express.Router();
const Post = require("../models/Post");
const upload = require("../middleware/upload");

// GET: Tüm postları getir
router.get("/", async (req, res) => {
  try {
    const posts = await Post.find().sort({ createdAt: -1 });
    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Tek bir postu id ile getir
router.get("/:id", async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Blog bulunamadı" });
    res.json(post);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST: Yeni post oluştur
router.post("/", upload.single("image"), async (req, res) => {
  try {
    const { title, category, content } = req.body;
    const image = req.file ? `uploads/${req.file.filename}` : "";

    const newPost = new Post({
      title,
      category,
      content,
      image, // 🔁 imageUrl değil, çünkü Home.js'de "blog.image" kullanıyorsun
    });

    await newPost.save();
    res.status(201).json(newPost);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Post oluşturulurken hata oluştu" });
  }
});

module.exports = router;
