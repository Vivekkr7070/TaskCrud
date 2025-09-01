const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const {   createPost, 
  getPosts, 
  getPostById, 
  updatePost, 
  deletePost
 } = require("../controllers/postController");
const { protect } = require("../middleware/authMiddleware");

// Multer setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

// Routes
router.post("/", protect, upload.single("image"), createPost);
router.get("/", getPosts);
router.get("/:id", getPostById); 
router.put("/:id", protect, upload.single("image"), updatePost);
router.delete("/:id", protect, deletePost);

module.exports = router;